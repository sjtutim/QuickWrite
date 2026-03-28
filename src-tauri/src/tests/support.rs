use std::fs;
use std::path::{Path, PathBuf};

use rusqlite::Connection;

use crate::db::repositories::materials::insert_material_record;
use crate::db::repositories::materials::update_material_status;

pub fn write_temp_file(filename: &str, contents: &[u8]) -> PathBuf {
    let path = std::env::temp_dir().join(filename);
    fs::write(&path, contents).expect("write temp file");
    path
}

pub fn seed_material_record(conn: &Connection, path: &Path, extension: &str) -> String {
    insert_material_record(conn, path, extension).expect("seed material")
}

pub fn seed_failed_material_record(conn: &Connection, path: &Path, extension: &str) -> String {
    let material_id = seed_material_record(conn, path, extension);
    update_material_status(conn, &material_id, "failed").expect("mark material as failed");
    material_id
}

pub fn seed_processing_material_record(conn: &Connection, path: &Path, extension: &str) -> String {
    let material_id = seed_material_record(conn, path, extension);
    update_material_status(conn, &material_id, "processing").expect("mark material as processing");
    material_id
}
