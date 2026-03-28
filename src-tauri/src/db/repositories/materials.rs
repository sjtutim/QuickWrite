use chrono::Utc;
use rusqlite::{params, Connection, OptionalExtension, Result};
use std::path::Path;
use uuid::Uuid;

use crate::domain::materials::MaterialRecord;

#[derive(Debug, Clone)]
pub struct MaterialContentRecord {
    pub material_id: String,
    pub plain_text: String,
}

pub fn insert_material_record(conn: &Connection, path: &Path, extension: &str) -> Result<String> {
    let now = Utc::now().to_rfc3339();
    let material_id = Uuid::new_v4().to_string();
    let original_filename = path
        .file_name()
        .and_then(|name| name.to_str())
        .unwrap_or("material")
        .to_string();

    let record = MaterialRecord {
        id: material_id.clone(),
        title: original_filename.clone(),
        original_filename,
        media_type: extension.to_string(),
        file_extension: extension.to_string(),
        file_size_bytes: std::fs::metadata(path).map(|meta| meta.len() as i64).unwrap_or_default(),
        stored_path: path.to_string_lossy().to_string(),
        category_id: None,
        extraction_status: "pending".into(),
        created_at: now.clone(),
        updated_at: now,
    };

    conn.execute(
        "
        INSERT INTO materials (
            id, title, original_filename, media_type, file_extension, file_size_bytes, stored_path,
            category_id, extraction_status, created_at, updated_at
        ) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11)
        ",
        params![
            record.id,
            record.title,
            record.original_filename,
            record.media_type,
            record.file_extension,
            record.file_size_bytes,
            record.stored_path,
            record.category_id,
            record.extraction_status,
            record.created_at,
            record.updated_at
        ],
    )?;

    Ok(material_id)
}

pub fn get_material(conn: &Connection, material_id: &str) -> Result<Option<MaterialRecord>> {
    conn.query_row(
        "
        SELECT id, title, original_filename, media_type, file_extension, file_size_bytes, stored_path,
               category_id, extraction_status, created_at, updated_at
        FROM materials
        WHERE id = ?1
        ",
        [material_id],
        |row| {
            Ok(MaterialRecord {
                id: row.get(0)?,
                title: row.get(1)?,
                original_filename: row.get(2)?,
                media_type: row.get(3)?,
                file_extension: row.get(4)?,
                file_size_bytes: row.get(5)?,
                stored_path: row.get(6)?,
                category_id: row.get(7)?,
                extraction_status: row.get(8)?,
                created_at: row.get(9)?,
                updated_at: row.get(10)?,
            })
        },
    )
    .optional()
}

pub fn update_material_status(conn: &Connection, material_id: &str, status: &str) -> Result<()> {
    conn.execute(
        "UPDATE materials SET extraction_status = ?2, updated_at = ?3 WHERE id = ?1",
        params![material_id, status, Utc::now().to_rfc3339()],
    )?;
    Ok(())
}

pub fn upsert_material_content(conn: &Connection, material_id: &str, plain_text: &str) -> Result<()> {
    let now = Utc::now().to_rfc3339();
    conn.execute(
        "
        INSERT INTO material_contents (material_id, plain_text, created_at, updated_at)
        VALUES (?1, ?2, ?3, ?4)
        ON CONFLICT(material_id) DO UPDATE SET plain_text = excluded.plain_text, updated_at = excluded.updated_at
        ",
        params![material_id, plain_text, now.clone(), now],
    )?;

    conn.execute("DELETE FROM material_content_fts WHERE material_id = ?1", [material_id])?;
    conn.execute(
        "INSERT INTO material_content_fts (material_id, plain_text) VALUES (?1, ?2)",
        params![material_id, plain_text],
    )?;

    Ok(())
}

pub fn load_material_content(conn: &Connection, material_id: &str) -> Result<Option<MaterialContentRecord>> {
    conn.query_row(
        "SELECT material_id, plain_text FROM material_contents WHERE material_id = ?1",
        [material_id],
        |row| {
            Ok(MaterialContentRecord {
                material_id: row.get(0)?,
                plain_text: row.get(1)?,
            })
        },
    )
    .optional()
}

pub fn list_incomplete_material_ids(conn: &Connection) -> Result<Vec<String>> {
    let mut statement = conn.prepare(
        "
        SELECT id
        FROM materials
        WHERE extraction_status IN ('pending', 'processing', 'failed')
        ",
    )?;

    let rows = statement.query_map([], |row| row.get(0))?;
    rows.collect()
}
