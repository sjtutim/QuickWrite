use quickwrite_lib::services::ocr_service::OcrService;

#[tokio::test]
async fn image_ocr_returns_plain_text_from_api_response() {
    let client = OcrService::from_mock_response(r#"{"text":"Invoice Number 2048"}"#);
    let text = client.extract_text("unused-image-path").await.expect("extract text");

    assert!(text.contains("Invoice Number 2048"));
}
