use quickwrite_lib::db::connection::open_in_memory_database;
use quickwrite_lib::db::repositories::projects::ProjectsRepository;
use quickwrite_lib::db::schema::run_migrations;
use quickwrite_lib::domain::projects::CreateProjectInput;

#[test]
fn create_project_persists_default_template_and_style_ids() {
    let conn = open_in_memory_database().expect("open database");
    run_migrations(&conn).expect("run migrations");

    let repo = ProjectsRepository::new(&conn);
    let project = repo
        .create(CreateProjectInput {
            name: "Article Alpha".into(),
            description: Some("Draft project".into()),
            category_id: None,
            template_id: Some("tpl-1".into()),
            style_id: Some("sty-1".into()),
        })
        .expect("create project");

    assert_eq!(project.name, "Article Alpha");
    assert_eq!(project.template_id.as_deref(), Some("tpl-1"));
    assert_eq!(project.style_id.as_deref(), Some("sty-1"));
}
