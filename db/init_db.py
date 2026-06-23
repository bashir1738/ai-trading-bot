import sqlite3
import os

db_path = "db/trading_bot.db"
sql_path = "db/init_db.sql"

print(f"Initializing database at: {db_path}")

# Ensure the db directory exists
os.makedirs(os.path.dirname(db_path), exist_ok=True)

try:
    with open(sql_path, "r") as f:
        sql_script = f.read()

    conn = sqlite3.connect(db_path)
    cursor = conn.cursor()
    cursor.executescript(sql_script)
    conn.commit()
    conn.close()
    print("Database successfully initialized!")
except Exception as e:
    print(f"Error initializing database: {e}")
