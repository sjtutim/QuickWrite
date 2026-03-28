use crate::domain::projects::{CreateProjectInput, ProjectRecord, UpdateProjectInput};

#[tauri::command]
pub fn list_projects() -> Result<Vec<ProjectRecord>, String> {
    Ok(Vec::new())
}

#[tauri::command]
pub fn get_project(_project_id: String) -> Result<Option<ProjectRecord>, String> {
    Ok(None)
}

#[tauri::command]
pub fn create_project(input: CreateProjectInput) -> Result<CreateProjectInput, String> {
    Ok(input)
}

#[tauri::command]
pub fn update_project(input: UpdateProjectInput) -> Result<UpdateProjectInput, String> {
    Ok(input)
}

#[tauri::command]
pub fn delete_project(_project_id: String) -> Result<bool, String> {
    Ok(true)
}
