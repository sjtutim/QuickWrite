use crate::db::repositories::categories::CategoryRecord;

#[tauri::command]
pub fn list_categories(_kind: String) -> Result<Vec<CategoryRecord>, String> {
    Ok(Vec::new())
}
