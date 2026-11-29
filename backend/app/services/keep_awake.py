"""Keeps the API awake through a race on Render's free plan.

A free Render web service sleeps after 15 minutes without an inbound request, and a sleeping service runs no
background work, so the live OpenF1 sync would pause mid-race whenever nobody had the site open. From two hours
before a quiz locks until the race is scored (or five hours after the lock), this calls the service's own public
address every few minutes, which Render counts as a visit. Between races it does nothing, so the service still
sleeps and the free hours last.

Render sets RENDER_EXTERNAL_URL on every web service; without it (locally, in tests) this never starts.
"""

import asyncio
import logging
from datetime import datetime, timedelta

import httpx
from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.config import get_settings
from app.core.db import SessionLocal
from app.core.security import utcnow
from app.models import Race

log = logging.getLogger(__name__)

BEFORE_LOCK = timedelta(hours=2)  # players come in before the lock; stay up from here on
AFTER_LOCK = timedelta(hours=5)  # the race (about 2 h) plus the wait for the official classification
PING_EVERY_SECONDS = 5 * 60  # well inside Render's 15 idle minutes, even if one ping fails


async def race_on(s: AsyncSession, now: datetime) -> bool:
    """True while an unscored race locks within the next two hours or locked within the last five."""
    n = await s.scalar(
        select(func.count()).select_from(Race).where(
            Race.status.in_(("open", "closed")),
            Race.quiz_closes_at <= now + BEFORE_LOCK,
            Race.quiz_closes_at >= now - AFTER_LOCK,
        )
    )
    return bool(n)


async def run_keep_awake() -> None:
    base = get_settings().render_external_url.rstrip("/")
    if not base:
        return  # not on Render
    url = f"{base}/health"
    log.info("Keep-awake on: %s every %ss during a race", url, PING_EVERY_SECONDS)
    async with httpx.AsyncClient(timeout=30) as http:
        while True:
            try:
                async with SessionLocal() as s:
                    on = await race_on(s, utcnow())
                if on:
                    r = await http.get(url)
                    log.info("Keep-awake ping: HTTP %s", r.status_code)
            except Exception:
                log.warning("Keep-awake ping failed; trying again next round", exc_info=True)
            await asyncio.sleep(PING_EVERY_SECONDS)
