from sqlalchemy import create_engine
from sqlalchemy.orm import declarative_base, sessionmaker
from dotenv import load_dotenv
import os
from urllib.parse import quote_plus

# Load environment variables reliably from backend/.env and current dir
base_dir = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
backend_env_path = os.path.join(base_dir, ".env")
load_dotenv(backend_env_path)
load_dotenv()

# Check if direct DATABASE_URL is provided (e.g. from Render/Railway/Heroku)
env_db_url = os.getenv("DATABASE_URL")

PUBLIC_DEMO = os.getenv("PUBLIC_DEMO") == "1"
if PUBLIC_DEMO:
    import secrets
    from app.database.demo import template
    DATABASE_URL = "sqlite:///" + template.as_posix()
    for role in ("ADMIN", "INDIVIDUAL", "BUSINESS", "NGO", "VOLUNTEER"):
        os.environ[f"DEMO_{role}_PASSWORD"] = secrets.token_urlsafe(32)
elif env_db_url:
    if env_db_url.startswith("postgres://"):
        env_db_url = env_db_url.replace("postgres://", "postgresql://", 1)
    DATABASE_URL = env_db_url
else:
    DB_HOST = os.getenv("DB_HOST", "localhost")
    DB_PORT = os.getenv("DB_PORT", "3306")
    DB_NAME = os.getenv("DB_NAME", "foodbridge_ai")
    DB_USER = os.getenv("DB_USER", "root")
    DB_PASSWORD = os.getenv("DB_PASSWORD")
    
    safe_password = quote_plus(str(DB_PASSWORD)) if DB_PASSWORD else ""

    # If running on cloud environment (Render) without DB_HOST configured, use SQLite fallback
    if os.getenv("RENDER") or (not os.getenv("DB_HOST") and not os.getenv("DB_USER")):
        DATABASE_URL = "sqlite:///./foodbridge.db"
    else:
        DATABASE_URL = (
            f"mysql+pymysql://{DB_USER}:{safe_password}"
            f"@{DB_HOST}:{DB_PORT}/{DB_NAME}"
        )

connect_args = {}
if DATABASE_URL.startswith("sqlite"):
    connect_args = {"check_same_thread": False}

try:
    engine = create_engine(
        DATABASE_URL,
        echo=False,
        future=True,
        connect_args=connect_args
    )
    # Quick connectivity check
    with engine.connect() as conn:
        pass
except Exception:
    if PUBLIC_DEMO or env_db_url:
        raise RuntimeError("Configured database unavailable") from None
    print("[INFO] Using SQLite fallback")
    DATABASE_URL = "sqlite:///./foodbridge.db"
    engine = create_engine(
        DATABASE_URL,
        echo=False,
        future=True,
        connect_args={"check_same_thread": False}
    )

SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine,
)

Base = declarative_base()


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
