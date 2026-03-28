use rusqlite::{params, Connection, Result};

#[derive(Debug, Clone)]
pub struct MaterialSearchResult {
    pub material_id: String,
    pub title: String,
    pub snippet: String,
}

pub struct SearchRepository<'a> {
    conn: &'a Connection,
}

impl<'a> SearchRepository<'a> {
    pub fn new(conn: &'a Connection) -> Self {
        Self { conn }
    }

    pub fn search_materials(&self, keyword: &str) -> Result<Vec<MaterialSearchResult>> {
        let mut statement = self.conn.prepare(
            "
            SELECT m.id, m.title, snippet(material_content_fts, 1, '[', ']', '...', 10) AS snippet
            FROM material_content_fts
            JOIN materials m ON m.id = material_content_fts.material_id
            WHERE material_content_fts MATCH ?1
            ORDER BY bm25(material_content_fts)
            ",
        )?;

        let rows = statement.query_map(params![keyword], |row| {
            Ok(MaterialSearchResult {
                material_id: row.get(0)?,
                title: row.get(1)?,
                snippet: row.get(2)?,
            })
        })?;

        rows.collect()
    }
}
