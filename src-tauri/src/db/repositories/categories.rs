use chrono::Utc;
use rusqlite::{params, Connection, Result};
use uuid::Uuid;

#[derive(Debug, Clone)]
pub struct CategoryRecord {
    pub id: String,
    pub label: String,
}

pub struct CategoriesRepository<'a> {
    conn: &'a Connection,
}

impl<'a> CategoriesRepository<'a> {
    pub fn new(conn: &'a Connection) -> Self {
        Self { conn }
    }

    pub fn create(&self, kind: &str, label: &str) -> Result<CategoryRecord> {
        let table = table_name(kind);
        let category = CategoryRecord {
            id: Uuid::new_v4().to_string(),
            label: label.to_string(),
        };
        let now = Utc::now().to_rfc3339();

        self.conn.execute(
            &format!("INSERT INTO {table} (id, label, created_at, updated_at) VALUES (?1, ?2, ?3, ?4)"),
            params![category.id, category.label, now.clone(), now],
        )?;

        Ok(category)
    }
}

fn table_name(kind: &str) -> &'static str {
    match kind {
        "project" => "project_categories",
        "template" => "template_categories",
        "style" => "style_categories",
        "material" => "material_categories",
        _ => "material_categories",
    }
}
