"""Keeps the API awake through a race on Render's free plan.

A free Render web service sleeps after 15 minutes without an inbound request, and a sleeping service runs no
background work, so the live OpenF1 sync would pause mid-race whenever nobody had the site open. From two hours
before a quiz locks until the race is scored (or five hours after the lock), this calls the service's own public
address every few minutes, which Render counts as a visit. Between races it does nothing, so the service still
sleeps and the free hours last.

KEEP_AWAKE_DAILY adds a daily window on top, e.g. "18-24" = 6 pm to midnight (APP_TIMEZONE), when players
are most likely to open the site. Empty (the default) = races only.

Render sets RENDER_EXTERNAL_URL on every web service; without it (locally, in tests) this never starts.
"""

import asyncio
import logging
from datetime import datetime, timedelta
from zoneinfo import ZoneInfo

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


def daily_window(spec: str) -> tuple[int, int] | None:
    """ "18-24" -> (18, 24). Empty or unreadable -> None (no daily window)."""
    try:
        start, end = (int(x) for x in spec.replace(" ", "").split("-"))
    except ValueError:
        if spec.strip():
            log.warning("KEEP_AWAKE_DAILY=%r isn't like 18-24; staying awake during races only", spec)
        return None
    if not (0 <= start <= 23 and 1 <= end <= 24) or start == end:
        log.warning("KEEP_AWAKE_DAILY=%r: hours run 0-24 and can't be the same; staying awake during races only", spec)
        return None
    return start, end


def in_daily_window(window: tuple[int, int] | None, now: datetime, tz: ZoneInfo) -> bool:
    if window is None:
        return False
    start, end = window
    hour = now.astimezone(tz).hour
    return start <= hour < end if start < end else hour >= start or hour < end  # e.g. 22-2 runs past midnight


async def run_keep_awake() -> None:
    base = get_settings().render_external_url.rstrip("/")
    if not base:
        return  # not on Render
    url = f"{base}/health"
    settings = get_settings()
    window, tz = daily_window(settings.keep_awake_daily), ZoneInfo(settings.app_timezone)
    daily = f" and daily {window[0]}:00-{window[1]}:00 {tz.key}" if window else ""
    log.info("Keep-awake on: %s every %ss during a race%s", url, PING_EVERY_SECONDS, daily)
    async with httpx.AsyncClient(timeout=30) as http:
        while True:
            try:
                now = utcnow()
                on = in_daily_window(window, now, tz)
                if not on:
                    async with SessionLocal() as s:
                        on = await race_on(s, now)
                if on:
                    r = await http.get(url)
                    log.info("Keep-awake ping: HTTP %s", r.status_code)
            except Exception:
                log.warning("Keep-awake ping failed; trying again next round", exc_info=True)
            await asyncio.sleep(PING_EVERY_SECONDS)
