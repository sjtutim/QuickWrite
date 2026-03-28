use rusqlite::{Connection, Result};
use std::path::Path;

pub fn open_in_memory_database() -> Result<Connection> {
    Connection::open_in_memory()
}

pub fn open_database(path: &Path) -> Result<Connection> {
    Connection::open(path)
}
