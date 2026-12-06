"""The API keeps itself awake only while a race is on: two hours before the lock until scored or five hours after."""

from datetime import datetime, timedelta
from zoneinfo import ZoneInfo

from sqlalchemy import update

from app.core.db import SessionLocal
from app.core.security import utcnow
from app.models import Race
from app.services.keep_awake import daily_window, in_daily_window, race_on
from tests.conftest import set_window


async def _on(at=None) -> bool:
    async with SessionLocal() as s:
        return await race_on(s, at or utcnow())


async def test_no_races_means_sleep():
    assert not await _on()


async def test_awake_from_two_hours_before_the_lock(make_race):
    race = await make_race()  # locks in an hour
    assert await _on()
    await set_window(race["id"], timedelta(days=-1), timedelta(hours=3))  # locks in 3 hours: too early
    assert not await _on()


async def test_awake_through_the_race_then_asleep(make_race):
    race = await make_race()
    await set_window(race["id"], timedelta(days=-1), timedelta(hours=-4))  # locked 4 hours ago: still racing
    assert await _on()
    await set_window(race["id"], timedelta(days=-2), timedelta(hours=-6))  # locked 6 hours ago: done
    assert not await _on()


async def test_asleep_once_the_race_is_scored(make_race):
    race = await make_race()
    async with SessionLocal() as s:
        await s.execute(update(Race).where(Race.id == race["id"]).values(status="scored"))
        await s.commit()
    assert not await _on()


async def test_drafts_never_keep_it_awake(make_race):
    await make_race(open=False)
    assert not await _on()


IST = ZoneInfo("Asia/Kolkata")


def ist(hour: int, minute: int = 0) -> datetime:
    return datetime(2026, 12, 7, hour, minute, tzinfo=IST)


def test_daily_window_off_by_default():
    assert daily_window("") is None and not in_daily_window(None, ist(20), IST)
    assert daily_window("evenings") is None and daily_window("5-5") is None and daily_window("18-25") is None


def test_daily_window_evenings():
    w = daily_window("18-24")
    assert [in_daily_window(w, ist(h, m), IST) for h, m in [(17, 59), (18, 0), (23, 59), (0, 0)]] == [False, True, True, False]
    assert in_daily_window(w, ist(20).astimezone(ZoneInfo("UTC")), IST)  # times arrive in UTC


def test_daily_window_across_midnight():
    w = daily_window(" 22 - 2 ")
    assert [in_daily_window(w, ist(h), IST) for h in (21, 22, 1, 2)] == [False, True, True, False]
