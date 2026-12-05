import { describe, expect, it } from 'vitest';
import { seasonAt } from './season';

describe('seasonAt', () => {
  it('dresses up for Día de Muertos, 31 Oct to 7 Nov in India', () => {
    expect(seasonAt(new Date('2026-10-30T18:29:00Z'))).toBe(null);       // 30 Oct, 11:59 pm IST
    expect(seasonAt(new Date('2026-10-30T18:30:00Z'))).toBe('muertos');  // 31 Oct, midnight IST
    expect(seasonAt(new Date('2026-11-01T20:00:00Z'))).toBe('muertos');  // Mexico GP lights out
    expect(seasonAt(new Date('2026-11-07T18:29:00Z'))).toBe('muertos');  // 7 Nov, 11:59 pm IST
  });
  it('lights up for Diwali from midnight on 8 Nov until 6 am on the 9th, India time', () => {
    expect(seasonAt(new Date('2026-11-07T18:30:00Z'))).toBe('diwali');   // 8 Nov, midnight IST
    expect(seasonAt(new Date('2026-11-08T17:00:00Z'))).toBe('diwali');   // São Paulo GP lights out
    expect(seasonAt(new Date('2026-11-09T00:29:00Z'))).toBe('diwali');   // 9 Nov, 5:59 am IST
    expect(seasonAt(new Date('2026-11-09T00:30:00Z'))).toBe(null);       // 9 Nov, 6 am IST
  });
  it('goes neon for the Las Vegas GP from 21 Nov until 6 pm on the 22nd, India time', () => {
    expect(seasonAt(new Date('2026-11-20T18:29:00Z'))).toBe(null);       // 20 Nov, 11:59 pm IST
    expect(seasonAt(new Date('2026-11-20T18:30:00Z'))).toBe('vegas');    // 21 Nov, midnight IST
    expect(seasonAt(new Date('2026-11-22T04:00:00Z'))).toBe('vegas');    // Las Vegas GP lights out
    expect(seasonAt(new Date('2026-11-22T12:29:00Z'))).toBe('vegas');    // 22 Nov, 5:59 pm IST
    expect(seasonAt(new Date('2026-11-22T12:30:00Z'))).toBe(null);       // 22 Nov, 6 pm IST
  });
  it('turns to a desert night for the Qatar GP from 29 Nov until 6 am on the 30th, India time', () => {
    expect(seasonAt(new Date('2026-11-28T18:29:00Z'))).toBe(null);       // 28 Nov, 11:59 pm IST
    expect(seasonAt(new Date('2026-11-28T18:30:00Z'))).toBe('qatar');    // 29 Nov, midnight IST
    expect(seasonAt(new Date('2026-11-29T16:00:00Z'))).toBe('qatar');    // Qatar GP lights out
    expect(seasonAt(new Date('2026-11-30T00:29:00Z'))).toBe('qatar');    // 30 Nov, 5:59 am IST
    expect(seasonAt(new Date('2026-11-30T00:30:00Z'))).toBe(null);       // 30 Nov, 6 am IST
  });
  it('turns to a Yas Marina twilight for the Abu Dhabi finale on 6 Dec until 6 am on the 7th, India time', () => {
    expect(seasonAt(new Date('2026-12-05T18:29:00Z'))).toBe(null);       // 5 Dec, 11:59 pm IST
    expect(seasonAt(new Date('2026-12-05T18:30:00Z'))).toBe('abudhabi'); // 6 Dec, midnight IST
    expect(seasonAt(new Date('2026-12-06T13:00:00Z'))).toBe('abudhabi'); // Abu Dhabi GP lights out
    expect(seasonAt(new Date('2026-12-07T00:29:00Z'))).toBe('abudhabi'); // 7 Dec, 5:59 am IST
    expect(seasonAt(new Date('2026-12-07T00:30:00Z'))).toBe(null);       // 7 Dec, 6 am IST
  });
});
