import { useId, type CSSProperties } from 'react';
import { season } from '../lib/season';

// Papel picado: a string of cut-paper flags across the top of the page for Día de Muertos.
const FLAGS = ['#D61F7A', '#F5A524', '#8B4FD8', '#1FB6A6', '#F0489C', '#F5A524'];

function Flag({ x, color, i }: { x: number; color: string; i: number }) {
  return (
    <g transform={`translate(${x} 2)`}>
      <g className="sway" style={{ animationDelay: `${-(i % 7) * 0.45}s` }}>
      <path d="M0 0h34v22l-4 4-4-4-4 4-4-4-4 4-4-4-4 4-4-4-2 2z" fill={color} />
      {/* the cut-outs: a little skull and petals */}
      <circle cx="17" cy="9" r="4.2" fill="#0B0D10" />
      <circle cx="15.4" cy="8.6" r="1" fill={color} />
      <circle cx="18.6" cy="8.6" r="1" fill={color} />
      <path d="M15.5 13.2h3v2.2h-3z" fill="#0B0D10" />
      <circle cx="6" cy="6" r="1.6" fill="#0B0D10" /><circle cx="28" cy="6" r="1.6" fill="#0B0D10" />
      <circle cx="6" cy="16" r="1.2" fill="#0B0D10" /><circle cx="28" cy="16" r="1.2" fill="#0B0D10" />
      </g>
    </g>
  );
}

export function PapelPicado() {
  if (season !== 'muertos') return null;
  return (
    <div aria-hidden className="pointer-events-none h-7 overflow-hidden border-b border-line/60">
      {/* two identical strings side by side, sliding left by one string's width: an endless loop */}
      <div className="picado flex w-max">
        {[0, 1].map((k) => (
          <svg key={k} className="h-7 w-[1680px] shrink-0" viewBox="0 0 1680 28">
            <path d="M0 2.5H1680" stroke="#F5A524" strokeOpacity=".5" />
            {Array.from({ length: 42 }, (_, i) => <Flag key={i} i={i} x={i * 40 + 3} color={FLAGS[i % FLAGS.length]} />)}
          </svg>
        ))}
      </div>
    </div>
  );
}

/** A line under a race's title for the race the festival falls on. */
export function SeasonNote({ country }: { country: string }) {
  if (season === 'diwali' && country === 'Brazil') return (
    <p className="mt-3 inline-flex items-center gap-2 rounded-full border border-marigold/40 bg-marigold/10 px-3 py-1 text-sm font-semibold text-marigold">
      <span aria-hidden>🪔</span>Happy Diwali · Race night<span aria-hidden>🎆</span>
    </p>
  );
  if (season === 'vegas' && country === 'United States') return (
    <p className="mt-3 inline-flex items-center gap-2 rounded-full border border-[#FF2E88]/50 bg-[#FF2E88]/10 px-3 py-1 text-sm font-semibold text-[#FFB3D6]">
      <span aria-hidden className="text-[#00E5FF]">♠</span>Las Vegas · Race night<span aria-hidden>♦</span>
    </p>
  );
  if (season === 'qatar' && country === 'Qatar') return (
    <p className="mt-3 inline-flex items-center gap-2 rounded-full border border-[#E9C58A]/40 bg-[#A81E48]/15 px-3 py-1 text-sm font-semibold text-[#F1D9AE]">
      <span aria-hidden className="text-[#E9C58A]">☾</span>Lusail · Race night under the lights<span aria-hidden className="text-[#E9C58A]">✦</span>
    </p>
  );
  if (season === 'abudhabi' && /emirates|uae|abu dhabi/i.test(country)) return (
    <p className="mt-3 inline-flex items-center gap-2 rounded-full border border-[#FFAA5A]/45 bg-[#7C5CFF]/15 px-3 py-1 text-sm font-semibold text-[#FFD9A8]">
      <span aria-hidden className="text-[#FFAA5A]">◆</span>Yas Marina · Sunset to floodlights · Season finale<span aria-hidden className="text-[#9DB4FF]">◆</span>
    </p>
  );
  if (season !== 'muertos' || country !== 'Mexico') return null;
  return (
    <p className="mt-3 inline-flex items-center gap-2 rounded-full border border-marigold/40 bg-marigold/10 px-3 py-1 text-sm font-semibold text-marigold">
      <span aria-hidden>🎃</span>Halloween × Día de los Muertos<span aria-hidden>💀</span>
    </p>
  );
}

// ---------- Halloween night: bats, cobwebs and fog, behind the page's cards ----------

function Bat({ className, style }: { className: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 64 28" className={className} style={style} fill="currentColor">
      <path d="M32 9c1.6-3 2.4-5 2.6-7.5L36 4.2l1.4-2.6c.6 2.6 1.2 4.4 2.6 6.4 4.6-4.6 11.6-6.8 22-4.4-4 2.4-6.2 5.4-6.6 9.6-3.6-1.8-7-1.4-9.6 1.4-2.2-1.6-4.2-1.6-5.8.6L32 27l-8-12.8c-1.6-2.2-3.6-2.2-5.8-.6-2.6-2.8-6-3.2-9.6-1.4-.4-4.2-2.6-7.2-6.6-9.6 10.4-2.4 17.4-.2 22 4.4 1.4-2 2-3.8 2.6-6.4L28 4.2l1.4-2.7C29.6 4 30.4 6 32 9z" />
    </svg>
  );
}

function Cobweb({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 160 160" className={className} fill="none" stroke="currentColor" strokeWidth="1">
      {[0, 22, 45, 68, 90].map((a) => (
        <line key={a} x1="0" y1="0" x2={160 * Math.cos((a * Math.PI) / 180)} y2={160 * Math.sin((a * Math.PI) / 180)} />
      ))}
      {[30, 58, 88, 120, 152].map((r) => (
        <path key={r} d={[0, 22, 45, 68, 90].map((a, i) => {
          const sag = i === 0 ? 1 : 0.86;
          const x = r * Math.cos((a * Math.PI) / 180), y = r * Math.sin((a * Math.PI) / 180);
          return `${i ? 'Q' + (r * sag * Math.cos(((a - 11) * Math.PI) / 180)).toFixed(1) + ' ' + (r * sag * Math.sin(((a - 11) * Math.PI) / 180)).toFixed(1) + ' ' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`;
        }).join(' ')} />
      ))}
      <line x1="58" y1="58" x2="58" y2="96" strokeDasharray="2 2" />
      <circle cx="58" cy="100" r="4" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function SpookyNight() {
  if (season !== 'muertos') return null;
  return (
    <div aria-hidden className="spooky pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <Cobweb className="absolute left-0 top-0 h-40 w-40 text-ink/[.13] sm:h-56 sm:w-56" />
      <Cobweb className="absolute right-0 top-0 h-40 w-40 -scale-x-100 text-ink/[.13] sm:h-56 sm:w-56" />
      <Bat className="bat absolute w-10 text-violet/70" style={{ top: '18%', animationDuration: '19s' }} />
      <Bat className="bat absolute w-6 text-ink/30" style={{ top: '34%', animationDuration: '27s', animationDelay: '-9s' }} />
      <Bat className="bat absolute w-8 text-marigold/40" style={{ top: '62%', animationDuration: '23s', animationDelay: '-15s' }} />
      <Bat className="bat absolute w-5 text-ink/25" style={{ top: '12%', animationDuration: '31s', animationDelay: '-4s' }} />
      <div className="fog absolute inset-x-[-20%] bottom-0 h-56" />
    </div>
  );
}

// ---------- Diwali: a string of warm lights, one fine-line mandala, a few soft bursts and a row of small diyas ----------

// One 1680 x 28 tile of warm lights on a thin cord, repeated side by side and drifting. The bulbs sit in three
// separate layers that fade in turn: fading a whole layer is cheap on a phone, fading each bulb is not.
const STRING = { viewBox: '0 0 1680 28', className: 'absolute inset-0 h-full w-full' };
const SPAN = 140; // one drooping length of cord
const BULB_LAYERS: { x: number; y: number }[][] = [[], [], []];
for (let s = 0; s < 1680 / SPAN; s++) {
  for (let i = 0; i < 7; i++) {
    const t = (i + 0.5) / 7;
    BULB_LAYERS[(s * 7 + i) % 3].push({ x: s * SPAN + SPAN * t, y: 3 + 60 * t * (1 - t) });
  }
}

function LightsTile() {
  return (
    <div className="relative h-7 w-[1680px] shrink-0">
      <svg {...STRING}>
        {Array.from({ length: 1680 / SPAN }, (_, s) => <path key={s} d={`M${s * SPAN} 3Q${s * SPAN + SPAN / 2} 33 ${(s + 1) * SPAN} 3`} fill="none" stroke="#FFD166" strokeOpacity=".3" />)}
      </svg>
      {BULB_LAYERS.map((layer, k) => (
        <svg key={k} {...STRING} className={`${STRING.className} twinkle`} style={{ animationDelay: `${-k * 0.9}s` }}>
          {layer.map((l, i) => (
            <g key={i}>
              <circle cx={l.x} cy={l.y} r="4.5" fill="#FFC53D" fillOpacity=".22" />
              <circle cx={l.x} cy={l.y} r="1.8" fill="#FFE9A8" />
            </g>
          ))}
        </svg>
      ))}
    </div>
  );
}

function StringLights() {
  return (
    <div aria-hidden className="pointer-events-none h-7 overflow-hidden">
      <div className="picado flex w-max"><LightsTile /><LightsTile /></div>
    </div>
  );
}

function Burst({ colors }: { colors: [string, string] }) {
  const glow = `glow${useId()}`;
  return (
    <svg viewBox="-70 -70 140 140" className="block w-full overflow-visible">
      <defs><radialGradient id={glow}><stop offset="0" stopColor={colors[1]} stopOpacity=".3" /><stop offset="1" stopColor={colors[0]} stopOpacity="0" /></radialGradient></defs>
      <circle r="60" fill={`url(#${glow})`} />
      {Array.from({ length: 22 }, (_, i) => {
        const reach = 44 + ((i * 7) % 5) * 4;
        return (
          <g key={i} transform={`rotate(${(i * 360) / 22})`}>
            <circle cy={-reach * 0.65} r="1.1" fill={colors[1]} fillOpacity=".6" />
            <circle cy={-reach} r="1.9" fill={colors[0]} />
          </g>
        );
      })}
    </svg>
  );
}

// one soft burst at a time, in warm colours
const SKY: { at: string; colors: [string, string] }[] = [
  { at: 'left-[5%] top-[22%] w-24 sm:w-36', colors: ['#FACC15', '#FFF1B8'] },
  { at: 'right-[6%] top-[38%] w-24 sm:w-40', colors: ['#FFB347', '#FFE9A8'] },
  { at: 'left-[34%] top-[60%] w-20 sm:w-32', colors: ['#FF8FB3', '#FFE9A8'] },
];

function Diya({ i }: { i: number }) {
  const delay = { animationDelay: `${-i * 0.37}s` };
  return (
    <svg viewBox="0 0 32 32" className="h-7 w-7 overflow-visible sm:h-8 sm:w-8">
      <circle className="flame-glow" cx="16" cy="12" r="11" fill="#FFB347" fillOpacity=".24" style={delay} />
      <g className="flame" style={delay}>
        <path d="M16 3c4 5 5 8 3 11-1.6 1.6-4.4 1.6-6 0-2-3-1-6 3-11z" fill="#FFC53D" />
        <path d="M16 8c1.8 2.6 2.2 4.3 1.2 6h-2.4c-1-1.7-.6-3.4 1.2-6z" fill="#FFF7D6" />
      </g>
      <path d="M5 19h22c-.8 6-5.3 9.5-11 9.5S5.8 25 5 19z" fill="#C2410C" />
      <path d="M5 19h22" stroke="#FFD166" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

/** One large mandala drawn in fine gold line, turning very slowly behind the page. */
function Mandala() {
  const turns = (n: number) => Array.from({ length: n }, (_, i) => (i * 360) / n);
  return (
    <svg viewBox="-104 -104 208 208" className="mandala absolute -right-40 top-28 h-[340px] w-[340px] opacity-30 sm:-right-32 sm:top-24 sm:h-[620px] sm:w-[620px] sm:opacity-[.16]" fill="none" stroke="#E8B65A" strokeWidth=".45">
      <circle r="102" /><circle r="98" /><circle r="56" /><circle r="36" /><circle r="14" />
      {turns(24).map((a) => <path key={a} transform={`rotate(${a})`} d="M0-98C10-84 10-70 0-58-10-70-10-84 0-98z" />)}
      {turns(24).map((a) => <circle key={a} transform={`rotate(${a + 7.5})`} cy="-92" r="1.3" fill="#E8B65A" stroke="none" />)}
      {turns(16).map((a) => <path key={a} transform={`rotate(${a})`} d="M0-55C8-48 8-42 0-37-8-42-8-48 0-55z" />)}
      {turns(32).map((a) => <circle key={a} transform={`rotate(${a})`} cy="-30" r=".9" fill="#E8B65A" stroke="none" />)}
      {turns(8).map((a) => <path key={a} transform={`rotate(${a})`} d="M0-25C6-21 6-17 0-14-6-17-6-21 0-25z" />)}
    </svg>
  );
}

function DiwaliNight({ front }: { front: boolean }) {
  return (
    <>
      <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden"><Mandala /></div>
      {/* inside the app the cards fill a phone's screen, so the bursts go over them (taps pass straight through) */}
      <div aria-hidden className={`pointer-events-none fixed inset-0 overflow-hidden ${front ? 'z-[2]' : 'z-0'}`}>
        {SKY.map((f, i) => (
          <div key={f.at} className={`absolute ${f.at}`}>
            <div className="burst-wrap" style={{ animationDelay: `${-i * 4}s` }}><Burst colors={f.colors} /></div>
          </div>
        ))}
      </div>
      {/* on a phone the diyas stand on top of the tab bar, which would otherwise hide them */}
      <div aria-hidden className={`pointer-events-none fixed inset-x-0 flex justify-center gap-8 pb-1.5 sm:gap-14 ${front ? 'bottom-[calc(64px+env(safe-area-inset-bottom))] z-30 bg-bg md:bottom-0 md:z-0 md:bg-transparent [html[data-keyboard=open]_&]:hidden' : 'bottom-0 z-0 hidden md:flex'}`}>
        {Array.from({ length: 7 }, (_, i) => <span key={i} className={i > 4 ? 'hidden md:block' : ''}><Diya i={i} /></span>)}
      </div>
    </>
  );
}

// ---------- Las Vegas: a sunset with palms over a row of chasing marquee bulbs, and one neon diamond ----------

function Palm({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 60 48" className={className} fill="#12061C" preserveAspectRatio="xMidYMax meet">
      <path d="M29.6 48c1.2-9 2.8-19 1.2-30h1.6c1.8 11 .6 21-.6 30z" />
      <path d="M31 17C24 10 14 10 5 16c9-3 17-2 26 2z" /><path d="M31 17c7-8 18-8 27-2-9-3-18-2-27 3z" />
      <path d="M31 17C27 8 20 3 11 3c8 3 14 7 20 15z" /><path d="M31 17c5-10 12-14 21-13-8 2-14 6-21 14z" />
      <path d="M31 17c-1-8 0-13 3-17-1 6-1 11-3 18z" />
    </svg>
  );
}

/** A low sun cut by horizontal bands, sitting on the horizon. */
function Sun() {
  const id = useId();
  return (
    <svg viewBox="0 0 80 40" className="absolute bottom-0 left-1/2 h-[92%] -translate-x-1/2">
      <defs>
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFE76A" /><stop offset=".55" stopColor="#FF8A4C" /><stop offset="1" stopColor="#FF2E88" /></linearGradient>
        <mask id={`${id}m`}><rect width="80" height="40" fill="#fff" /><rect y="25" width="80" height="1.4" /><rect y="30" width="80" height="2" /><rect y="35" width="80" height="2.8" /></mask>
      </defs>
      <circle cx="40" cy="40" r="30" fill={`url(#${id}g)`} mask={`url(#${id}m)`} />
    </svg>
  );
}

// One 1680 x 8 tile of marquee bulbs in three layers that light in turn, so the light runs along the row.
const BULB = { viewBox: '0 0 1680 8', className: 'absolute inset-0 h-full w-full' };
const BULBS: number[][] = [[], [], []];
for (let i = 0; i < 140; i++) BULBS[i % 3].push(6 + i * 12);

function BulbTile() {
  return (
    <div className="relative h-2 w-[1680px] shrink-0">
      <svg {...BULB}><path d="M0 4H1680" stroke="#FF2E88" strokeOpacity=".45" /></svg>
      {BULBS.map((xs, k) => (
        <svg key={k} {...BULB} className={`${BULB.className} chase`} style={{ animationDelay: `${-((3 - k) % 3) * 0.6}s` }}>
          {xs.map((x) => <g key={x}><circle cx={x} cy="4" r="3.6" fill="#FFB347" fillOpacity=".28" /><circle cx={x} cy="4" r="1.6" fill="#FFF1C9" /></g>)}
        </svg>
      ))}
    </div>
  );
}

function SunsetStrip({ slim }: { slim?: boolean }) {
  return (
    <div aria-hidden className="pointer-events-none overflow-hidden">
      {!slim && (
        <div className="sunset relative h-9 overflow-hidden sm:h-10">
          <Sun />
          <Palm className="absolute bottom-0 left-[2%] h-full w-12 sm:left-[4%] sm:w-14" />
          <Palm className="absolute bottom-0 left-[11%] h-[72%] w-9 -scale-x-100 sm:left-[8%]" />
          <Palm className="absolute bottom-0 right-[3%] h-[92%] w-12 -scale-x-100 sm:right-[5%] sm:w-14" />
        </div>
      )}
      <div className="flex w-max"><BulbTile /><BulbTile /></div>
    </div>
  );
}

// Light trails: long-exposure streaks of cars on the Strip at night, low along the bottom of the page. Each one is a
// faint line that brightens to the right, with a pulse of light running along it.
const TRAILS: { d: string; color: string; width: number; speed: number; delay: number }[] = [
  { d: 'M-40 150C380 142 760 84 1480 46', color: '#FF2E88', width: 2, speed: 7, delay: 0 },
  { d: 'M-40 158C440 152 880 108 1480 82', color: '#00E5FF', width: 1.4, speed: 9, delay: -3 },
  { d: 'M-40 142C320 130 660 58 1480 14', color: '#FF7AC0', width: 1, speed: 11, delay: -6 },
  { d: 'M-40 160C520 158 980 132 1480 116', color: '#FF2E88', width: 1, speed: 8, delay: -2 },
];

function VegasNight() {
  const id = useId();
  return (
    <div aria-hidden className="pointer-events-none fixed inset-x-0 z-0 overflow-hidden" style={{ bottom: 'var(--tabbar)' }}>
      <svg viewBox="0 0 1440 160" preserveAspectRatio="none" className="trails block h-[72px] w-full opacity-60 sm:h-[170px] sm:opacity-100" fill="none" strokeLinecap="round">
        <defs>
          {TRAILS.map((t, i) => (
            <linearGradient key={i} id={`${id}${i}`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1440" y2="0">
              <stop offset="0" stopColor={t.color} stopOpacity="0" /><stop offset=".45" stopColor={t.color} stopOpacity=".35" /><stop offset="1" stopColor={t.color} stopOpacity=".8" />
            </linearGradient>
          ))}
        </defs>
        {TRAILS.map((t, i) => <path key={i} d={t.d} stroke={`url(#${id}${i})`} strokeWidth={t.width} vectorEffect="non-scaling-stroke" />)}
        {TRAILS.map((t, i) => (
          <path key={`p${i}`} d={t.d} pathLength={1000} stroke={t.color} strokeWidth={t.width + 1} vectorEffect="non-scaling-stroke"
            className="trail-pulse" strokeDasharray="90 1000" style={{ animationDuration: `${t.speed}s`, animationDelay: `${t.delay}s` }} />
        ))}
      </svg>
    </div>
  );
}

/** On a finished Las Vegas pass: a stamp, like a ticket punched at the door. */
export function VegasStamp({ race, locked }: { race: string; locked: boolean }) {
  if (season !== 'vegas' || !/las vegas/i.test(race)) return null;
  return (
    <p className="vegas-stamp mt-5 inline-flex items-center gap-2 rounded-md border-2 border-[#FF2E88] px-3 py-1.5 font-display text-lg font-black uppercase tracking-[0.14em] text-[#FFE3F1]">
      <span aria-hidden className="text-[#00E5FF]">♠</span>{locked ? 'Locked in' : 'All in'} · Las Vegas<span aria-hidden className="text-[#FF2E88]">♦</span>
    </p>
  );
}

// ---------- Qatar: a desert night under the Lusail floodlights ----------

// The band under the navbar: a maroon field meeting sand-white along a serrated edge, after the flag's nine points.
function SerratedBand() {
  const teeth = Array.from({ length: 70 }, (_, i) => `L${i * 24 + 12} 3L${i * 24 + 24} 9`).join('');
  return (
    <div aria-hidden className="pointer-events-none h-3 overflow-hidden border-b border-[#E9C58A]/40">
      <svg className="block h-3 w-full" viewBox="0 0 1680 12" preserveAspectRatio="xMinYMid slice">
        <rect width="1680" height="12" fill="#F3EBDD" />
        <path d={`M0 12L0 9${teeth}L1680 12Z`} fill="#8A1538" />
      </svg>
    </div>
  );
}

// Stars in the top of the sky, where they twinkle, as [left %, top %, radius px, delay s].
const STARS = [[6, 14, 1.2, 0], [14, 30, 0.9, -1.1], [23, 9, 1.4, -2.3], [34, 22, 0.8, -0.6], [47, 12, 1.1, -1.8], [58, 28, 0.9, -2.9],
  [66, 8, 1.3, -0.3], [79, 24, 1, -1.5], [88, 34, 0.8, -2.1], [95, 16, 1.2, -0.9], [41, 36, 0.7, -2.6], [72, 40, 0.8, -1.3]] as const;

// Three dune ridges, back to front; the two behind carry a thin line of moonlight along their crests.
const DUNES = [
  { crest: 'M0 92C170 66 300 64 470 88S760 58 960 64S1270 102 1440 80', fill: '#3B1424', light: 0.35 },
  { crest: 'M0 122C220 100 380 104 560 122S900 94 1120 104S1360 128 1440 118', fill: '#2A0E1A', light: 0.22 },
  { crest: 'M0 142C260 130 520 152 760 143S1220 146 1440 138', fill: '#170910', light: 0 },
];

function DesertNight() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {STARS.map(([x, y, r, delay], i) => (
        <span key={i} className="star absolute rounded-full bg-[#FFF6E6]"
          style={{ left: `${x}%`, top: `${y}%`, width: r * 2, height: r * 2, animationDelay: `${delay}s` }} />
      ))}
      {/* a crescent moon high on the right */}
      <svg viewBox="0 0 40 40" className="moon absolute right-[5%] top-[13%] h-9 w-9 opacity-70 sm:right-[7%] sm:h-12 sm:w-12 sm:opacity-100">
        <path d="M27 5a16 16 0 1 0 8 25A13 13 0 1 1 27 5z" fill="#F6E7C8" />
      </svg>
      <svg viewBox="0 0 1440 160" preserveAspectRatio="none" className="absolute inset-x-0 block h-[56px] w-full opacity-80 sm:h-[150px] sm:opacity-100"
        style={{ bottom: 'var(--tabbar)' }}>
        {DUNES.map((d, i) => (
          <g key={i}>
            <path d={`${d.crest}L1440 160L0 160Z`} fill={d.fill} />
            {d.light > 0 && <path d={d.crest} fill="none" stroke="#E9C58A" strokeOpacity={d.light} strokeWidth="1.2" vectorEffect="non-scaling-stroke" />}
          </g>
        ))}
      </svg>
    </div>
  );
}

// ---------- Abu Dhabi: twilight at Yas Marina, the season finale ----------

// The band under the navbar: the hotel's lit gridshell, a lattice of diamonds that glows from dusk violet to sunset gold.
function LatticeBand() {
  const id = useId();
  return (
    <div aria-hidden className="pointer-events-none h-3 overflow-hidden border-b border-[#FFAA5A]/35 sm:h-4">
      <div className="lattice flex w-max">
        {[0, 1].map((k) => (
          <svg key={k} className="block h-3 w-[1680px] shrink-0 sm:h-4" viewBox="0 0 1680 16" preserveAspectRatio="none">
            <defs>
              <linearGradient id={`${id}g${k}`} x1="0" x2="1680" y1="0" y2="0" gradientUnits="userSpaceOnUse">
                <stop offset="0" stopColor="#7C5CFF" /><stop offset=".25" stopColor="#3D7BFF" /><stop offset=".5" stopColor="#FFAA5A" />
                <stop offset=".75" stopColor="#3D7BFF" /><stop offset="1" stopColor="#7C5CFF" />
              </linearGradient>
              <pattern id={`${id}p${k}`} width="16" height="16" patternUnits="userSpaceOnUse">
                <path d="M0 8L8 0L16 8L8 16Z" fill="none" stroke="#0B1424" strokeWidth="1.6" />
              </pattern>
            </defs>
            <rect width="1680" height="16" fill={`url(#${id}g${k})`} />
            <rect width="1680" height="16" fill={`url(#${id}p${k})`} />
          </svg>
        ))}
      </div>
    </div>
  );
}

// Fireworks for the finale, in the open sky to the right of the page's text, one at a time: [left %, top %, size px, colour, delay s].
const FIREWORKS = [[76, 8, 110, '#FFC27A', 0], [90, 26, 130, '#9DB4FF', -4], [58, 12, 90, '#FF7A59', -8]] as const;

function Firework({ size, color }: { size: number; color: string }) {
  return (
    <svg viewBox="-50 -50 100 100" width={size} height={size}>
      {Array.from({ length: 16 }, (_, i) => {
        const a = (i * Math.PI) / 8, x = Math.cos(a), y = Math.sin(a);
        return <g key={i}><line x1={x * 12} y1={y * 12} x2={x * 38} y2={y * 38} stroke={color} strokeWidth="1.6" strokeLinecap="round" /><circle cx={x * 44} cy={y * 44} r="2" fill={color} /></g>;
      })}
    </svg>
  );
}

// The far shore of Yas Island at dusk, the hotel under its glowing canopy, and the marina water with its reflections.
const SHORE = [[0, 118, 60, 10], [70, 112, 40, 16], [120, 116, 90, 12], [230, 108, 34, 20], [280, 114, 70, 14], [370, 110, 50, 18],
  [440, 117, 110, 11], [570, 111, 44, 17], [630, 115, 80, 13], [1340, 112, 46, 16], [1395, 116, 45, 12]] as const;
const GLINTS = [[930, 136, 60, '#9DB4FF'], [1010, 142, 90, '#7C5CFF'], [1100, 137, 70, '#FFAA5A'], [1180, 146, 80, '#9DB4FF'], [1250, 140, 50, '#7C5CFF'],
  [180, 140, 40, '#FFC27A'], [420, 148, 60, '#FFC27A'], [640, 139, 36, '#FFC27A']] as const;

function YasTwilight() {
  const id = useId();
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {FIREWORKS.map(([x, y, size, color, delay], i) => (
        <div key={i} className="absolute" style={{ left: `${x}%`, top: `${y}%` }}>
          <div className="firework" style={{ animationDelay: `${delay}s` }}><Firework size={size} color={color} /></div>
        </div>
      ))}
      <svg viewBox="0 0 1440 160" preserveAspectRatio="none" className="absolute inset-x-0 block h-[64px] w-full opacity-80 sm:h-[160px] sm:opacity-100"
        style={{ bottom: 'var(--tabbar)' }}>
        <defs>
          <linearGradient id={`${id}c`} x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor="#7C5CFF" /><stop offset=".5" stopColor="#3D7BFF" /><stop offset="1" stopColor="#FFAA5A" /></linearGradient>
          <pattern id={`${id}p`} width="14" height="10" patternUnits="userSpaceOnUse"><path d="M0 5L7 0L14 5L7 10Z" fill="none" stroke="#0B1424" strokeWidth="1.2" /></pattern>
          <linearGradient id={`${id}w`} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#13213A" /><stop offset="1" stopColor="#0A1220" /></linearGradient>
        </defs>
        {SHORE.map(([x, y, w, h], i) => <rect key={i} x={x} y={y} width={w} height={h} fill="#0E1A2E" />)}
        {/* the hotel: two low blocks, the canopy arching over them and the gap between */}
        <rect x="900" y="100" width="150" height="28" fill="#0E1A2E" /><rect x="1150" y="100" width="150" height="28" fill="#0E1A2E" />
        <path className="canopy" d="M870 112C930 70 1030 62 1100 72S1260 70 1330 112Z" fill={`url(#${id}c)`} />
        <path d="M870 112C930 70 1030 62 1100 72S1260 70 1330 112Z" fill={`url(#${id}p)`} />
        <rect x="0" y="128" width="1440" height="32" fill={`url(#${id}w)`} />
        <path d="M0 128.5H1440" stroke="#FFAA5A" strokeOpacity=".35" vectorEffect="non-scaling-stroke" />
        {GLINTS.map(([x, y, w, c], i) => (
          <path key={i} className="glint" d={`M${x} ${y}h${w}`} stroke={c} strokeWidth="1.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" style={{ animationDelay: `${-i * 0.7}s` }} />
        ))}
      </svg>
    </div>
  );
}

/** The strip under the navbar for whichever festival is on. `slim` (sign-in page): the bulbs only, clear of the logo. */
export function SeasonBanner({ slim = false }: { slim?: boolean }) {
  if (season === 'abudhabi') return <LatticeBand />;
  if (season === 'qatar') return <SerratedBand />;
  if (season === 'vegas') return <SunsetStrip slim={slim} />;
  return season === 'diwali' ? <StringLights /> : <PapelPicado />;
}

/** The decorations behind the page for whichever festival is on. */
export function SeasonBackdrop({ front = false }: { front?: boolean }) {
  if (season === 'abudhabi') return <YasTwilight />;
  if (season === 'qatar') return <DesertNight />;
  if (season === 'vegas') return <VegasNight />;
  return season === 'diwali' ? <DiwaliNight front={front} /> : <SpookyNight />;
}
