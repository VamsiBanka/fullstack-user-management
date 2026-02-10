from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker

import os
from dotenv import load_dotenv

load_dotenv()

# ================= DATABASE URL =================
DATABASE_URL = (
    f"postgresql://{os.getenv('DB_USER')}:{os.getenv('DB_PASSWORD')}"
    f"@{os.getenv('DB_HOST')}:{os.getenv('DB_PORT')}/{os.getenv('DB_NAME')}"
)

# ================= ENGINE =================
engine = create_engine(DATABASE_URL)

# ================= SESSION =================
SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine
)

# ================= BASE =================
Base = declarative_base()

# ================= GET DB (VERY IMPORTANT) =================
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
