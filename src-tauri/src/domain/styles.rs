use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Deserialize, Serialize)]
pub struct CreateStyleInput {
    pub title: String,
    pub description: Option<String>,
    pub category_id: Option<String>,
    pub guidance: String,
    pub example_text: Option<String>,
}

#[derive(Debug, Clone, Deserialize, Serialize)]
pub struct UpdateStyleInput {
    pub id: String,
    pub title: String,
    pub description: Option<String>,
    pub category_id: Option<String>,
    pub guidance: String,
    pub example_text: Option<String>,
}

#[derive(Debug, Clone, Deserialize, Serialize)]
pub struct StyleRecord {
    pub id: String,
    pub title: String,
    pub description: Option<String>,
    pub category_id: Option<String>,
    pub guidance: String,
    pub example_text: Option<String>,
    pub created_at: String,
    pub updated_at: String,
}
