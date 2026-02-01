use reqwest;
use anyhow::Result;
use crate::ingestion::models::AwEvent;

pub struct AwClient {
    base_url: String,
    client: reqwest::Client,
}

impl AwClient {
    pub fn new(port: u16) -> Self {
        Self {
            base_url: format!("http://localhost:{}/api/0", port),
            client: reqwest::Client::new(),
        }
    }

    pub async fn check_health(&self) -> bool {
        self.client.get(&format!("{}/health", self.base_url))
            .send()
            .await
            .is_ok()
    }

    pub async fn get_buckets(&self) -> Result<serde_json::Value> {
        let res = self.client.get(&format!("{}/buckets", self.base_url))
            .send()
            .await?
            .json::<serde_json::Value>()
            .await?;
        Ok(res)
    }

    // Fetch window events for the last hour as a sample
    pub async fn fetch_window_events(&self, bucket_id: &str) -> Result<Vec<AwEvent>> {
        let url = format!("{}/buckets/{}/events?limit=100", self.base_url, bucket_id);
        let events = self.client.get(&url)
            .send()
            .await?
            .json::<Vec<AwEvent>>()
            .await?;
        Ok(events)
    }
}
