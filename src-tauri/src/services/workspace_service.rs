use rusqlite::Connection;

use crate::db::repositories::documents;
use crate::domain::workspace::ProjectDocument;

pub struct WorkspaceService<'a> {
    conn: &'a Connection,
}

impl<'a> WorkspaceService<'a> {
    pub fn new(conn: &'a Connection) -> Self {
        Self { conn }
    }

    pub fn load_document(&self, project_id: &str) -> Result<ProjectDocument, String> {
        if let Some(document) = documents::load_document(self.conn, project_id).map_err(|err| err.to_string())? {
            return Ok(document);
        }

        documents::save_document(self.conn, project_id, "").map_err(|err| err.to_string())
    }

    pub fn save_document(&self, project_id: &str, body_html: &str) -> Result<ProjectDocument, String> {
        documents::save_document(self.conn, project_id, body_html).map_err(|err| err.to_string())
    }
}
