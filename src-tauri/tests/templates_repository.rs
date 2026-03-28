use quickwrite_lib::db::connection::open_in_memory_database;
use quickwrite_lib::db::repositories::templates::TemplatesRepository;
use quickwrite_lib::db::schema::run_migrations;
use quickwrite_lib::domain::templates::CreateTemplateInput;

#[test]
fn create_template_persists_body_content() {
    let conn = open_in_memory_database().expect("open database");
    run_migrations(&conn).expect("run migrations");

    let repo = TemplatesRepository::new(&conn);
    let template = repo
        .create(CreateTemplateInput {
            title: "Press Release".into(),
            description: Some("Launch template".into()),
            category_id: None,
            body: "<p>Headline</p><p>Body</p>".into(),
        })
        .expect("create template");

    assert!(template.body.contains("Headline"));
}
