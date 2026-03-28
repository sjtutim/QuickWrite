use quickwrite_lib::db::connection::open_in_memory_database;
use quickwrite_lib::db::repositories::materials::get_material;
use quickwrite_lib::db::schema::run_migrations;
use quickwrite_lib::tasks::extraction_worker::ExtractionWorker;
use quickwrite_lib::tests::support::{seed_processing_material_record, write_temp_file};

#[tokio::test]
async fn processing_jobs_are_requeued_on_startup() {
    let conn = open_in_memory_database().expect("open database");
    run_migrations(&conn).expect("run migrations");
    let image_path = write_temp_file("processing-image.jpg", b"Recovered startup text");
    let material_id = seed_processing_material_record(&conn, &image_path, "jpg");
    let worker = ExtractionWorker::new(&conn);

    worker.resume_incomplete_jobs().await.expect("resume jobs");

    let record = get_material(&conn, &material_id)
        .expect("load material")
        .expect("material exists");
    assert_eq!(record.extraction_status, "succeeded");
}
