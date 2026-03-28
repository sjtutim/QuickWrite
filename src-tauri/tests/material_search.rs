use quickwrite_lib::db::connection::open_in_memory_database;
use quickwrite_lib::db::repositories::materials::{insert_material_record, upsert_material_content};
use quickwrite_lib::db::repositories::search::SearchRepository;
use quickwrite_lib::db::schema::run_migrations;
use quickwrite_lib::tests::support::write_temp_file;

#[test]
fn material_search_returns_ranked_snippets() {
    let conn = open_in_memory_database().expect("open database");
    run_migrations(&conn).expect("run migrations");
    let path = write_temp_file("launch-plan-search.txt", b"The launch plan includes a Shanghai event.");
    let material_id = insert_material_record(&conn, &path, "txt").expect("insert material");
    upsert_material_content(&conn, &material_id, "The launch plan includes a Shanghai event.")
        .expect("upsert content");
    let repo = SearchRepository::new(&conn);

    let results = repo.search_materials("Shanghai").expect("search materials");

    assert_eq!(results.len(), 1);
    assert!(results[0].snippet.contains("Shanghai"));
}
