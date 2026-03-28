use quickwrite_lib::db::connection::open_in_memory_database;
use quickwrite_lib::db::repositories::categories::CategoriesRepository;
use quickwrite_lib::db::schema::run_migrations;

#[test]
fn create_material_category_returns_saved_label() {
    let conn = open_in_memory_database().expect("open database");
    run_migrations(&conn).expect("run migrations");
    let repo = CategoriesRepository::new(&conn);
    let category = repo.create("material", "Research").expect("create category");
    assert_eq!(category.label, "Research");
}
