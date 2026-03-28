use quickwrite_lib::db::connection::open_in_memory_database;
use quickwrite_lib::db::repositories::materials::get_material;
use quickwrite_lib::db::schema::run_migrations;
use quickwrite_lib::tasks::extraction_worker::ExtractionWorker;
use quickwrite_lib::tests::support::{seed_failed_material_record, write_temp_file};

#[tokio::test]
async fn failed_material_can_be_requeued_and_completed() {
    let conn = open_in_memory_database().expect("open database");
    run_migrations(&conn).expect("run migrations");
    let image_path = write_temp_file("failed-image.jpg", b"Recovered OCR text");
    let material_id = seed_failed_material_record(&conn, &image_path, "jpg");

    let worker = ExtractionWorker::new(&conn);
    worker.retry(&material_id).await.expect("retry extraction");

    let record = get_material(&conn, &material_id)
        .expect("load material")
        .expect("material exists");
    assert_eq!(record.extraction_status, "succeeded");
}
