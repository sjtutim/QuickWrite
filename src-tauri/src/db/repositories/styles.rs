use chrono::Utc;
use rusqlite::{params, Connection, Result};
use uuid::Uuid;

use crate::domain::styles::{CreateStyleInput, StyleRecord, UpdateStyleInput};

pub struct StylesRepository<'a> {
    conn: &'a Connection,
}

impl<'a> StylesRepository<'a> {
    pub fn new(conn: &'a Connection) -> Self {
        Self { conn }
    }

    pub fn create(&self, input: CreateStyleInput) -> Result<StyleRecord> {
        let now = timestamp_now();
        let style = StyleRecord {
            id: Uuid::new_v4().to_string(),
            title: input.title,
            description: input.description,
            category_id: input.category_id,
            guidance: input.guidance,
            example_text: input.example_text,
            created_at: now.clone(),
            updated_at: now,
        };

        self.conn.execute(
            "
            INSERT INTO styles (id, title, description, category_id, guidance, example_text, created_at, updated_at)
            VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8)
            ",
            params![
                style.id,
                style.title,
                style.description,
                style.category_id,
                style.guidance,
                style.example_text,
                style.created_at,
                style.updated_at
            ],
        )?;

        Ok(style)
    }

    pub fn list(&self) -> Result<Vec<StyleRecord>> {
        let mut statement = self.conn.prepare(
            "
            SELECT id, title, description, category_id, guidance, example_text, created_at, updated_at
            FROM styles
            ORDER BY updated_at DESC
            ",
        )?;

        let rows = statement.query_map([], |row| {
            Ok(StyleRecord {
                id: row.get(0)?,
                title: row.get(1)?,
                description: row.get(2)?,
                category_id: row.get(3)?,
                guidance: row.get(4)?,
                example_text: row.get(5)?,
                created_at: row.get(6)?,
                updated_at: row.get(7)?,
            })
        })?;

        rows.collect()
    }

    pub fn get(&self, style_id: &str) -> Result<Option<StyleRecord>> {
        let mut statement = self.conn.prepare(
            "
            SELECT id, title, description, category_id, guidance, example_text, created_at, updated_at
            FROM styles
            WHERE id = ?1
            ",
        )?;

        let mut rows = statement.query([style_id])?;
        if let Some(row) = rows.next()? {
            Ok(Some(StyleRecord {
                id: row.get(0)?,
                title: row.get(1)?,
                description: row.get(2)?,
                category_id: row.get(3)?,
                guidance: row.get(4)?,
                example_text: row.get(5)?,
                created_at: row.get(6)?,
                updated_at: row.get(7)?,
            }))
        } else {
            Ok(None)
        }
    }

    pub fn update(&self, input: UpdateStyleInput) -> Result<Option<StyleRecord>> {
        let changed = self.conn.execute(
            "
            UPDATE styles
            SET title = ?2, description = ?3, category_id = ?4, guidance = ?5, example_text = ?6, updated_at = ?7
            WHERE id = ?1
            ",
            params![
                input.id,
                input.title,
                input.description,
                input.category_id,
                input.guidance,
                input.example_text,
                timestamp_now()
            ],
        )?;

        if changed == 0 {
            return Ok(None);
        }

        self.get(&input.id)
    }

    pub fn delete(&self, style_id: &str) -> Result<bool> {
        Ok(self.conn.execute("DELETE FROM styles WHERE id = ?1", [style_id])? > 0)
    }
}

fn timestamp_now() -> String {
    Utc::now().to_rfc3339()
}
