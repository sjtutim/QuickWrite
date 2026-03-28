use rusqlite::Connection;
use std::fs;

use crate::db::repositories::materials::{
    get_material, update_material_status, upsert_material_content,
};

pub struct ExtractionService<'a> {
    conn: &'a Connection,
}

impl<'a> ExtractionService<'a> {
    pub fn new(conn: &'a Connection) -> Self {
        Self { conn }
    }

    pub fn process_material(&self, material_id: &str) -> Result<(), String> {
        let material = get_material(self.conn, material_id)
            .map_err(|err| err.to_string())?
            .ok_or_else(|| "material not found".to_string())?;

        update_material_status(self.conn, material_id, "processing").map_err(|err| err.to_string())?;

        let plain_text =
            fs::read_to_string(&material.stored_path).map_err(|err| err.to_string())?;

        upsert_material_content(self.conn, material_id, &plain_text).map_err(|err| err.to_string())?;
        update_material_status(self.conn, material_id, "succeeded").map_err(|err| err.to_string())?;

        Ok(())
    }
}
