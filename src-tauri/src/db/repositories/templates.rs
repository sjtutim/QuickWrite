use chrono::Utc;
use rusqlite::{params, Connection, Result};
use uuid::Uuid;

use crate::domain::templates::{CreateTemplateInput, TemplateRecord, UpdateTemplateInput};

pub struct TemplatesRepository<'a> {
    conn: &'a Connection,
}

impl<'a> TemplatesRepository<'a> {
    pub fn new(conn: &'a Connection) -> Self {
        Self { conn }
    }

    pub fn create(&self, input: CreateTemplateInput) -> Result<TemplateRecord> {
        let now = timestamp_now();
        let template = TemplateRecord {
            id: Uuid::new_v4().to_string(),
            title: input.title,
            description: input.description,
            category_id: input.category_id,
            body: input.body,
            created_at: now.clone(),
            updated_at: now,
        };

        self.conn.execute(
            "
            INSERT INTO templates (id, title, description, category_id, body, created_at, updated_at)
            VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7)
            ",
            params![
                template.id,
                template.title,
                template.description,
                template.category_id,
                template.body,
                template.created_at,
                template.updated_at
            ],
        )?;

        Ok(template)
    }

    pub fn list(&self) -> Result<Vec<TemplateRecord>> {
        let mut statement = self.conn.prepare(
            "
            SELECT id, title, description, category_id, body, created_at, updated_at
            FROM templates
            ORDER BY updated_at DESC
            ",
        )?;

        let rows = statement.query_map([], |row| {
            Ok(TemplateRecord {
                id: row.get(0)?,
                title: row.get(1)?,
                description: row.get(2)?,
                category_id: row.get(3)?,
                body: row.get(4)?,
                created_at: row.get(5)?,
                updated_at: row.get(6)?,
            })
        })?;

        rows.collect()
    }

    pub fn get(&self, template_id: &str) -> Result<Option<TemplateRecord>> {
        let mut statement = self.conn.prepare(
            "
            SELECT id, title, description, category_id, body, created_at, updated_at
            FROM templates
            WHERE id = ?1
            ",
        )?;

        let mut rows = statement.query([template_id])?;
        if let Some(row) = rows.next()? {
            Ok(Some(TemplateRecord {
                id: row.get(0)?,
                title: row.get(1)?,
                description: row.get(2)?,
                category_id: row.get(3)?,
                body: row.get(4)?,
                created_at: row.get(5)?,
                updated_at: row.get(6)?,
            }))
        } else {
            Ok(None)
        }
    }

    pub fn update(&self, input: UpdateTemplateInput) -> Result<Option<TemplateRecord>> {
        let changed = self.conn.execute(
            "
            UPDATE templates
            SET title = ?2, description = ?3, category_id = ?4, body = ?5, updated_at = ?6
            WHERE id = ?1
            ",
            params![
                input.id,
                input.title,
                input.description,
                input.category_id,
                input.body,
                timestamp_now()
            ],
        )?;

        if changed == 0 {
            return Ok(None);
        }

        self.get(&input.id)
    }

    pub fn delete(&self, template_id: &str) -> Result<bool> {
        Ok(self
            .conn
            .execute("DELETE FROM templates WHERE id = ?1", [template_id])?
            > 0)
    }
}

fn timestamp_now() -> String {
    Utc::now().to_rfc3339()
}
