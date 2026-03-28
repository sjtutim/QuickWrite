pub mod config;
pub mod commands;
pub mod db;
pub mod domain;
pub mod services;
pub mod tasks;
pub mod tests;

pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_log::Builder::default().build())
        .run(tauri::generate_context!())
        .expect("failed to run QuickWrite application");
}
