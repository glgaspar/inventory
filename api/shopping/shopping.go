package shopping

import (
	"database/sql"
	"errors"
	"net/http"
	"strings"
	"time"

	"github.com/glgaspar/inventory/api/activity"
	"github.com/glgaspar/inventory/api/auth"
	"github.com/glgaspar/inventory/api/db"
	"github.com/glgaspar/inventory/api/products"
	"github.com/glgaspar/inventory/api/web"
	"github.com/labstack/echo/v4"
	"github.com/lib/pq"
)

// Item is a line of the shopping list: a registered product, or just a name for something
// bought for the first time (Product is nil until it is scanned and registered).
type Item struct {
	ID        int64             `json:"id"`
	Product   *products.Product `json:"product"`
	Name      string            `json:"name"`
	Quantity  int               `json:"quantity"`
	Checked   bool              `json:"checked"`
	Username  string            `json:"username"`
	CreatedAt string            `json:"createdAt"`
}

type Handler struct {
	DB *sql.DB
}

func (h Handler) List(c echo.Context) error {
	items, err := h.load(c, "true")
	if err != nil {
		return err
	}
	return c.JSON(http.StatusOK, items)
}

func (h Handler) Create(c echo.Context) error {
	var body struct {
		ProductID *int64  `json:"productId"`
		Name      *string `json:"name"`
		Quantity  int     `json:"quantity"`
	}
	if err := c.Bind(&body); err != nil {
		return err
	}
	if body.ProductID != nil || (body.Name != nil && strings.TrimSpace(*body.Name) == "") {
		body.Name = nil
	} else if body.Name != nil {
		name := strings.TrimSpace(*body.Name)
		body.Name = &name
	}
	if body.Quantity == 0 {
		body.Quantity = 1
	}
	user := auth.CurrentID(c)

	// Already on the list (same product, or same typed name): add to it and uncheck it, since
	// there is more to buy.
	status := http.StatusOK
	var id int64
	err := h.DB.QueryRow(`update shopping_items set quantity = quantity + $3, checked = false
		where id = (select id from shopping_items
			where product_id = $1 or (product_id is null and lower(name) = lower($2))
			order by id limit 1)
		returning id`, body.ProductID, body.Name, body.Quantity).Scan(&id)
	if errors.Is(err, sql.ErrNoRows) {
		status = http.StatusCreated
		err = h.DB.QueryRow("insert into shopping_items (product_id, name, quantity, user_id) values ($1, $2, $3, $4) returning id",
			body.ProductID, body.Name, body.Quantity, user).Scan(&id)
	}
	if err != nil {
		return db.HTTPError(err)
	}
	item, err := h.one(c, id)
	if err != nil {
		return err
	}
	activity.Log(h.DB, c, user, "shopping.add", map[string]any{"id": id, "productId": body.ProductID, "name": item.Name,
		"added": body.Quantity, "quantity": item.Quantity, "merged": status == http.StatusOK})
	return c.JSON(status, item)
}

func (h Handler) Update(c echo.Context) error {
	id, err := web.ParamID(c)
	if err != nil {
		return err
	}
	var body struct {
		Quantity *int  `json:"quantity"`
		Checked  *bool `json:"checked"`
	}
	if err := c.Bind(&body); err != nil {
		return err
	}
	err = h.DB.QueryRow(`update shopping_items set quantity = coalesce($2, quantity), checked = coalesce($3, checked)
		where id = $1 returning id`, id, body.Quantity, body.Checked).Scan(&id)
	if err != nil {
		return db.HTTPError(err)
	}
	item, err := h.one(c, id)
	if err != nil {
		return err
	}
	return c.JSON(http.StatusOK, item)
}

func (h Handler) Delete(c echo.Context) error {
	id, err := web.ParamID(c)
	if err != nil {
		return err
	}
	item, err := h.one(c, id)
	if err != nil {
		return err
	}
	if _, err := h.DB.Exec("delete from shopping_items where id = $1", id); err != nil {
		return err
	}
	activity.Log(h.DB, c, auth.CurrentID(c), "shopping.remove", map[string]any{"id": id, "name": item.Name})
	return c.NoContent(http.StatusNoContent)
}

func (h Handler) one(c echo.Context, id int64) (Item, error) {
	items, err := h.load(c, "s.id = $1", id)
	if err != nil {
		return Item{}, err
	}
	if len(items) == 0 {
		return Item{}, db.HTTPError(sql.ErrNoRows)
	}
	return items[0], nil
}

// load reads the list rows, then the products the rows point at.
func (h Handler) load(c echo.Context, where string, args ...any) ([]Item, error) {
	rows, err := h.DB.Query(`select s.id, s.product_id, coalesce(p.name, s.name), s.quantity, s.checked, u.username, s.created_at
		from shopping_items s
		left join products p on p.id = s.product_id
		join users u on u.id = s.user_id
		where `+where+`
		order by s.checked, s.id`, args...)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	items := []Item{}
	productIDs := []int64{}
	for rows.Next() {
		var i Item
		var productID sql.NullInt64
		var created time.Time
		if err := rows.Scan(&i.ID, &productID, &i.Name, &i.Quantity, &i.Checked, &i.Username, &created); err != nil {
			return nil, err
		}
		i.CreatedAt = web.ISO(created)
		if productID.Valid {
			i.Product = &products.Product{ID: productID.Int64}
			productIDs = append(productIDs, productID.Int64)
		}
		items = append(items, i)
	}
	if err := rows.Err(); err != nil {
		return nil, err
	}
	if len(productIDs) == 0 {
		return items, nil
	}

	found := map[int64]products.Product{}
	prows, err := h.DB.Query("select "+products.Columns+" from products p where p.id = any($1)", pq.Array(productIDs))
	if err != nil {
		return nil, err
	}
	defer prows.Close()
	for prows.Next() {
		var p products.Product
		if err := prows.Scan(p.Fields()...); err != nil {
			return nil, err
		}
		p.ImageURL = web.AbsURL(c, p.ImageURL)
		found[p.ID] = p
	}
	if err := prows.Err(); err != nil {
		return nil, err
	}
	for _, i := range items {
		if i.Product != nil {
			*i.Product = found[i.Product.ID]
		}
	}
	return items, nil
}
