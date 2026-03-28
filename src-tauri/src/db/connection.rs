use rusqlite::{Connection, Result};

pub fn open_in_memory_database() -> Result<Connection> {
    Connection::open_in_memory()
}
