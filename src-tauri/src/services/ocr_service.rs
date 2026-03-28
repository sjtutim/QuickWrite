use serde::Deserialize;

#[derive(Debug, Clone)]
pub struct OcrService {
    mock_response: Option<String>,
}

impl OcrService {
    pub fn new() -> Self {
        Self { mock_response: None }
    }

    pub fn from_mock_response(response: &str) -> Self {
        Self {
            mock_response: Some(response.to_string()),
        }
    }

    pub async fn extract_text(&self, _image_path: &str) -> Result<String, String> {
        let response_body = self
            .mock_response
            .clone()
            .ok_or_else(|| "live OCR transport not configured yet".to_string())?;

        parse_ocr_text(&response_body)
    }
}

#[derive(Deserialize)]
struct OcrResponse {
    text: String,
}

fn parse_ocr_text(response_body: &str) -> Result<String, String> {
    let response: OcrResponse =
        serde_json::from_str(response_body).map_err(|err| err.to_string())?;
    Ok(response.text)
}
