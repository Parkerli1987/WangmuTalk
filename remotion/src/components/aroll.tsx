// 组件库 v2：A-roll 手法（人像角标 L1、推近花字 A3、两侧道具卡 A2、常驻章节角标 L4）
import React from 'react';
import {AbsoluteFill, OffthreadVideo, staticFile, useCurrentFrame} from 'remotion';
import {T, DISP, CJK, EN, NUMF, SUBZ, FPS, useAbs, Rise, Media} from './base';

const SH = '6px 7px 0 rgba(5,10,30,0.92)';
// 数字人画面里脸的中心（1920×1080 坐标），用于裁圆形角标和推近
const FACE = {x: 990, y: 370};

// ---------- L1 圆形人像角标：B 段常驻，左下角，压在字幕区上方 ----------
export const PipCircle: React.FC<{start: number; clip: string; clipStart: number; at?: number; out?: number; size?: number; side?: 'left' | 'right'}> = ({start, clip, clipStart, at, out, size = 220, side = 'left'}) => {
  const {t, k} = useAbs(start);
  const v = k(at ?? start, 0.35) * (out ? 1 - k(out - 0.3, 0.3) : 1);
  const sc = 0.5; // 视频缩到一半，脸约 135px
  const vw = 1920 * sc, vh = 1080 * sc;
  const from = Math.max(0, Math.round((start - clipStart) * FPS));
  return (
    <div style={{position: 'absolute', [side]: 46, top: 1080 - SUBZ - size - 24, width: size, height: size, borderRadius: '50%', overflow: 'hidden', opacity: v, transform: `scale(${0.85 + 0.15 * v})`,
      border: '5px solid #F2F0EA', boxShadow: '0 12px 34px rgba(0,0,0,0.55), 0 0 0 2px rgba(217,190,120,0.6)'}}>
      <div style={{position: 'absolute', width: vw, height: vh, left: size / 2 - FACE.x * sc, top: size / 2 - (FACE.y + 40) * sc}}>
        <Media src={clip} from={from} style={{width: vw, height: vh}} />
      </div>
    </div>
  );
};

// ---------- A3 推近 + 大字花字：关键词那一帧硬切推近（不做缩放动画） ----------
export const PunchIn: React.FC<{start: number; clip: string; clipFrom?: number; small?: {text: string; at: number}; punchAt: number; word: string; wordAt?: number; zoom?: number}> = ({start, clip, clipFrom = 0, small, punchAt, word, wordAt, zoom = 1.22}) => {
  const {t, k} = useAbs(start);
  const on = t >= punchAt;
  const z = on ? zoom : 1;
  const w = k(wordAt ?? punchAt, 0.3);
  return (
    <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: `scale(${z})`, transformOrigin: `${FACE.x}px ${FACE.y + 60}px`}}>
        <Media src={clip} from={clipFrom} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      </AbsoluteFill>
      {small && !on && <div style={{position: 'absolute', left: 96, bottom: SUBZ + 60}}><Rise v={k(small.at)}><div style={{fontFamily: CJK, fontWeight: 700, fontSize: 52, color: T.ink, textShadow: '0 3px 14px rgba(0,0,0,0.7)'}}>{small.text}</div></Rise></div>}
      {on && <div style={{position: 'absolute', left: 0, right: 0, top: 1080 - SUBZ - 250, textAlign: 'center', opacity: w, transform: `scale(${1.12 - 0.12 * w})`}}>
        <span style={{fontFamily: DISP, fontSize: 190, letterSpacing: 14, color: '#FFE28A', background: 'linear-gradient(180deg,#FFF6C8 10%,#F2C24E 55%,#B9801E 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', filter: 'drop-shadow(6px 8px 0 rgba(40,20,0,0.85)) drop-shadow(0 0 24px rgba(255,200,90,0.45))'}}>{word}</span>
      </div>}
    </AbsoluteFill>
  );
};

// ---------- A2 口播 + 两侧道具卡：后出的卡出现时，先出的卡压暗 ----------
type Side = {kicker: string; title: string; sub?: string; at: number; tone: 'gray' | 'gold'; mark?: 'x'};
const PropCard: React.FC<{s: Side; v: number; dim: number; t: number}> = ({s, v, dim, t}) => {
  const gold = s.tone === 'gold';
  return (
    <div style={{width: 400, height: 520, borderRadius: 20, position: 'relative', overflow: 'hidden', opacity: v * (1 - 0.5 * dim), filter: `brightness(${1 - 0.4 * dim}) saturate(${1 - 0.6 * dim})`,
      transform: `translateY(${(1 - v) * 50}px) scale(${(0.92 + 0.08 * v) * (1 - 0.06 * dim)})`,
      background: gold ? 'linear-gradient(165deg, #2B4FB8 0%, #13286A 60%, #0A173F 100%)' : 'linear-gradient(165deg, #3A3F4E 0%, #23262F 100%)',
      border: `3px solid ${gold ? '#E8C468' : 'rgba(200,200,210,0.45)'}`, boxShadow: gold ? '0 0 40px rgba(232,196,104,0.35), 0 26px 60px rgba(0,0,0,0.6)' : '0 26px 60px rgba(0,0,0,0.6)'}}>
      <div style={{position: 'absolute', inset: 12, borderRadius: 12, border: '1.5px solid rgba(255,255,255,0.16)'}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 44, textAlign: 'center', fontFamily: EN, fontWeight: 600, fontSize: 22, letterSpacing: 6, color: gold ? '#E8C468' : '#AEB3C2'}}>★ ★ ★ ★ ★</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 92, textAlign: 'center', fontFamily: CJK, fontWeight: 700, fontSize: 40, color: gold ? '#F2F0EA' : '#C9CCD6'}}>{s.kicker}</div>
      <div style={{position: 'absolute', left: 20, right: 20, top: 170, textAlign: 'center', fontFamily: DISP, fontSize: gold ? 92 : 76, lineHeight: 1.15, whiteSpace: 'pre-line', letterSpacing: 4, color: gold ? T.yel : '#E4E6EC', textShadow: SH}}>{s.title}</div>
      {s.sub && <div style={{position: 'absolute', left: 30, right: 30, bottom: 50, textAlign: 'center', fontFamily: CJK, fontSize: 30, color: gold ? '#D8DEF2' : '#A6AAB6'}}>{s.sub}</div>}
      {s.mark === 'x' && dim > 0.02 && <svg style={{position: 'absolute', left: 90, top: 150}} width={220} height={220} viewBox="0 0 220 220">
        <path d="M30 30 L190 190 M190 30 L30 190" stroke="#E5484D" strokeWidth={22} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - dim} />
      </svg>}
    </div>
  );
};
export const SideCards: React.FC<{start: number; clip: string; clipFrom?: number; left: Side; right: Side; dimLeftAt?: number; hint?: {text: string; at: number}}> = ({start, clip, clipFrom = 0, left, right, dimLeftAt, hint}) => {
  const {t, k} = useAbs(start);
  const dimL = dimLeftAt ? k(dimLeftAt, 0.5) : 0;
  return (
    <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      <Media src={clip} from={clipFrom} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      <div style={{position: 'absolute', left: 70, top: 150, perspective: 1400}}><div style={{transform: 'rotateY(14deg)'}}><PropCard s={left} v={k(left.at, 0.5)} dim={dimL} t={t} /></div></div>
      <div style={{position: 'absolute', right: 70, top: 150, perspective: 1400}}><div style={{transform: 'rotateY(-14deg)'}}><PropCard s={right} v={k(right.at, 0.5)} dim={0} t={t} /></div></div>
      {hint && <div style={{position: 'absolute', left: 0, right: 0, top: 46, textAlign: 'center', opacity: k(hint.at, 0.4)}}>
        <span style={{display: 'inline-block', padding: '10px 30px', borderRadius: 12, background: 'rgba(7,11,24,0.78)', border: `2px solid ${T.goldLine}`, fontFamily: CJK, fontWeight: 700, fontSize: 36, color: T.ink}}>{hint.text}</span>
      </div>}
    </AbsoluteFill>
  );
};

// ---------- L4 常驻章节角标：左下，字幕区上方 ----------
export const ChapterTag: React.FC<{start: number; at: number; no: string; title: string; en: string; side?: 'left' | 'right'}> = ({start, at, no, title, en, side = 'left'}) => {
  const {k} = useAbs(start);
  const v = k(at, 0.45);
  return (
    <div style={{position: 'absolute', [side]: 46, top: 1080 - SUBZ - 96, opacity: v, transform: `translateX(${(1 - v) * (side === 'left' ? -30 : 30)}px)`, display: 'flex', alignItems: 'stretch', borderRadius: 10, overflow: 'hidden', boxShadow: '0 10px 28px rgba(0,0,0,0.5)'}}>
      <div style={{width: 10, background: '#E8C468'}} />
      <div style={{background: 'linear-gradient(90deg, rgba(18,41,92,0.95), rgba(8,22,52,0.9))', padding: '10px 22px 10px 16px', border: '1.5px solid rgba(217,190,120,0.5)', borderLeft: 'none', borderRadius: '0 10px 10px 0'}}>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 12}}>
          <span style={{fontFamily: NUMF, fontWeight: 800, fontSize: 30, color: '#E8C468'}}>{no}</span>
          <span style={{fontFamily: CJK, fontWeight: 700, fontSize: 32, color: T.ink}}>{title}</span>
        </div>
        <div style={{fontFamily: EN, fontWeight: 500, fontSize: 15, letterSpacing: 2, color: T.sub, marginTop: 2}}>{en}</div>
      </div>
    </div>
  );
};
