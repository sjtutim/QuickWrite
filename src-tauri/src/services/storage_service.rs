use std::fs;
use std::path::{Path, PathBuf};

use uuid::Uuid;

pub struct StorageService {
    root_dir: PathBuf,
}

impl StorageService {
    pub fn new(root_dir: PathBuf) -> Self {
        Self { root_dir }
    }

    pub fn copy_material(&self, source_path: &Path) -> Result<(String, PathBuf), String> {
        let extension = source_path
            .extension()
            .and_then(|ext| ext.to_str())
            .ok_or_else(|| "missing file extension".to_string())?
            .to_ascii_lowercase();

        let material_id = Uuid::new_v4().to_string();
        let material_dir = self.root_dir.join(&material_id);
        fs::create_dir_all(&material_dir).map_err(|err| err.to_string())?;

        let stored_path = material_dir.join(format!("original.{extension}"));
        fs::copy(source_path, &stored_path).map_err(|err| err.to_string())?;

        Ok((material_id, stored_path))
    }
}
