#[derive(Debug, Clone)]
pub struct AppConfig {
    pub materials_dir_name: String,
    pub ocr_api_base_url: String,
    pub ocr_api_key: String,
    pub ocr_model: String,
    pub ocr_timeout_secs: u64,
}

impl Default for AppConfig {
    fn default() -> Self {
        Self {
            materials_dir_name: "materials".into(),
            ocr_api_base_url: "https://api.example.com/ocr".into(),
            ocr_api_key: String::new(),
            ocr_model: "default-ocr-model".into(),
            ocr_timeout_secs: 30,
        }
    }
}
