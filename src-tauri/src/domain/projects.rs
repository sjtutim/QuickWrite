use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Deserialize, Serialize)]
pub struct CreateProjectInput {
    pub name: String,
    pub description: Option<String>,
    pub category_id: Option<String>,
    pub template_id: Option<String>,
    pub style_id: Option<String>,
}

#[derive(Debug, Clone, Deserialize, Serialize)]
pub struct UpdateProjectInput {
    pub id: String,
    pub name: String,
    pub description: Option<String>,
    pub category_id: Option<String>,
    pub template_id: Option<String>,
    pub style_id: Option<String>,
}

#[derive(Debug, Clone, Deserialize, Serialize)]
pub struct ProjectRecord {
    pub id: String,
    pub name: String,
    pub description: Option<String>,
    pub category_id: Option<String>,
    pub template_id: Option<String>,
    pub style_id: Option<String>,
    pub created_at: String,
    pub updated_at: String,
}
