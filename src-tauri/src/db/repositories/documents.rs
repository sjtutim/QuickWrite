use chrono::Utc;
use rusqlite::{params, Connection, OptionalExtension, Result};
use uuid::Uuid;

use crate::domain::workspace::ProjectDocument;

pub fn load_document(conn: &Connection, project_id: &str) -> Result<Option<ProjectDocument>> {
    conn.query_row(
        "
        SELECT id, project_id, body_html, created_at, updated_at
        FROM documents
        WHERE project_id = ?1
        ",
        [project_id],
        |row| {
            Ok(ProjectDocument {
                id: row.get(0)?,
                project_id: row.get(1)?,
                body_html: row.get(2)?,
                created_at: row.get(3)?,
                updated_at: row.get(4)?,
            })
        },
    )
    .optional()
}

pub fn save_document(conn: &Connection, project_id: &str, body_html: &str) -> Result<ProjectDocument> {
    let now = Utc::now().to_rfc3339();
    ensure_project_exists(conn, project_id, &now)?;

    if load_document(conn, project_id)?.is_some() {
        conn.execute(
            "UPDATE documents SET body_html = ?2, updated_at = ?3 WHERE project_id = ?1",
            params![project_id, body_html, now],
        )?;

        return load_document(conn, project_id).map(|doc| doc.expect("document should exist after update"));
    }

    let document = ProjectDocument {
        id: Uuid::new_v4().to_string(),
        project_id: project_id.to_string(),
        body_html: body_html.to_string(),
        created_at: now.clone(),
        updated_at: now,
    };

    conn.execute(
        "
        INSERT INTO documents (id, project_id, body_html, created_at, updated_at)
        VALUES (?1, ?2, ?3, ?4, ?5)
        ",
        params![
            document.id,
            document.project_id,
            document.body_html,
            document.created_at,
            document.updated_at
        ],
    )?;

    Ok(document)
}

fn ensure_project_exists(conn: &Connection, project_id: &str, timestamp: &str) -> Result<()> {
    let exists = conn
        .query_row(
            "SELECT id FROM projects WHERE id = ?1",
            [project_id],
            |row| row.get::<_, String>(0),
        )
        .optional()?;

    if exists.is_none() {
        conn.execute(
            "
            INSERT INTO projects (id, name, description, category_id, template_id, style_id, created_at, updated_at)
            VALUES (?1, ?2, NULL, NULL, NULL, NULL, ?3, ?3)
            ",
            params![project_id, format!("Project {project_id}"), timestamp],
        )?;
    }

    Ok(())
}
