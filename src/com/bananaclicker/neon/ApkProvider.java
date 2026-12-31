package com.bananaclicker.neon;

import android.content.ContentProvider;
import android.content.ContentValues;
import android.database.Cursor;
import android.database.MatrixCursor;
import android.net.Uri;
import android.os.ParcelFileDescriptor;
import android.provider.OpenableColumns;

import java.io.File;
import java.io.FileNotFoundException;

/**
 * Minimal, dependency-free read-only ContentProvider that exposes only the single
 * SHA-256 verified OTA APK file inside internal cacheDir.
 */
public class ApkProvider extends ContentProvider {

    public static final String AUTHORITY = "com.bananaclicker.neon.apkprovider";
    public static final String REL_DIR = "ota_update";
    public static final String APK_NAME = "update.apk";

    public static Uri getApkUri() {
        return Uri.parse("content://" + AUTHORITY + "/" + APK_NAME);
    }

    @Override
    public boolean onCreate() {
        return true;
    }

    @Override
    public ParcelFileDescriptor openFile(Uri uri, String mode) throws FileNotFoundException {
        if (uri == null || getContext() == null) throw new FileNotFoundException("Invalid URI");
        if (!"r".equals(mode)) throw new FileNotFoundException("Read-only provider");
        if (!("/" + APK_NAME).equals(uri.getPath())) {
            throw new FileNotFoundException("Forbidden path");
        }
        File file = new File(new File(getContext().getCacheDir(), REL_DIR), APK_NAME);
        if (!file.exists() || !file.isFile()) {
            throw new FileNotFoundException("APK not found");
        }
        return ParcelFileDescriptor.open(file, ParcelFileDescriptor.MODE_READ_ONLY);
    }

    @Override
    public String getType(Uri uri) {
        return "application/vnd.android.package-archive";
    }

    @Override
    public Cursor query(Uri uri, String[] projection, String selection, String[] selectionArgs, String sortOrder) {
        if (uri == null || getContext() == null || !("/" + APK_NAME).equals(uri.getPath())) {
            return null;
        }
        File file = new File(new File(getContext().getCacheDir(), REL_DIR), APK_NAME);
        if (!file.isFile()) return null;

        String[] cols = projection != null && projection.length > 0
                ? projection
                : new String[]{OpenableColumns.DISPLAY_NAME, OpenableColumns.SIZE};
        MatrixCursor cursor = new MatrixCursor(cols, 1);
        Object[] row = new Object[cols.length];
        for (int i = 0; i < cols.length; i++) {
            if (OpenableColumns.DISPLAY_NAME.equals(cols[i])) {
                row[i] = APK_NAME;
            } else if (OpenableColumns.SIZE.equals(cols[i])) {
                row[i] = file.length();
            }
        }
        cursor.addRow(row);
        return cursor;
    }

    @Override
    public Uri insert(Uri uri, ContentValues values) {
        return null;
    }

    @Override
    public int delete(Uri uri, String selection, String[] selectionArgs) {
        return 0;
    }

    @Override
    public int update(Uri uri, ContentValues values, String selection, String[] selectionArgs) {
        return 0;
    }
}
