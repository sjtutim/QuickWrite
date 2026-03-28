use chrono::Utc;
use std::fs;
use std::path::PathBuf;

use crate::domain::materials::MaterialRecord;
use crate::services::storage_service::StorageService;

pub struct MaterialImportService {
    storage: StorageService,
}

impl MaterialImportService {
    pub fn new(root_dir: PathBuf) -> Self {
        Self {
            storage: StorageService::new(root_dir),
        }
    }

    pub fn import_file(&self, source_path: PathBuf) -> Result<MaterialRecord, String> {
        let metadata = fs::metadata(&source_path).map_err(|err| err.to_string())?;
        let original_filename = source_path
            .file_name()
            .and_then(|name| name.to_str())
            .ok_or_else(|| "invalid file name".to_string())?
            .to_string();

        let title = original_filename.clone();
        let extension = source_path
            .extension()
            .and_then(|ext| ext.to_str())
            .ok_or_else(|| "missing file extension".to_string())?
            .to_ascii_lowercase();

        validate_extension(&extension)?;

        let media_type = match extension.as_str() {
            "pdf" => "application/pdf",
            "docx" => "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
            "doc" => "application/msword",
            "png" => "image/png",
            "jpg" | "jpeg" => "image/jpeg",
            "webp" => "image/webp",
            _ => unreachable!(),
        }
        .to_string();

        let (material_id, stored_path) = self.storage.copy_material(&source_path)?;
        let now = Utc::now().to_rfc3339();

        Ok(MaterialRecord {
            id: material_id,
            title,
            original_filename,
            media_type,
            file_extension: extension,
            file_size_bytes: metadata.len() as i64,
            stored_path: stored_path.to_string_lossy().to_string(),
            category_id: None,
            extraction_status: "pending".into(),
            created_at: now.clone(),
            updated_at: now,
        })
    }
}

fn validate_extension(extension: &str) -> Result<(), String> {
    match extension {
        "pdf" | "docx" | "doc" | "png" | "jpg" | "jpeg" | "webp" => Ok(()),
        _ => Err(format!("unsupported extension: {extension}")),
    }
}
