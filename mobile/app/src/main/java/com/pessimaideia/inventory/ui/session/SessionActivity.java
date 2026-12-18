package com.pessimaideia.inventory.ui.session;

import android.content.res.ColorStateList;
import android.os.Bundle;
import android.view.Menu;
import android.view.MenuItem;
import android.view.View;
import android.view.WindowManager;
import android.widget.Button;
import android.widget.ProgressBar;
import android.widget.TextView;
import android.widget.Toast;
import androidx.appcompat.app.AlertDialog;
import androidx.appcompat.app.AppCompatActivity;
import androidx.core.content.ContextCompat;
import androidx.core.view.ViewCompat;
import androidx.recyclerview.widget.DividerItemDecoration;
import androidx.recyclerview.widget.LinearLayoutManager;
import androidx.recyclerview.widget.RecyclerView;
import com.google.android.material.snackbar.Snackbar;
import com.pessimaideia.inventory.App;
import com.pessimaideia.inventory.R;
import com.pessimaideia.inventory.api.ApiCallback;
import com.pessimaideia.inventory.api.ApiException;
import com.pessimaideia.inventory.api.InventoryApi;
import com.pessimaideia.inventory.data.SessionStore;
import com.pessimaideia.inventory.model.Movement;
import com.pessimaideia.inventory.model.MovementBatch;
import com.pessimaideia.inventory.model.Product;
import com.pessimaideia.inventory.model.SessionItem;
import com.pessimaideia.inventory.model.ShoppingItem;
import com.pessimaideia.inventory.scanner.ScannerInput;
import com.pessimaideia.inventory.scanner.WedgeScannerInput;
import java.util.Date;
import java.util.List;

public class SessionActivity extends AppCompatActivity
        implements SessionAdapter.Listener, NewProductDialog.Listener {
    private final ScannerInput scanner = new WedgeScannerInput();
    private InventoryApi api;
    private SessionStore store;
    private List<SessionItem> items;
    /** Bought on the shopping list but never registered: the next scans are for these, in order. */
    private List<ShoppingItem> pending;
    private View pendingBar;
    private TextView pendingText;
    private SessionAdapter adapter;
    private RecyclerView list;
    private ProgressBar progress;
    private TextView empty;
    private boolean busy;
    private Movement.Type type;
    private Button typeIn;
    private Button typeOut;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_session);
        setTitle(R.string.title_session);
        if (getSupportActionBar() != null) getSupportActionBar().setDisplayHomeAsUpEnabled(true);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);

        App app = App.from(this);
        api = app.api();
        store = app.sessionStore();
        items = store.load();
        pending = store.loadPending();
        type = store.hasSession() ? store.loadType() : Movement.Type.IN;

        list = findViewById(R.id.list);
        progress = findViewById(R.id.progress);
        empty = findViewById(R.id.empty);
        typeIn = findViewById(R.id.btn_type_in);
        typeOut = findViewById(R.id.btn_type_out);
        typeIn.setOnClickListener(v -> setType(Movement.Type.IN));
        typeOut.setOnClickListener(v -> setType(Movement.Type.OUT));
        showType();
        pendingBar = findViewById(R.id.pending_bar);
        pendingText = findViewById(R.id.pending_text);
        findViewById(R.id.btn_skip_pending).setOnClickListener(v -> {
            pending.remove(0);
            store.savePending(pending);
            showPending();
        });
        showPending();

        adapter = new SessionAdapter(items, this);
        list.setLayoutManager(new LinearLayoutManager(this));
        list.addItemDecoration(new DividerItemDecoration(this, DividerItemDecoration.VERTICAL));
        list.setAdapter(adapter);
        updateEmptyState();

        scanner.attach(this, this::onScan);
    }

    @Override
    public boolean onSupportNavigateUp() {
        finish();
        return true;
    }

    @Override
    protected void onResume() {
        super.onResume();
        scanner.requestFocus();
    }

    // ---- toolbar: Send / Cancel session ---------------------------------------------------

    @Override
    public boolean onCreateOptionsMenu(Menu menu) {
        getMenuInflater().inflate(R.menu.session, menu);
        return true;
    }

    @Override
    public boolean onPrepareOptionsMenu(Menu menu) {
        menu.findItem(R.id.action_send).setEnabled(!items.isEmpty() && !busy);
        menu.findItem(R.id.action_cancel_session).setEnabled(!busy);
        return true;
    }

    @Override
    public boolean onOptionsItemSelected(MenuItem item) {
        int id = item.getItemId();
        if (id == R.id.action_send) {
            send();
            return true;
        }
        if (id == R.id.action_cancel_session) {
            confirmCancel();
            return true;
        }
        return super.onOptionsItemSelected(item);
    }

    private void send() {
        final int count = items.size();
        MovementBatch batch = MovementBatch.from(type, items, new Date());
        setBusy(true);
        api.sendMovements(batch, new ApiCallback<Long>() {
            @Override
            public void onSuccess(Long batchId) {
                if (isDestroyed()) return;
                setBusy(false);
                store.clear();
                Toast.makeText(SessionActivity.this, getResources()
                        .getQuantityString(R.plurals.sent_toast, count, count), Toast.LENGTH_SHORT).show();
                finish();
            }

            @Override
            public void onError(ApiException error) {
                if (isDestroyed()) return;
                setBusy(false);
                Snackbar.make(list, getString(R.string.send_failed, error.getMessage()),
                                Snackbar.LENGTH_INDEFINITE)
                        .setAction(R.string.retry, v -> send())
                        .show();
            }
        });
    }

    private void confirmCancel() {
        if (items.isEmpty() && pending.isEmpty()) {
            finish();
            return;
        }
        new AlertDialog.Builder(this)
                .setTitle(R.string.discard_session_title)
                .setMessage(R.string.discard_session_message)
                .setPositiveButton(R.string.discard, (dialog, which) -> {
                    store.clear();
                    finish();
                })
                .setNegativeButton(R.string.cancel, null)
                .show();
    }

    // ---- scanning ------------------------------------------------------------------------

    private void onScan(String barcode) {
        if (busy) {
            toast(getString(R.string.scan_busy));
            return;
        }
        int position = indexOf(barcode);
        if (position >= 0 && pending.isEmpty()) {
            onChangePackages(position, +1);
            return;
        }
        setBusy(true);
        api.getProductByBarcode(barcode, new ApiCallback<Product>() {
            @Override
            public void onSuccess(Product product) {
                if (isDestroyed()) return;
                setBusy(false);
                addItem(product);
            }

            @Override
            public void onError(ApiException error) {
                if (isDestroyed()) return;
                setBusy(false);
                if (error.isNotFound()) {
                    askForNewProduct(barcode);
                } else {
                    toast(getString(R.string.scan_failed, error.getMessage()));
                }
            }
        });
    }

    private void askForNewProduct(String barcode) {
        // If the user left the screen during the lookup, showing a dialog now would crash.
        if (getSupportFragmentManager().isStateSaved()) return;
        String name = pending.isEmpty() ? null : pending.get(0).name;
        NewProductDialog.newInstance(barcode, name).show(getSupportFragmentManager(), "new_product");
    }

    @Override
    public void onNewProduct(Product draft) {
        setBusy(true);
        api.createProduct(draft, new ApiCallback<Product>() {
            @Override
            public void onSuccess(Product product) {
                if (isDestroyed()) return;
                setBusy(false);
                addItem(product);
            }

            @Override
            public void onError(ApiException error) {
                if (isDestroyed()) return;
                setBusy(false);
                toast(getString(R.string.create_failed, error.getMessage()));
            }
        });
    }

    private int indexOf(String barcode) {
        for (int i = 0; i < items.size(); i++) {
            if (items.get(i).product.barcode.equals(barcode)) return i;
        }
        return -1;
    }

    private void setType(Movement.Type value) {
        type = value;
        store.saveType(value);
        showType();
    }

    private void showType() {
        int fill = ContextCompat.getColor(this, R.color.fd_accent_fill);
        int none = ContextCompat.getColor(this, android.R.color.transparent);
        ViewCompat.setBackgroundTintList(typeIn, ColorStateList.valueOf(type == Movement.Type.IN ? fill : none));
        ViewCompat.setBackgroundTintList(typeOut, ColorStateList.valueOf(type == Movement.Type.OUT ? fill : none));
    }

    private void showPending() {
        pendingBar.setVisibility(pending.isEmpty() ? View.GONE : View.VISIBLE);
        if (pending.isEmpty()) return;
        ShoppingItem next = pending.get(0);
        pendingText.setText(getString(R.string.shopping_scan_next, next.name, next.quantity, pending.size()));
    }

    private void setBusy(boolean value) {
        busy = value;
        progress.setVisibility(value ? View.VISIBLE : View.INVISIBLE);
        invalidateOptionsMenu();
    }

    // ---- changing the list ---------------------------------------------------------------

    /** Adds a scanned product; while there are pending shopping items it fulfils the first one. */
    private void addItem(Product product) {
        SessionItem item = new SessionItem(product, 1);
        if (!pending.isEmpty()) {
            ShoppingItem bought = pending.remove(0);
            item.packages = bought.quantity;
            item.shoppingItemId = bought.id;
            store.savePending(pending);
            showPending();
        }
        items.add(item);
        int position = items.size() - 1;
        adapter.notifyItemInserted(position);
        list.scrollToPosition(position);
        save();
    }

    @Override
    public void onChangePackages(int position, int delta) {
        SessionItem item = items.get(position);
        if (item.packages + delta < 1) return;
        item.packages += delta;
        adapter.notifyItemChanged(position);
        list.scrollToPosition(position);
        save();
    }

    @Override
    public void onRemove(int position) {
        items.remove(position);
        adapter.notifyItemRemoved(position);
        save();
    }

    private void save() {
        store.save(items);
        updateEmptyState();
        invalidateOptionsMenu();
    }

    private void updateEmptyState() {
        empty.setVisibility(items.isEmpty() ? View.VISIBLE : View.GONE);
    }

    private void toast(String text) {
        Toast.makeText(this, text, Toast.LENGTH_SHORT).show();
    }
}