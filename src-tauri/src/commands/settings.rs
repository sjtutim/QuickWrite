use serde::{Deserialize, Serialize};
use tauri::State;

use crate::DbState;

#[tauri::command]
pub async fn test_api_config(base_url: String, api_key: String) -> Result<String, String> {
    let url = format!("{}/models", base_url.trim_end_matches('/'));
    let client = reqwest::Client::builder()
        .timeout(std::time::Duration::from_secs(10))
        .build()
        .map_err(|e| e.to_string())?;
    let response = client
        .get(&url)
        .header("Authorization", format!("Bearer {}", api_key))
        .send()
        .await
        .map_err(|e| e.to_string())?;
    if response.status().is_success() {
        Ok(format!("HTTP {}", response.status().as_u16()))
    } else {
        Err(format!("HTTP {}", response.status().as_u16()))
    }
}

#[derive(Serialize, Deserialize)]
pub struct ApiConfig {
    pub base_url: String,
    pub api_key: String,
    pub model: String,
}

#[tauri::command]
pub fn get_api_config(state: State<DbState>) -> Result<ApiConfig, String> {
    let conn = state.0.lock().map_err(|e| e.to_string())?;
    let result = conn.query_row(
        "SELECT base_url, api_key, model FROM api_config WHERE id = 1",
        [],
        |row| {
            Ok(ApiConfig {
                base_url: row.get(0)?,
                api_key: row.get(1)?,
                model: row.get(2)?,
            })
        },
    );
    match result {
        Ok(config) => Ok(config),
        Err(rusqlite::Error::QueryReturnedNoRows) => Ok(ApiConfig {
            base_url: String::new(),
            api_key: String::new(),
            model: String::new(),
        }),
        Err(e) => Err(e.to_string()),
    }
}

#[tauri::command]
pub fn save_api_config(config: ApiConfig, state: State<DbState>) -> Result<(), String> {
    let conn = state.0.lock().map_err(|e| e.to_string())?;
    conn.execute(
        "INSERT OR REPLACE INTO api_config (id, base_url, api_key, model) VALUES (1, ?1, ?2, ?3)",
        rusqlite::params![config.base_url, config.api_key, config.model],
    )
    .map_err(|e| e.to_string())?;
    Ok(())
}
