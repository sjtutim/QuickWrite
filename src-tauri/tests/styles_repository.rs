use quickwrite_lib::db::connection::open_in_memory_database;
use quickwrite_lib::db::repositories::styles::StylesRepository;
use quickwrite_lib::db::schema::run_migrations;
use quickwrite_lib::domain::styles::CreateStyleInput;

#[test]
fn create_style_persists_guidance_and_example() {
    let conn = open_in_memory_database().expect("open database");
    run_migrations(&conn).expect("run migrations");

    let repo = StylesRepository::new(&conn);
    let style = repo
        .create(CreateStyleInput {
            title: "Formal Business".into(),
            description: Some("Reserved professional tone".into()),
            category_id: None,
            guidance: "Use formal and concise language.".into(),
            example_text: Some("We are pleased to announce...".into()),
        })
        .expect("create style");

    assert!(style.guidance.contains("formal"));
}
