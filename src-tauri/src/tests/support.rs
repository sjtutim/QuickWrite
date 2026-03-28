use std::fs;
use std::path::{Path, PathBuf};

use rusqlite::Connection;

use crate::db::repositories::materials::insert_material_record;

pub fn write_temp_file(filename: &str, contents: &[u8]) -> PathBuf {
    let path = std::env::temp_dir().join(filename);
    fs::write(&path, contents).expect("write temp file");
    path
}

pub fn seed_material_record(conn: &Connection, path: &Path, extension: &str) -> String {
    insert_material_record(conn, path, extension).expect("seed material")
}
