use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Deserialize, Serialize)]
pub struct ProjectDocument {
    pub id: String,
    pub project_id: String,
    pub body_html: String,
    pub created_at: String,
    pub updated_at: String,
}
