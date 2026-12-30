import datetime
import os
import sqlite3

DB_NAME = "bmi_history.db"


def get_db_path(base_dir=None):
    if base_dir is None:
        base_dir = os.path.dirname(os.path.abspath(__file__))
    return os.path.join(base_dir, DB_NAME)


def init_db(db_path=None):
    path = db_path or get_db_path()
    conn = sqlite3.connect(path)
    try:
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS bmi_records (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                user_name TEXT NOT NULL,
                weight_kg REAL NOT NULL,
                height_m REAL NOT NULL,
                bmi REAL NOT NULL,
                category TEXT NOT NULL,
                recorded_at TEXT NOT NULL
            )
            """
        )
        conn.commit()
    finally:
        conn.close()
    return path


def add_record(user_name, weight_kg, height_m, bmi, category, db_path=None):
    if not user_name or not user_name.strip():
        raise ValueError("User name is required.")
    path = db_path or get_db_path()
    init_db(path)
    conn = sqlite3.connect(path)
    try:
        conn.execute(
            """
            INSERT INTO bmi_records (user_name, weight_kg, height_m, bmi, category, recorded_at)
            VALUES (?, ?, ?, ?, ?, ?)
            """,
            (
                user_name.strip(),
                float(weight_kg),
                float(height_m),
                float(bmi),
                category,
                datetime.datetime.now().isoformat(timespec="seconds"),
            ),
        )
        conn.commit()
    finally:
        conn.close()


def get_users(db_path=None):
    path = db_path or get_db_path()
    init_db(path)
    conn = sqlite3.connect(path)
    try:
        rows = conn.execute(
            "SELECT DISTINCT user_name FROM bmi_records ORDER BY user_name COLLATE NOCASE"
        ).fetchall()
        return [row[0] for row in rows]
    finally:
        conn.close()


def get_records(user_name, db_path=None):
    path = db_path or get_db_path()
    init_db(path)
    conn = sqlite3.connect(path)
    try:
        rows = conn.execute(
            """
            SELECT recorded_at, weight_kg, height_m, bmi, category
            FROM bmi_records
            WHERE user_name = ?
            ORDER BY recorded_at ASC
            """,
            (user_name.strip(),),
        ).fetchall()
        return [
            {
                "recorded_at": row[0],
                "weight_kg": row[1],
                "height_m": row[2],
                "bmi": row[3],
                "category": row[4],
            }
            for row in rows
        ]
    finally:
        conn.close()
