package com.pessimaideia.inventory.ui.session;

import android.app.Dialog;
import android.os.Bundle;
import android.view.LayoutInflater;
import android.view.View;
import android.widget.ArrayAdapter;
import android.widget.EditText;
import android.widget.ImageView;
import android.widget.Spinner;
import android.widget.TextView;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;
import androidx.appcompat.app.AlertDialog;
import androidx.fragment.app.DialogFragment;

import com.bumptech.glide.Glide;
import com.pessimaideia.inventory.App;
import com.pessimaideia.inventory.R;
import com.pessimaideia.inventory.api.ApiCallback;
import com.pessimaideia.inventory.api.ApiException;
import com.pessimaideia.inventory.model.Category;
import com.pessimaideia.inventory.model.Product;
import com.pessimaideia.inventory.model.Suggestion;
import com.pessimaideia.inventory.model.Unit;
import com.pessimaideia.inventory.ui.Formats;

import java.text.NumberFormat;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;

/** Form for a barcode the backend does not know. Hands the filled-in Product to the Activity. */
public class NewProductDialog extends DialogFragment {
    public interface Listener {
        void onNewProduct(Product draft);
    }

    private static final String ARG_BARCODE = "barcode";
    private static final String ARG_NAME = "name";

    private EditText name;
    /** The shopping list name this barcode is for, or "". */
    private String listName;
    private Spinner category;
    private Spinner unit;
    private EditText packageSize;
    private TextView status;
    private ImageView preview;
    @Nullable
    private String imageUrl;

    /** name: what the shopping list called it, to prefill the form; null when not from the list. */
    public static NewProductDialog newInstance(String barcode, @Nullable String name) {
        Bundle args = new Bundle();
        args.putString(ARG_BARCODE, barcode);
        args.putString(ARG_NAME, name != null ? name : "");
        NewProductDialog dialog = new NewProductDialog();
        dialog.setArguments(args);
        return dialog;
    }

    @NonNull
    @Override
    public Dialog onCreateDialog(@Nullable Bundle savedInstanceState) {
        String barcode = requireArguments().getString(ARG_BARCODE);

        View form = LayoutInflater.from(requireContext()).inflate(R.layout.dialog_new_product, null);
        TextView barcodeText = form.findViewById(R.id.barcode);
        barcodeText.setText(getString(R.string.new_product_barcode, barcode));
        name = form.findViewById(R.id.name);
        listName = requireArguments().getString(ARG_NAME, "");
        if (savedInstanceState == null) name.setText(listName);
        category = form.findViewById(R.id.category);
        unit = form.findViewById(R.id.unit);
        packageSize = form.findViewById(R.id.package_size);
        status = form.findViewById(R.id.lookup_status);
        preview = form.findViewById(R.id.preview);

        category.setAdapter(spinnerAdapter(categoryLabels()));
        unit.setAdapter(spinnerAdapter(unitLabels()));
        lookup(barcode);

        AlertDialog dialog = new AlertDialog.Builder(requireContext())
                .setTitle(R.string.new_product_title)
                .setView(form)
                // null here, real listener below: the default one would close the dialog even
                // when the form is invalid.
                .setPositiveButton(R.string.save, null)
                .setNegativeButton(R.string.cancel, null)
                .create();
        dialog.setOnShowListener(shown -> dialog.getButton(AlertDialog.BUTTON_POSITIVE)
                .setOnClickListener(v -> save(barcode)));
        return dialog;
    }

    private void save(String barcode) {
        String productName = name.getText().toString().trim();
        Double size = Formats.parseAmount(packageSize.getText().toString());

        if (productName.isEmpty()) {
            name.setError(getString(R.string.error_name_required));
            return;
        }
        if (size == null || size <= 0) {
            packageSize.setError(getString(R.string.error_package_size));
            return;
        }

        Product draft = new Product(0, barcode, productName,
                Category.values()[category.getSelectedItemPosition()],
                Unit.values()[unit.getSelectedItemPosition()],
                size, imageUrl);
        ((Listener) requireActivity()).onNewProduct(draft);
        dismiss();
    }

    private void lookup(String barcode) {
        status.setText(R.string.lookup_searching);
        App.from(requireContext()).api().lookup(barcode, new ApiCallback<Suggestion>() {
            @Override
            public void onSuccess(Suggestion s) {
                if (!isAdded()) return;
                // The online name is more precise than the list's, unless the user already typed.
                if (name.getText().toString().equals(listName) && s.name != null && !s.name.isEmpty()) {
                    name.setText(s.name);
                }
                if (s.category != null) category.setSelection(s.category.ordinal());
                if (s.unit != null) unit.setSelection(s.unit.ordinal());
                if (s.packageSize > 0 && packageSize.getText().length() == 0) {
                    NumberFormat number = NumberFormat.getNumberInstance(Locale.getDefault());
                    number.setGroupingUsed(false);
                    number.setMaximumFractionDigits(3);
                    packageSize.setText(number.format(s.packageSize));
                }
                imageUrl = s.imageUrl;
                if (imageUrl != null) {
                    preview.setVisibility(View.VISIBLE);
                    Glide.with(NewProductDialog.this).load(imageUrl).into(preview);
                }
                status.setText(getString(R.string.lookup_found, sourceName(s.source)));
            }

            @Override
            public void onError(ApiException error) {
                if (!isAdded()) return;
                status.setText(error.isNotFound() ? getString(R.string.lookup_not_found)
                        : getString(R.string.lookup_failed));
            }
        });
    }

    private static String sourceName(String source) {
        if ("openfoodfacts".equals(source)) return "Open Food Facts";
        if ("openproductsfacts".equals(source)) return "Open Products Facts";
        if ("openbeautyfacts".equals(source)) return "Open Beauty Facts";
        return source;
    }

    private ArrayAdapter<String> spinnerAdapter(List<String> labels) {
        ArrayAdapter<String> adapter = new ArrayAdapter<>(requireContext(),
                android.R.layout.simple_spinner_item, labels);
        adapter.setDropDownViewResource(android.R.layout.simple_spinner_dropdown_item);
        return adapter;
    }

    private List<String> categoryLabels() {
        List<String> labels = new ArrayList<>();
        for (Category c : Category.values()) {
            labels.add(getString(c.labelRes));
        }
        return labels;
    }

    private List<String> unitLabels() {
        List<String> labels = new ArrayList<>();
        for (Unit u : Unit.values()) {
            labels.add(u.symbol);
        }
        return labels;
    }
}