use quickwrite_lib::db::connection::open_in_memory_database;
use quickwrite_lib::db::schema::run_migrations;
use quickwrite_lib::services::workspace_service::WorkspaceService;

#[test]
fn create_or_load_project_document_returns_existing_content() {
    let conn = open_in_memory_database().expect("open database");
    run_migrations(&conn).expect("run migrations");
    let service = WorkspaceService::new(&conn);

    service.save_document("p1", "<p>Intro</p>").expect("save document");

    let document = service.load_document("p1").expect("load document");
    assert!(document.body_html.contains("Intro"));
}
