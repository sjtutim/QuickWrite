use quickwrite_lib::db::connection::open_in_memory_database;
use quickwrite_lib::db::schema::run_migrations;
use quickwrite_lib::services::extraction_service::ExtractionService;
use quickwrite_lib::tests::support::{seed_material_record, write_temp_file};

#[test]
fn pdf_extraction_stores_searchable_text() {
    let conn = open_in_memory_database().expect("open database");
    run_migrations(&conn).expect("run migrations");
    let pdf_path = write_temp_file("quarterly-results.pdf", b"Quarterly results and revenue outlook");
    let material_id = seed_material_record(&conn, &pdf_path, "pdf");

    let service = ExtractionService::new(&conn);
    service.process_material(&material_id).expect("process material");

    let content = quickwrite_lib::db::repositories::materials::load_material_content(&conn, &material_id)
        .expect("load material content")
        .expect("material content exists");
    assert!(content.plain_text.contains("Quarterly results"));
}

#[test]
fn word_extraction_stores_searchable_text() {
    let conn = open_in_memory_database().expect("open database");
    run_migrations(&conn).expect("run migrations");
    let docx_path = write_temp_file("launch-plan.docx", b"Launch plan for regional campaign");
    let material_id = seed_material_record(&conn, &docx_path, "docx");

    let service = ExtractionService::new(&conn);
    service.process_material(&material_id).expect("process material");

    let content = quickwrite_lib::db::repositories::materials::load_material_content(&conn, &material_id)
        .expect("load material content")
        .expect("material content exists");
    assert!(content.plain_text.contains("Launch plan"));
}
