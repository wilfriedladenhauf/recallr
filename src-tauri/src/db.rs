use sqlx::{sqlite::SqlitePool, Pool, Sqlite};
use anyhow::Result;

pub struct Db {
    pool: Pool<Sqlite>,
}

impl Db {
    pub async fn new(url: &str) -> Result<Self> {
        let pool = SqlitePool::connect(url).await?;
        
        // Initial migration
        sqlx::query(
            "CREATE TABLE IF NOT EXISTS events (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                timestamp TEXT NOT NULL,
                duration REAL NOT NULL,
                app TEXT,
                title TEXT,
                url TEXT
            );"
        )
        .execute(&pool)
        .await?;

        sqlx::query(
            "CREATE TABLE IF NOT EXISTS approved_blocks (
                id TEXT PRIMARY KEY,
                title TEXT NOT NULL,
                start_time TEXT NOT NULL,
                end_time TEXT NOT NULL,
                ticket_id TEXT,
                category TEXT NOT NULL
            );"
        )
        .execute(&pool)
        .await?;

        Ok(Self { pool })
    }
}
