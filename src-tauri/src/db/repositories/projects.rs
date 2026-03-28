use chrono::Utc;
use rusqlite::{params, Connection, Result};
use uuid::Uuid;

use crate::domain::projects::{CreateProjectInput, ProjectRecord, UpdateProjectInput};

pub struct ProjectsRepository<'a> {
    conn: &'a Connection,
}

impl<'a> ProjectsRepository<'a> {
    pub fn new(conn: &'a Connection) -> Self {
        Self { conn }
    }

    pub fn create(&self, input: CreateProjectInput) -> Result<ProjectRecord> {
        let project = ProjectRecord {
            id: Uuid::new_v4().to_string(),
            name: input.name,
            description: input.description,
            category_id: input.category_id,
            template_id: input.template_id,
            style_id: input.style_id,
            created_at: timestamp_now(),
            updated_at: timestamp_now(),
        };

        self.conn.execute(
            "
            INSERT INTO projects (
                id, name, description, category_id, template_id, style_id, created_at, updated_at
            ) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8)
            ",
            params![
                project.id,
                project.name,
                project.description,
                project.category_id,
                project.template_id,
                project.style_id,
                project.created_at,
                project.updated_at
            ],
        )?;

        Ok(project)
    }

    pub fn get(&self, project_id: &str) -> Result<Option<ProjectRecord>> {
        let mut statement = self.conn.prepare(
            "
            SELECT id, name, description, category_id, template_id, style_id, created_at, updated_at
            FROM projects
            WHERE id = ?1
            ",
        )?;

        let mut rows = statement.query([project_id])?;
        if let Some(row) = rows.next()? {
            Ok(Some(ProjectRecord {
                id: row.get(0)?,
                name: row.get(1)?,
                description: row.get(2)?,
                category_id: row.get(3)?,
                template_id: row.get(4)?,
                style_id: row.get(5)?,
                created_at: row.get(6)?,
                updated_at: row.get(7)?,
            }))
        } else {
            Ok(None)
        }
    }

    pub fn list(&self) -> Result<Vec<ProjectRecord>> {
        let mut statement = self.conn.prepare(
            "
            SELECT id, name, description, category_id, template_id, style_id, created_at, updated_at
            FROM projects
            ORDER BY updated_at DESC
            ",
        )?;

        let rows = statement.query_map([], |row| {
            Ok(ProjectRecord {
                id: row.get(0)?,
                name: row.get(1)?,
                description: row.get(2)?,
                category_id: row.get(3)?,
                template_id: row.get(4)?,
                style_id: row.get(5)?,
                created_at: row.get(6)?,
                updated_at: row.get(7)?,
            })
        })?;

        rows.collect()
    }

    pub fn update(&self, input: UpdateProjectInput) -> Result<Option<ProjectRecord>> {
        let updated_at = timestamp_now();
        let changed = self.conn.execute(
            "
            UPDATE projects
            SET
                name = ?2,
                description = ?3,
                category_id = ?4,
                template_id = ?5,
                style_id = ?6,
                updated_at = ?7
            WHERE id = ?1
            ",
            params![
                input.id,
                input.name,
                input.description,
                input.category_id,
                input.template_id,
                input.style_id,
                updated_at
            ],
        )?;

        if changed == 0 {
            return Ok(None);
        }

        self.get(&input.id)
    }

    pub fn delete(&self, project_id: &str) -> Result<bool> {
        let changed = self
            .conn
            .execute("DELETE FROM projects WHERE id = ?1", [project_id])?;

        Ok(changed > 0)
    }
}

fn timestamp_now() -> String {
    Utc::now().to_rfc3339()
}
