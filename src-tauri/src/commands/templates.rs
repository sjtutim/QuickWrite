use crate::domain::templates::{CreateTemplateInput, TemplateRecord, UpdateTemplateInput};

#[tauri::command]
pub fn list_templates() -> Result<Vec<TemplateRecord>, String> {
    Ok(Vec::new())
}

#[tauri::command]
pub fn get_template(_template_id: String) -> Result<Option<TemplateRecord>, String> {
    Ok(None)
}

#[tauri::command]
pub fn create_template(input: CreateTemplateInput) -> Result<CreateTemplateInput, String> {
    Ok(input)
}

#[tauri::command]
pub fn update_template(input: UpdateTemplateInput) -> Result<UpdateTemplateInput, String> {
    Ok(input)
}

#[tauri::command]
pub fn delete_template(_template_id: String) -> Result<bool, String> {
    Ok(true)
}
