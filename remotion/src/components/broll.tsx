// B-roll 组件：素材底（Foot）、色框（Frame）、大数字（BigNum）、主图一分为三（MainSplit）、翻牌数据卡（FlipStat）、漂浮文件卡（DocFloat）、迷你主图（MiniTracks）
// 用法见 skills/finance-explainer/references/shot-types.md
import React from 'react';
import {AbsoluteFill, Audio, Img, interpolate, OffthreadVideo, staticFile} from 'remotion';
import {Seq, FPS, useAbs, Rise, T, CJK, DISP, NUMF, EN, SUBZ} from './base';
import {Badge, ARollWindow, RingCard} from './extra';
import {PipCircle, PunchIn, SideCards, ChapterTag} from './aroll';

const SH = '6px 7px 0 rgba(5,10,30,0.92)';
const TRACKS: {l: string; c: [string, string]; g: string}[] = [
  {l: '研究型', c: ['#3A5BE0', '#1A2A8A'], g: 'rgba(90,130,255,0.7)'},
  {l: '应用型', c: ['#7A45D8', '#3A1C80'], g: 'rgba(170,110,255,0.7)'},
  {l: '技能型', c: ['#E0455A', '#8A1C2E'], g: 'rgba(255,90,110,0.7)'},
];

// 全屏实拍，压暗
export const Foot: React.FC<{clip: string; dim?: number; from?: number}> = ({clip, dim = 0.45, from = 0}) => (
  <AbsoluteFill style={{background: '#000'}}>
    <OffthreadVideo src={staticFile(clip)} startFrom={from} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} />
    <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 45%, rgba(7,11,24,${dim * 0.7}) 0%, rgba(7,11,24,${Math.min(0.95, dim + 0.3)}) 100%)`}} />
  </AbsoluteFill>
);

// 画面四周的细色框（用来区分正负 / 双方）
export const Frame: React.FC<{color: string; v?: number}> = ({color, v = 1}) => (
  <AbsoluteFill style={{pointerEvents: 'none', opacity: v}}>
    <div style={{position: 'absolute', inset: 22, border: `5px solid ${color}`, borderRadius: 6, boxShadow: `0 0 26px ${color}, inset 0 0 26px ${color}55`}} />
  </AbsoluteFill>
);

// B1.1 大数字：叠在素材上，素材在底下换镜头，数字不动
export const BigNum: React.FC<{start: number; label: string; labelAt: number; to: number; dec?: number; unit: string; at: number; caption?: string; capAt?: number; source?: string; top?: number; text?: string}> = (p) => {
  const {t, k} = useAbs(p.start);
  const n = interpolate(t, [p.at, p.at + 1.2], [0, p.to], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: (x) => 1 - Math.pow(1 - x, 3)});
  const top = p.top ?? 230;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top, textAlign: 'center'}}>
        <Rise v={k(p.labelAt)}><div style={{fontFamily: CJK, fontWeight: 700, fontSize: 46, color: T.ink, letterSpacing: 4, textShadow: '0 2px 12px rgba(0,0,0,0.7)'}}>{p.label}</div></Rise>
        <div style={{marginTop: 10, opacity: k(p.at, 0.25), fontFamily: NUMF, fontWeight: 800, fontSize: 250, lineHeight: 1.05, color: T.yel, textShadow: SH}}>
          {p.text ?? n.toLocaleString('en-US', {minimumFractionDigits: p.dec ?? 0, maximumFractionDigits: p.dec ?? 0})}<span style={{fontFamily: CJK, fontSize: 84, marginLeft: 16, color: T.ink, textShadow: 'none'}}>{p.unit}</span>
        </div>
        {p.caption && <Rise v={k(p.capAt ?? p.at + 1)}><div style={{fontFamily: DISP, fontSize: 70, letterSpacing: 6, color: T.ink, textShadow: SH}}>{p.caption}</div></Rise>}
      </div>
      {p.source && <div style={{position: 'absolute', right: 70, top: 56, fontFamily: CJK, fontSize: 24, color: T.sub, opacity: k(p.labelAt, 0.4)}}>{p.source}</div>}
    </AbsoluteFill>
  );
};

// 主图缩小版：三个赛道圆章排在顶部，反复出现，提醒观众“我们在讲这张图”
export const MiniTracks: React.FC<{start: number; at: number}> = ({start, at}) => {
  const {k} = useAbs(start);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 70, display: 'flex', justifyContent: 'center', gap: 40}}>
      {TRACKS.map((tr, i) => <Badge key={tr.l} size={150} c={tr.c} glow={tr.g} title={tr.l} titleSize={36} v={k(at + i * 0.12, 0.4)} />)}
    </div>
  );
};

// 主图：3196 圆章一分为三（一镜到底，相机从俯视转正并推近）
export const MainSplit: React.FC<{start: number; splitAt: number}> = ({start, splitAt}) => {
  const {t, k} = useAbs(start);
  const cam = k(start, 1.1);
  const cx = 960, cy = 250, ky = 640;
  const kids = [420, 960, 1500];
  return (
    <AbsoluteFill style={{perspective: 2200}}>
      <AbsoluteFill style={{transform: `rotateX(${(1 - cam) * 28}deg) scale(${0.86 + 0.14 * cam})`, transformOrigin: '50% 40%'}}>
        <svg style={{position: 'absolute', left: 0, top: 0}} width={1920} height={1080}>
          {kids.map((x, i) => (
            <path key={i} d={`M ${cx} ${cy + 170} C ${cx} ${cy + 310}, ${x} ${ky - 290}, ${x} ${ky - 120}`} fill="none" stroke={TRACKS[i].c[0]} strokeWidth={46} strokeLinecap="round"
              pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k(splitAt + i * 0.15, 0.6)} opacity={0.9} style={{filter: `drop-shadow(0 0 14px ${TRACKS[i].g})`}} />
          ))}
        </svg>
        <div style={{position: 'absolute', left: cx - 190, top: cy - 190}}>
          <Badge size={380} c={['#3D56E8', '#141C6E']} en="universities" title="3,196" titleSize={112} v={1} />
          <div style={{position: 'absolute', left: 0, right: 0, top: 262, textAlign: 'center', fontFamily: CJK, fontWeight: 700, fontSize: 36, color: '#E8EDFF'}}>所高校</div>
        </div>
        {kids.map((x, i) => (
          <div key={i} style={{position: 'absolute', left: x - 130, top: ky - 130}}>
            <Badge size={260} c={TRACKS[i].c} glow={TRACKS[i].g} title={TRACKS[i].l} titleSize={62} v={k(splitAt + 0.35 + i * 0.15, 0.45)} />
          </div>
        ))}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// 单张翻牌数据卡（叠在快切素材上）
export const FlipStat: React.FC<{start: number; at: number; label: string; flipAt: number; answer: string; source: string}> = (p) => {
  const {k} = useAbs(p.start);
  const v = k(p.at, 0.45), fl = k(p.flipAt, 0.4);
  return (
    <div style={{position: 'absolute', left: 960 - 440, top: 190, width: 880, height: 560, perspective: 1600}}>
      <div style={{width: '100%', height: '100%', borderRadius: 18, position: 'relative', overflow: 'hidden', opacity: v, transform: `translateY(${(1 - v) * 50}px) rotateX(${(1 - v) * 18}deg)`,
        background: 'linear-gradient(160deg, rgba(42,48,128,0.94), rgba(20,24,80,0.96))', border: `2.5px solid ${T.goldLine}`, boxShadow: '0 30px 80px rgba(0,0,0,0.6)'}}>
        <div style={{position: 'absolute', left: 30, right: 30, top: 110, bottom: 70, border: '1.5px solid rgba(255,255,255,0.18)', borderRadius: 10}} />
        <div style={{position: 'absolute', left: 0, right: 0, top: 38, textAlign: 'center', fontFamily: CJK, fontWeight: 700, fontSize: 42, color: T.ink}}>{p.label}</div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 150, height: 320, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <div style={{position: 'absolute', opacity: 1 - fl, fontFamily: NUMF, fontWeight: 800, fontSize: 260, color: T.yel, textShadow: SH}}>?</div>
          <div style={{position: 'absolute', opacity: fl, transform: `scale(${1.15 - 0.15 * fl})`, fontFamily: DISP, fontSize: 170, letterSpacing: 10, color: T.yel, textShadow: SH}}>{p.answer}</div>
        </div>
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 24, textAlign: 'center', fontFamily: CJK, fontSize: 24, color: T.sub}}>{p.source}</div>
      </div>
    </div>
  );
};

// 漂浮的白色文件卡：3D 倾斜，高亮扫过，最后推近盖章
export const DocFloat: React.FC<{start: number; at: number; hls: {x: number; y: number; w: number; h: number; at: number}[]; pushAt?: number; stamp?: string; stampAt?: number}> = (p) => {
  const {t, k} = useAbs(p.start);
  const v = k(p.at, 0.6);
  const push = p.pushAt ? k(p.pushAt, 0.8) : 0;
  const DW = 820, sc = DW / 1257;
  return (
    <AbsoluteFill style={{perspective: 2000}}>
      <div style={{position: 'absolute', left: 960 - DW / 2 + 260 * (1 - push), top: 70, width: DW, height: 1080 - 70 - SUBZ - 30, overflow: 'hidden', background: '#fff', borderRadius: 6,
        boxShadow: '0 40px 100px rgba(0,0,0,0.65)', opacity: v,
        transform: `rotateY(${-16 * (1 - push)}deg) rotateX(${4 * (1 - push)}deg) translateY(${(1 - v) * 120}px)`}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: DW, transform: `scale(${1 + 0.45 * push})`, transformOrigin: '50% 8%'}}>
          <Img src={staticFile('doc_body.png')} style={{width: DW, display: 'block'}} />
          {p.hls.map((h, i) => <div key={i} style={{position: 'absolute', left: h.x * sc, top: h.y * sc, width: h.w * sc * k(h.at, 0.6), height: h.h * sc, background: 'rgba(240,200,60,0.5)', mixBlendMode: 'multiply'}} />)}
        </div>
      </div>
      {p.stamp && <div style={{position: 'absolute', left: 0, right: 0, top: 560, textAlign: 'center', opacity: k(p.stampAt!, 0.3)}}>
        <div style={{display: 'inline-block', transform: `scale(${1.35 - 0.35 * k(p.stampAt!, 0.3)}) rotate(-4deg)`, border: `6px solid #E5484D`, borderRadius: 14, padding: '14px 40px', background: 'rgba(255,255,255,0.88)'}}>
          <div style={{fontFamily: DISP, fontSize: 84, letterSpacing: 10, color: '#D23A3F', whiteSpace: 'nowrap'}}>{p.stamp}</div>
        </div>
      </div>}
    </AbsoluteFill>
  );
};

