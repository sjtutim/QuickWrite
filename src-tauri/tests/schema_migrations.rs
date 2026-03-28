use quickwrite_lib::db::connection::open_in_memory_database;
use quickwrite_lib::db::schema::run_migrations;

fn table_exists(conn: &rusqlite::Connection, table_name: &str) -> bool {
    let mut statement = conn
        .prepare("SELECT name FROM sqlite_master WHERE type = 'table' AND name = ?1")
        .expect("prepare table exists query");

    let mut rows = statement.query([table_name]).expect("query table exists");
    rows.next().expect("read row").is_some()
}

#[test]
fn migrations_create_projects_and_material_fts_tables() {
    let conn = open_in_memory_database().expect("open in-memory database");
    run_migrations(&conn).expect("run migrations");

    assert!(table_exists(&conn, "projects"));
    assert!(table_exists(&conn, "materials"));
    assert!(table_exists(&conn, "material_contents"));
    assert!(table_exists(&conn, "material_content_fts"));
    assert!(table_exists(&conn, "api_config"));
}
