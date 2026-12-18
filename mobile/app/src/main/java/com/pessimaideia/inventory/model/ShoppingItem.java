package com.pessimaideia.inventory.model;

import androidx.annotation.Nullable;

/** A line of the shopping list (GET /shopping). product is null for something never registered. */
public class ShoppingItem {

    public final long id;
    @Nullable
    public final Product product;
    public final String name;
    public final int quantity;
    public final boolean checked;

    public ShoppingItem(long id, @Nullable Product product, String name, int quantity, boolean checked) {
        this.id = id;
        this.product = product;
        this.name = name;
        this.quantity = quantity;
        this.checked = checked;
    }
}
