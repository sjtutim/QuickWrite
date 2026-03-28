pub mod config;
pub mod commands;
pub mod db;
pub mod domain;
pub mod services;
pub mod tasks;
pub mod tests;

use std::sync::Mutex;
use tauri::Manager;

pub struct DbState(pub Mutex<rusqlite::Connection>);

pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_log::Builder::default().build())
        .setup(|app| {
            let data_dir = app.path().app_data_dir()?;
            std::fs::create_dir_all(&data_dir)?;
            let db_path = data_dir.join("quickwrite.db");
            let conn = db::connection::open_database(&db_path)
                .map_err(|e| e.to_string())?;
            db::schema::run_migrations(&conn)
                .map_err(|e| e.to_string())?;
            app.manage(DbState(Mutex::new(conn)));
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            commands::settings::get_api_config,
            commands::settings::save_api_config,
            commands::settings::test_api_config,
        ])
        .run(tauri::generate_context!())
        .expect("failed to run QuickWrite application");
}
