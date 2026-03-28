#[derive(Debug, Clone)]
pub struct AppConfig {
    pub materials_dir_name: String,
}

impl Default for AppConfig {
    fn default() -> Self {
        Self {
            materials_dir_name: "materials".into(),
        }
    }
}
