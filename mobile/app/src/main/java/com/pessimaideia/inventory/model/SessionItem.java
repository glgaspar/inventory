package com.pessimaideia.inventory.model;

import androidx.annotation.Nullable;

public class SessionItem {

    public final Product product;
    /** Not final: the user can change it with +/- or by re-scanning. */
    public int packages;
    /** The shopping list line this row came from; sending the session takes it off the list. */
    @Nullable
    public Long shoppingItemId;

    public SessionItem(Product product, int packages) {
        this.product = product;
        this.packages = packages;
    }

    public double amount() {
        return packages * product.packageSize;
    }
}