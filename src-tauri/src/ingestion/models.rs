use serde::{Deserialize, Serialize};
use chrono::{DateTime, Utc};

#[derive(Debug, Serialize, Deserialize, Clone)]
pub struct AwEvent {
    pub id: Option<i64>,
    pub timestamp: DateTime<Utc>,
    pub duration: f64, // seconds
    pub data: AwEventData,
}

#[derive(Debug, Serialize, Deserialize, Clone)]
pub struct AwEventData {
    pub app: Option<String>,
    pub title: Option<String>,
    pub url: Option<String>,
}

#[derive(Debug, Serialize, Deserialize)]
pub struct TimeBlock {
    pub id: String,
    pub title: String,
    pub start_time: DateTime<Utc>,
    pub end_time: DateTime<Utc>,
    pub ticket_id: Option<String>,
    pub category: String,
    pub evidence: Vec<AwEvent>,
}
