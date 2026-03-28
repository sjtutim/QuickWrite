use rusqlite::Connection;

use crate::db::repositories::materials::list_incomplete_material_ids;
use crate::services::extraction_service::ExtractionService;

pub struct ExtractionWorker<'a> {
    conn: &'a Connection,
}

impl<'a> ExtractionWorker<'a> {
    pub fn new(conn: &'a Connection) -> Self {
        Self { conn }
    }

    pub async fn retry(&self, material_id: &str) -> Result<(), String> {
        let service = ExtractionService::new(self.conn);
        service.process_material(material_id)
    }

    pub async fn resume_incomplete_jobs(&self) -> Result<(), String> {
        let material_ids = list_incomplete_material_ids(self.conn).map_err(|err| err.to_string())?;

        for material_id in material_ids {
            self.retry(&material_id).await?;
        }

        Ok(())
    }
}
