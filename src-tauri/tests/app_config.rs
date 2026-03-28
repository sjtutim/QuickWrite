use quickwrite_lib::config::AppConfig;

#[test]
fn app_config_exposes_material_storage_dir_name() {
    let config = AppConfig::default();

    assert_eq!(config.materials_dir_name, "materials");
}
