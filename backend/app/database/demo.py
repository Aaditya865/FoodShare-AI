"""Temporary, per-browser SQLite copies for the public walkthrough."""
import secrets
import shutil
from collections import OrderedDict
from pathlib import Path
from tempfile import TemporaryDirectory
from threading import Lock
from time import monotonic

from fastapi import Request, Response
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy.pool import NullPool

directory = TemporaryDirectory(prefix="foodshare-")
template = Path(directory.name) / "sample.db"
sessions = OrderedDict()
lock = Lock()
ttl = 7200


def visitor_db(request: Request, response: Response):
    key = request.cookies.get("foodshare_demo")
    now = monotonic()
    with lock:
        for old, last in list(sessions.items()):
            if last + ttl > now:
                break
            sessions.pop(old)
            (template.parent / old).unlink(missing_ok=True)
        if key not in sessions:
            if len(sessions) >= 256:
                expired, _ = sessions.popitem(last=False)
                (template.parent / expired).unlink(missing_ok=True)
            key = secrets.token_hex(24)
            shutil.copyfile(template, template.parent / key)
        sessions[key] = now
        sessions.move_to_end(key)
    response.set_cookie("foodshare_demo", key, httponly=True, samesite="lax",
                        secure=request.url.scheme == "https", max_age=ttl)
    response.headers["Cache-Control"] = "no-store"
    engine = create_engine("sqlite:///" + (template.parent / key).as_posix(),
                           connect_args={"check_same_thread": False}, poolclass=NullPool)
    with Session(engine, autoflush=False) as db:
        yield db
