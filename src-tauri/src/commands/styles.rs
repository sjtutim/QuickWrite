use crate::domain::styles::{CreateStyleInput, StyleRecord, UpdateStyleInput};

#[tauri::command]
pub fn list_styles() -> Result<Vec<StyleRecord>, String> {
    Ok(Vec::new())
}

#[tauri::command]
pub fn get_style(_style_id: String) -> Result<Option<StyleRecord>, String> {
    Ok(None)
}

#[tauri::command]
pub fn create_style(input: CreateStyleInput) -> Result<CreateStyleInput, String> {
    Ok(input)
}

#[tauri::command]
pub fn update_style(input: UpdateStyleInput) -> Result<UpdateStyleInput, String> {
    Ok(input)
}

#[tauri::command]
pub fn delete_style(_style_id: String) -> Result<bool, String> {
    Ok(true)
}
