// Prevents additional console window on Windows in release, DO NOT REMOVE!!
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

mod ingestion;

use ingestion::aw_client::AwClient;
use ingestion::models::AwEvent;

#[tauri::command]
async fn fetch_aw_events() -> Result<Vec<AwEvent>, String> {
    let client = AwClient::new(5600);
    // Note: In a real scenario, we'd find the bucket ID dynamically.
    // For MVP, we assume a common pattern or ask the user.
    client.fetch_window_events("aw-watcher-window_main") // placeholder bucket id
        .await
        .map_err(|e| e.to_string())
}

#[tauri::command]
fn greet(name: &str) -> String {
    format!("Hello, {}! You've been greeted from Rust!", name)
}

fn main() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![greet, fetch_aw_events])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
