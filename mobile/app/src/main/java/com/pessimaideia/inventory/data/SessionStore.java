package com.pessimaideia.inventory.data;

import android.util.Log;

import com.google.gson.Gson;
import com.google.gson.JsonParseException;
import com.google.gson.reflect.TypeToken;
import com.pessimaideia.inventory.model.Movement;
import com.pessimaideia.inventory.model.SessionItem;
import com.pessimaideia.inventory.model.ShoppingItem;

import java.io.File;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;
import java.io.Reader;
import java.io.Writer;
import java.lang.reflect.Type;
import java.util.ArrayList;
import java.util.List;

public class SessionStore {

    private static final String TAG = "Inventory";
    private static final String FILE_NAME = "session.json";
    private static final String TYPE_FILE_NAME = "session_type";
    private static final String PENDING_FILE_NAME = "session_pending.json";
    private static final Type LIST_TYPE = new TypeToken<List<SessionItem>>() {}.getType();
    private static final Type PENDING_TYPE = new TypeToken<List<ShoppingItem>>() {}.getType();

    private final File file;
    private final File typeFile;
    private final File pendingFile;
    private final Gson gson = new Gson();

    public SessionStore(File directory) {
        this.file = new File(directory, FILE_NAME);
        this.typeFile = new File(directory, TYPE_FILE_NAME);
        this.pendingFile = new File(directory, PENDING_FILE_NAME);
    }

    public synchronized boolean hasSession() {
        return file.length() > 0 || pendingFile.length() > 0;
    }

    /** Loads the session, or an empty list if there is none or the file is unreadable. */
    public synchronized List<SessionItem> load() {
        return read(file, LIST_TYPE);
    }

    /** Writes the whole session. An empty list removes the file. */
    public synchronized void save(List<SessionItem> items) {
        write(file, items, LIST_TYPE);
    }

    /** Shopping list items bought but not registered yet: the session asks to scan each one. */
    public synchronized List<ShoppingItem> loadPending() {
        return read(pendingFile, PENDING_TYPE);
    }

    public synchronized void savePending(List<ShoppingItem> items) {
        write(pendingFile, items, PENDING_TYPE);
    }

    public synchronized void clear() {
        for (File f : new File[] {file, typeFile, pendingFile}) {
            if (f.exists() && !f.delete()) Log.w(TAG, "Could not delete " + f.getName());
        }
    }

    private <T> List<T> read(File from, Type type) {
        if (from.length() == 0) return new ArrayList<>();
        try (Reader reader = new FileReader(from)) {
            List<T> items = gson.fromJson(reader, type);
            return items != null ? items : new ArrayList<>();
        } catch (IOException | JsonParseException e) {
            Log.w(TAG, "Could not read " + from.getName() + ", starting empty", e);
            return new ArrayList<>();
        }
    }

    private void write(File to, List<?> items, Type type) {
        if (items.isEmpty()) {
            if (to.exists() && !to.delete()) Log.w(TAG, "Could not delete " + to.getName());
            return;
        }
        try (Writer writer = new FileWriter(to)) {
            gson.toJson(items, type, writer);
        } catch (IOException e) {
            Log.e(TAG, "Could not save " + to.getName(), e);
        }
    }

    public synchronized Movement.Type loadType() {
        if (!typeFile.exists()) return Movement.Type.IN;
        try (Reader reader = new FileReader(typeFile)) {
            Movement.Type type = gson.fromJson(reader, Movement.Type.class);
            return type != null ? type : Movement.Type.IN;
        } catch (IOException | JsonParseException e) {
            return Movement.Type.IN;
        }
    }

    public synchronized void saveType(Movement.Type type) {
        try (Writer writer = new FileWriter(typeFile)) {
            gson.toJson(type, Movement.Type.class, writer);
        } catch (IOException e) {
            Log.e(TAG, "Could not save session type", e);
        }
    }
}