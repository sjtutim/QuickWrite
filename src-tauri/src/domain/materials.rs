use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Deserialize, Serialize)]
pub struct MaterialRecord {
    pub id: String,
    pub title: String,
    pub original_filename: String,
    pub media_type: String,
    pub file_extension: String,
    pub file_size_bytes: i64,
    pub stored_path: String,
    pub category_id: Option<String>,
    pub extraction_status: String,
    pub created_at: String,
    pub updated_at: String,
}
