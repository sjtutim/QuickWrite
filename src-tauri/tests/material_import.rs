use quickwrite_lib::services::import_service::MaterialImportService;
use std::fs;
use std::path::PathBuf;

fn sample_pdf_path() -> PathBuf {
    let mut path = std::env::temp_dir();
    path.push("quickwrite-sample.pdf");
    fs::write(&path, b"%PDF-1.4 sample").expect("write sample pdf");
    path
}

#[test]
fn import_material_copies_file_and_creates_pending_record() {
    let service = MaterialImportService::new(std::env::temp_dir().join("quickwrite-material-tests"));
    let imported = service.import_file(sample_pdf_path()).expect("import file");

    assert_eq!(imported.extraction_status, "pending");
    assert!(imported.stored_path.ends_with("original.pdf"));
}
