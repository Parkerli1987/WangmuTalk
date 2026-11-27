// 组件库 v1 补充：A-roll 多布局 + 卡片2 复刻效果（发光圆章分叉、发光圆环徽章）
import React from 'react';
import {AbsoluteFill, interpolate, OffthreadVideo, staticFile} from 'remotion';
import {T, DISP, CJK, EN, NUMF, SUBZ, Bg, Rise, useAbs, Media} from './base';

const SH = '6px 7px 0 rgba(5,10,30,0.92)';

// ---------- 发光圆章（复刻卡片2「货币」徽章） ----------
export const Badge: React.FC<{size: number; c: [string, string]; title: string; en?: string; v: number; glow?: string; titleSize?: number}> = ({size, c, title, en, v, glow = 'rgba(120,150,255,0.65)', titleSize}) => (
  <div style={{width: size, height: size, borderRadius: '50%', position: 'relative', opacity: v, transform: `scale(${0.6 + 0.4 * v})`,
    background: `radial-gradient(circle at 50% 35%, ${c[0]} 0%, ${c[1]} 72%)`, border: `${Math.max(4, size * 0.025)}px solid #E8C468`,
    boxShadow: `0 0 ${size * 0.25}px ${glow}, inset 0 0 ${size * 0.15}px rgba(255,255,255,0.25)`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
    <div style={{position: 'absolute', inset: size * 0.06, borderRadius: '50%', border: '2px solid rgba(255,255,255,0.35)'}} />
    {en && <div style={{fontFamily: EN, fontStyle: 'italic', fontWeight: 600, fontSize: size * 0.07, letterSpacing: 3, color: 'rgba(230,235,255,0.85)'}}>{en}</div>}
    <div style={{fontFamily: DISP, fontSize: titleSize ?? size * 0.2, color: '#fff', letterSpacing: 4, textShadow: '0 4px 0 rgba(10,10,40,0.7)', lineHeight: 1.1, textAlign: 'center'}}>{title}</div>
  </div>
);

// 3196 → 三条赛道：中心圆章 + 三条彩带 + 三个小圆章
export const BadgeSplit: React.FC<{start: number; bgClip?: string; num: number; numAt: number; splitAt: number; labels: string[]; tagSmall: string; tagBig: string; tagAt: number}> = (p) => {
  const {t, k} = useAbs(p.start);
  const n = Math.round(interpolate(t, [p.numAt, p.numAt + 1.4], [0, p.num], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: (x) => 1 - Math.pow(1 - x, 3)}));
  const cx = 960, cy = 270;
  const kids = [{x: 420, c: ['#3A5BE0', '#1A2A8A'] as [string, string], g: 'rgba(90,130,255,0.7)'}, {x: 960, c: ['#7A45D8', '#3A1C80'] as [string, string], g: 'rgba(170,110,255,0.7)'}, {x: 1500, c: ['#E0455A', '#8A1C2E'] as [string, string], g: 'rgba(255,90,110,0.7)'}];
  const ky = 650;
  return (
    <AbsoluteFill style={{background: T.bg, overflow: 'hidden'}}>
      {p.bgClip && <AbsoluteFill style={{opacity: 0.22, filter: 'grayscale(0.6)'}}><OffthreadVideo src={staticFile(p.bgClip)} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} /></AbsoluteFill>}
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 35%, rgba(15,27,58,0.5) 0%, rgba(7,11,24,0.95) 70%)'}} />
      {/* 彩带 */}
      <svg style={{position: 'absolute', left: 0, top: 0}} width={1920} height={1080}>
        <defs>{kids.map((c, i) => <linearGradient key={i} id={`rib${i}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4B6BFF" /><stop offset="1" stopColor={c.c[0]} /></linearGradient>)}</defs>
        {kids.map((c, i) => (
          <path key={i} d={`M ${cx} ${cy + 180} C ${cx} ${cy + 320}, ${c.x} ${ky - 300}, ${c.x} ${ky - 120}`} fill="none" stroke={`url(#rib${i})`} strokeWidth={60} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k(p.splitAt + i * 0.18, 0.7)} opacity={0.9} />
        ))}
      </svg>
      <div style={{position: 'absolute', left: cx - 210, top: cy - 210}}>
        <Badge size={420} c={['#3D56E8', '#141C6E']} en="universities" title={`${n.toLocaleString('en-US')}`} titleSize={124} v={k(p.numAt - 0.1, 0.5)} />
        <div style={{position: 'absolute', left: 0, right: 0, top: 292, textAlign: 'center', fontFamily: CJK, fontWeight: 700, fontSize: 40, color: '#E8EDFF', opacity: k(p.numAt, 0.4)}}>所高校</div>
      </div>
      {kids.map((c, i) => (
        <div key={i} style={{position: 'absolute', left: c.x - 140, top: ky - 140}}>
          <Badge size={280} c={c.c} glow={c.g} title={p.labels[i]} titleSize={66} v={k(p.splitAt + 0.45 + i * 0.18, 0.5)} />
        </div>
      ))}
      <div style={{position: 'absolute', left: 0, right: 0, top: 820, display: 'flex', justifyContent: 'center', alignItems: 'baseline', gap: 28}}>
        <Rise v={k(p.tagAt - 1.0)}><div style={{fontFamily: CJK, fontWeight: 700, fontSize: 46, color: T.ink}}>{p.tagSmall}</div></Rise>
        <Rise v={k(p.tagAt, 0.6)}><div style={{fontFamily: DISP, fontSize: 76, color: T.yel, textShadow: SH, letterSpacing: 4}}>{p.tagBig}</div></Rise>
      </div>
    </AbsoluteFill>
  );
};

// ---------- 发光圆环徽章（复刻卡片2 发光圆环卡） ----------
export const RingCard: React.FC<{v: number; t: number; label: string; sub?: string; w?: number}> = ({v, t, label, sub, w = 420}) => {
  const h = w * 1.35;
  return (
    <div style={{width: w, height: h, borderRadius: 22, background: 'linear-gradient(180deg, #0E1E46, #081430)', border: '2px solid rgba(232,196,104,0.75)', boxShadow: `0 0 ${50 * v}px rgba(80,170,255,0.35)`, opacity: v, transform: `translateY(${(1 - v) * 60}px) scale(${0.9 + 0.1 * v})`, position: 'relative', overflow: 'hidden'}}>
      <svg style={{position: 'absolute', left: 0, top: 0}} width={w} height={h}>
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={w / 2} cy={h * 0.42} r={w * (0.3 - i * 0.025)} fill="none" stroke={`rgba(${120 + i * 40},${200 + i * 15},255,${0.85 - i * 0.25})`} strokeWidth={6 - i * 1.5}
            strokeDasharray={`${w * 1.2} ${w * 0.6}`} transform={`rotate(${t * (90 + i * 50) * (i % 2 ? -1 : 1)} ${w / 2} ${h * 0.42})`} style={{filter: 'drop-shadow(0 0 8px rgba(100,200,255,0.9))'}} />
        ))}
      </svg>
      <div style={{position: 'absolute', left: 0, right: 0, top: h * 0.42 - w * 0.13, textAlign: 'center', fontFamily: NUMF, fontWeight: 800, fontSize: w * 0.26, color: '#EAF7FF', textShadow: '0 0 18px rgba(120,210,255,0.9)'}}>{label}</div>
      {sub && <div style={{position: 'absolute', left: 0, right: 0, bottom: h * 0.1, textAlign: 'center', fontFamily: DISP, fontSize: w * 0.13, color: T.yel, letterSpacing: 6}}>{sub}</div>}
    </div>
  );
};

// ---------- A-roll 窗口布局：数字人从全屏缩进右侧 3D 窗口，左侧放内容 ----------
export const ARollWindow: React.FC<{start: number; clip?: string; clipFrom?: number; shrinkAt?: number; side?: 'left' | 'right'; children?: React.ReactNode}> = ({start, clip, clipFrom = 0, shrinkAt, side = 'right', children}) => {
  const {t, k} = useAbs(start);
  const s = k(shrinkAt ?? start, 0.7);
  // 全屏 → 窗口
  const W = interpolate(s, [0, 1], [1920, 1040]);
  const H = W * 9 / 16;
  const x = interpolate(s, [0, 1], [0, side === 'right' ? 1920 - 1040 - 70 : 70]);
  const y = interpolate(s, [0, 1], [0, 150]);
  const ry = interpolate(s, [0, 1], [0, side === 'right' ? -10 : 10]);
  const float = Math.sin((t - start) * 1.2) * 6 * s;
  return (
    <Bg>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, perspective: 2000}}>
        <div style={{position: 'absolute', left: x, top: y + float, width: W, height: H, borderRadius: 24 * s, overflow: 'hidden', transform: `rotateY(${ry}deg)`, border: s > 0.05 ? `${3 * s}px solid ${T.gold}` : 'none', boxShadow: `0 30px 80px rgba(0,0,0,${0.6 * s}), 0 0 ${40 * s}px rgba(217,190,120,${0.35 * s})`}}>
          {clip ? <Media src={clip} from={clipFrom} style={{width: '100%', height: '100%', objectFit: 'cover'}} /> : null}
        </div>
      </div>
      <div style={{opacity: s}}>{children}</div>
    </Bg>
  );
};


// ---------- 全屏数字人 + 浮动玻璃卡 ----------
export const ARollOverlay: React.FC<{start: number; clip: string; clipFrom?: number; cardAt: number; card: React.ReactNode; small?: {text: string; at: number}}> = ({start, clip, clipFrom = 0, cardAt, card, small}) => {
  const {t, k} = useAbs(start);
  const push = interpolate(t - start, [0, 8], [1.0, 1.05]);
  const c = k(cardAt, 0.7);
  return (
    <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: `scale(${push}) translateX(${c * 160}px)`}}><OffthreadVideo src={staticFile(clip)} startFrom={clipFrom} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} /></AbsoluteFill>
      <AbsoluteFill style={{background: `linear-gradient(90deg, rgba(5,8,20,${0.85 * c}) 0%, rgba(5,8,20,${0.5 * c}) 40%, rgba(0,0,0,0) 60%)`}} />
      {small && <div style={{position: 'absolute', left: 96, top: 120}}><Rise v={k(small.at)}><div style={{fontFamily: CJK, fontWeight: 700, fontSize: 46, color: T.ink, textShadow: '0 2px 10px rgba(0,0,0,0.6)'}}>{small.text}</div></Rise></div>}
      <div style={{position: 'absolute', left: 96, top: 220, perspective: 1600}}>
        <div style={{transform: `rotateY(${(1 - c) * 40 + 8}deg) translateX(${(1 - c) * -200}px)`, opacity: c, transformOrigin: 'left center'}}>{card}</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- 玻璃卡（通用） ----------
export const GlassCard: React.FC<{w: number; h: number; children: React.ReactNode; tone?: 'blue' | 'gold'}> = ({w, h, children, tone = 'blue'}) => (
  <div style={{width: w, height: h, borderRadius: 24, position: 'relative', overflow: 'hidden', background: tone === 'blue' ? 'linear-gradient(160deg, rgba(25,60,140,0.92), rgba(8,22,52,0.95))' : 'linear-gradient(160deg, rgba(70,50,20,0.9), rgba(20,14,6,0.95))', border: `2.5px solid ${T.goldLine}`, boxShadow: '0 30px 80px rgba(0,0,0,0.55), 0 0 30px rgba(120,170,255,0.2)'}}>
    <div style={{position: 'absolute', inset: 14, border: '1.5px solid rgba(255,255,255,0.18)', borderRadius: 16}} />
    {children}
  </div>
);

// ---------- 蓝色水纹列表卡（复刻卡片2「高福利」） ----------
export const WaterList: React.FC<{start: number; title: string; titleAt: number; items: {t: string; at: number}[]; w?: number}> = ({start, title, titleAt, items, w = 640}) => {
  const {t, k} = useAbs(start);
  const h = 230 + items.length * 120;
  return (
    <div style={{width: w, height: h, borderRadius: 18, position: 'relative', overflow: 'hidden', border: '2px solid rgba(160,210,255,0.6)', boxShadow: '0 0 40px rgba(40,120,255,0.45)', opacity: k(titleAt - 0.3, 0.5), transform: `translateY(${(1 - k(titleAt - 0.3, 0.6)) * 60}px)`}}>
      <div style={{position: 'absolute', inset: -60, background: 'radial-gradient(ellipse at 30% 20%, #2F7BFF 0%, #0C3BB0 45%, #061E66 100%)'}} />
      <svg style={{position: 'absolute', inset: 0}} width={w} height={h}>
        {Array.from({length: 9}).map((_, i) => <path key={i} d={`M -20 ${30 + i * h / 8} C ${w * 0.3} ${10 + i * h / 8 + Math.sin(t * 1.3 + i) * 30}, ${w * 0.6} ${60 + i * h / 8 + Math.cos(t * 1.1 + i) * 30}, ${w + 20} ${20 + i * h / 8}`} stroke="rgba(170,215,255,0.25)" strokeWidth={2} fill="none" />)}
      </svg>
      <div style={{position: 'absolute', left: 0, right: 0, top: 50, textAlign: 'center', fontFamily: DISP, fontSize: 92, color: '#fff', letterSpacing: 8, textShadow: '0 4px 0 rgba(0,20,80,0.7)'}}>{title}</div>
      <div style={{position: 'absolute', left: 60, right: 60, top: 170, height: 2, background: 'rgba(255,255,255,0.5)'}} />
      {items.map((it, i) => (
        <div key={i} style={{position: 'absolute', left: 70, right: 70, top: 205 + i * 120, height: 90, borderRadius: 10, background: 'linear-gradient(180deg, rgba(255,255,255,0.28), rgba(255,255,255,0.12))', border: '1.5px solid rgba(255,255,255,0.45)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: CJK, fontWeight: 900, fontSize: 46, color: '#fff', opacity: k(it.at, 0.4), transform: `scale(${1.15 - 0.15 * k(it.at, 0.4)})`}}>{it.t}</div>
      ))}
    </div>
  );
};

export {T, DISP, CJK, SUBZ, Rise};
