// 组件库 v1：深蓝 + 金 · 财经教育风。所有时间参数都是“全片绝对秒数”，场景开始时间由 start 传入。
import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, Loop, OffthreadVideo, random, Sequence, staticFile, useCurrentFrame} from 'remotion';
import '@fontsource/zcool-qingke-huangyou';
import '@fontsource/montserrat/500.css';
import '@fontsource/montserrat/600.css';
import '@fontsource/montserrat/600-italic.css';
import '@fontsource/rubik/800.css';

export const T = {
  bg: '#070B18', card1: '#12295C', card2: '#081634', gold: '#D9BE78', goldLine: 'rgba(217,190,120,0.75)',
  yel: '#F6EFA0', ink: '#F2F0EA', sub: '#9AA6C2', dim: 'rgba(242,240,234,0.35)',
};
export const DISP = '"ZCOOL QingKe HuangYou", "Noto Sans CJK SC", sans-serif';
export const CJK = '"Noto Sans CJK SC", sans-serif';
export const EN = 'Montserrat, sans-serif';
export const NUMF = 'Rubik, sans-serif';
export const SUBZ = 170;
export const FPS = 30;
const ez = Easing.bezier(0.22, 1, 0.36, 1);
const SH = '6px 7px 0 rgba(5,10,30,0.92)';

export const useAbs = (start: number) => {
  const f = useCurrentFrame();
  const t = start + f / FPS;
  const k = (at: number, d = 0.5) => interpolate(t, [at, at + d], [0, 1], {easing: ez, extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return {t, k};
};

// 素材当底：数据卡的底用压暗素材。外层用 <FootCtx.Provider value="s_xxx.mp4"> 包住即可。
export const FootCtx = React.createContext<string | null>(null);
export const Bg: React.FC<{children?: React.ReactNode}> = ({children}) => {
  const foot = React.useContext(FootCtx);
  return (
    <AbsoluteFill style={{background: T.bg, overflow: 'hidden'}}>
      {foot && <AbsoluteFill style={{filter: 'grayscale(0.5) blur(2px)', transform: 'scale(1.04)'}}><Loop durationInFrames={230}><OffthreadVideo src={staticFile(foot)} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} /></Loop></AbsoluteFill>}
      <AbsoluteFill style={{background: foot ? 'radial-gradient(ellipse at 50% 40%, rgba(15,27,58,0.72) 0%, rgba(7,11,24,0.9) 75%)' : `radial-gradient(ellipse at 50% 40%, #0F1B3A 0%, ${T.bg} 70%)`}} />
      <AbsoluteFill style={{backgroundImage: 'radial-gradient(rgba(150,170,220,0.10) 1.5px, transparent 1.5px)', backgroundSize: '36px 36px'}} />
      {children}
    </AbsoluteFill>
  );
};
export const Rise: React.FC<{v: number; children: React.ReactNode; style?: React.CSSProperties}> = ({v, children, style}) => (
  <div style={{overflow: 'hidden', ...style}}><div style={{transform: `translateY(${(1 - v) * 110}%)`}}>{children}</div></div>
);
export const Chip: React.FC<{v: number; children: React.ReactNode; size?: number; style?: React.CSSProperties}> = ({v, children, size = 52, style}) => (
  <div style={{display: 'inline-block', padding: `${size * 0.26}px ${size * 0.65}px`, borderRadius: 14, border: `2px solid ${T.goldLine}`, background: 'linear-gradient(90deg, rgba(20,70,160,0.92), rgba(20,110,140,0.8))', fontFamily: CJK, fontWeight: 700, fontSize: size, color: T.ink, opacity: v, transform: `scale(${1.25 - 0.25 * v})`, boxShadow: '0 10px 30px rgba(0,0,0,0.4)', whiteSpace: 'nowrap', ...style}}>{children}</div>
);
const Video: React.FC<{src: string; style?: React.CSSProperties; from?: number}> = ({src, style, from = 0}) => (
  <OffthreadVideo src={staticFile(src)} startFrom={from} muted style={{width: '100%', height: '100%', objectFit: 'cover', ...style}} />
);
const Source: React.FC<{v: number; children: React.ReactNode}> = ({v, children}) => (
  <div style={{position: 'absolute', right: 96, top: 46, fontFamily: CJK, fontSize: 24, color: T.sub, opacity: v}}>{children}</div>
);
const count = (t: number, a: number, d: number, to: number) => interpolate(t, [a, a + d], [0, to], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: (x) => 1 - Math.pow(1 - x, 3)});

// ---------- A-roll：16:9 数字人全屏（没有视频时用主播图占位） ----------
export type Line = {text: string; at: number; big?: boolean; gold?: boolean; size?: number};
export const ARoll: React.FC<{start: number; clip?: string; clipFrom?: number; lines: Line[]}> = ({start, clip, clipFrom = 0, lines}) => {
  const {t, k} = useAbs(start);
  const push = interpolate(t - start, [0, 8], [1.0, 1.05]);
  return (
    <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: `scale(${push})`}}>
        {clip ? <Video src={clip} from={clipFrom} /> : <Img src={staticFile('presenter.png')} style={{width: '100%', height: '100%', objectFit: 'cover'}} />}
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(5,8,20,0.8) 0%, rgba(5,8,20,0.4) 36%, rgba(0,0,0,0) 52%)'}} />
      <div style={{position: 'absolute', left: 96, bottom: SUBZ + 40, width: 900}}>
        {lines.map((l, i) => (
          <Rise key={i} v={k(l.at, 0.5)}>
            <div style={{fontFamily: l.big ? DISP : CJK, fontWeight: l.big ? 400 : 700, fontSize: l.size ?? (l.big ? 104 : 44), lineHeight: 1.28, letterSpacing: l.big ? 4 : 2, color: l.gold ? T.yel : T.ink, textShadow: l.gold ? SH : '0 2px 10px rgba(0,0,0,0.6)'}}>{l.text}</div>
          </Rise>
        ))}
      </div>
      {!clip && <div style={{position: 'absolute', right: 36, top: 30, fontFamily: CJK, fontSize: 22, color: 'rgba(255,255,255,0.7)', background: 'rgba(0,0,0,0.45)', padding: '6px 14px', borderRadius: 8}}>数字人占位 · 待替换</div>}
    </AbsoluteFill>
  );
};

// ---------- 大数字一分为三 ----------
export const BigSplit: React.FC<{start: number; bgClip?: string; num: number; unit: string; numAt: number; splitAt: number; labels: string[]; tagSmall: string; tagBig: string; tagAt: number}> = (p) => {
  const {t, k} = useAbs(p.start);
  const n = Math.round(count(t, p.numAt, 1.4, p.num));
  const sp = k(p.splitAt, 0.9);
  const W = 1920 - 192;
  return (
    <AbsoluteFill style={{background: T.bg, overflow: 'hidden'}}>
      {p.bgClip && <AbsoluteFill style={{opacity: 0.28, filter: 'grayscale(0.5)'}}><Video src={p.bgClip} /></AbsoluteFill>}
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(7,11,24,0.6), rgba(7,11,24,0.92))'}} />
      <div style={{position: 'absolute', left: 96, top: 90}}>
        <Rise v={k(p.numAt - 0.1)}><div style={{fontFamily: CJK, fontWeight: 700, fontSize: 40, color: T.sub, letterSpacing: 2}}>全国高校</div></Rise>
        <div style={{fontFamily: NUMF, fontWeight: 800, fontSize: 300, lineHeight: 1, color: T.yel, textShadow: SH, opacity: k(p.numAt, 0.3)}}>{n.toLocaleString('en-US')}<span style={{fontFamily: CJK, fontSize: 80, marginLeft: 16, color: T.ink}}>{p.unit}</span></div>
      </div>
      {[0, 1, 2].map((i) => {
        const gap = 40 * sp, w = (W * k(p.numAt + 0.6, 0.8) - gap * 2) / 3;
        return (
          <React.Fragment key={i}>
            <div style={{position: 'absolute', left: 96 + i * (w + gap), top: 560, width: w, height: 12, background: i === 0 ? T.yel : i === 1 ? T.gold : T.ink}} />
            <div style={{position: 'absolute', left: 96 + i * (w + gap), top: 590, width: w, opacity: sp}}>
              <Rise v={sp}><div style={{fontFamily: DISP, fontSize: 64, color: T.ink, letterSpacing: 6}}>{p.labels[i]}</div></Rise>
            </div>
          </React.Fragment>
        );
      })}
      <div style={{position: 'absolute', left: 96, top: 700, display: 'flex', alignItems: 'baseline', gap: 30}}>
        <Rise v={k(p.tagAt - 1.0)}><div style={{fontFamily: CJK, fontWeight: 700, fontSize: 48, color: T.ink}}>{p.tagSmall}</div></Rise>
        <Rise v={k(p.tagAt, 0.6)}><div style={{fontFamily: DISP, fontSize: 80, color: T.yel, textShadow: SH, letterSpacing: 4}}>{p.tagBig}</div></Rise>
      </div>
    </AbsoluteFill>
  );
};

// ---------- 两组数：翻牌卡 + 计数卡 ----------
export const DualStats: React.FC<{start: number; titleAt: number; left: {label: string; answer: string; at: number; flipAt: number; source: string}; right: {label: string; num: number; unit: string; at: number; caption: string; capAt: number; source: string}; focus?: boolean}> = ({start, titleAt, left, right, focus}) => {
  const {t, k} = useAbs(start);
  const fl = k(left.flipAt, 0.45);
  const dimL = focus ? k(right.at - 0.2, 0.5) : 0;
  const n = count(t, right.at, 1.3, right.num);
  const card = (x: number, c: [string, string], v: number, children: React.ReactNode, label: string, source: string, dim = 0) => (
    <div style={{position: 'absolute', left: x, top: 230, width: 780, height: 620, borderRadius: 16, background: `linear-gradient(160deg, ${c[0]}, ${c[1]})`, boxShadow: '0 24px 60px rgba(0,0,0,0.5)', border: `2px solid ${T.goldLine}`, opacity: v * (1 - 0.55 * dim), filter: `brightness(${1 - 0.35 * dim})`, transform: `translateY(${(1 - v) * 50}px) scale(${1 - 0.06 * dim})`, overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 30, right: 30, top: 110, bottom: 70, border: '1.5px solid rgba(255,255,255,0.2)', borderRadius: 10}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 36, textAlign: 'center', fontFamily: CJK, fontWeight: 700, fontSize: 40, color: T.ink, letterSpacing: 2}}>{label}</div>
      {children}
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 22, textAlign: 'center', fontFamily: CJK, fontSize: 22, color: T.sub}}>{source}</div>
    </div>
  );
  return (
    <Bg>
      <div style={{position: 'absolute', left: 96, top: 80}}><Rise v={k(titleAt)}><div style={{fontFamily: DISP, fontSize: 84, color: T.ink, letterSpacing: 8}}>你看<span style={{color: T.yel}}>两组数</span></div></Rise></div>
      {card(140, ['#2A2A70', '#1C1D58'], k(left.at, 0.6), (
        <div style={{position: 'absolute', left: 0, right: 0, top: 170, height: 340, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <div style={{position: 'absolute', opacity: 1 - fl, fontFamily: NUMF, fontWeight: 800, fontSize: 260, color: T.yel, textShadow: SH}}>?</div>
          <div style={{position: 'absolute', opacity: fl, transform: `scale(${1.12 - 0.12 * fl})`, fontFamily: DISP, fontSize: 150, color: T.yel, textShadow: SH, letterSpacing: 8}}>{left.answer}</div>
        </div>
      ), left.label, left.source, dimL)}
      {card(1000, ['#5A1C33', '#421528'], k(right.at - 0.2, 0.6), (
        <>
          <div style={{position: 'absolute', left: 0, right: 0, top: 170, textAlign: 'center', fontFamily: NUMF, fontWeight: 800, fontSize: 210, color: T.yel, textShadow: SH, lineHeight: 1.1}}>{n.toFixed(1)}<span style={{fontSize: 100}}>%</span></div>
          <div style={{position: 'absolute', left: 60, right: 60, top: 430, textAlign: 'center', opacity: k(right.capAt, 0.5)}}>
            <div style={{fontFamily: CJK, fontWeight: 900, fontSize: 46, color: T.ink, lineHeight: 1.4}}>{right.caption}</div>
          </div>
        </>
      ), right.label, right.source)}
    </Bg>
  );
};

// ---------- 文件卡（真实文件截图 + 高亮） ----------
export type HL = {x: number; y: number; w: number; h: number; at: number};
export const DocImage: React.FC<{start: number; img: string; imgW: number; dateAt: number; issuerAt: number; paperAt: number; highlights: HL[]; stamp: string; stampAt: number}> = (p) => {
  const {t, k} = useAbs(p.start);
  const DW = 900, sc = DW / p.imgW;
  const pv = k(p.paperAt, 0.8);
  const drift = interpolate(t, [p.start, p.start + 9], [0, -60]);
  return (
    <Bg>
      <div style={{position: 'absolute', left: 96, top: 110, width: 760}}>
        <Rise v={k(p.dateAt)}><div style={{fontFamily: NUMF, fontWeight: 800, fontSize: 190, color: T.yel, lineHeight: 1, textShadow: SH}}>2026<span style={{fontSize: 86, marginLeft: 14}}>.09</span></div></Rise>
        <Rise v={k(p.issuerAt)} style={{marginTop: 26}}><div style={{fontFamily: CJK, fontWeight: 700, fontSize: 46, color: T.ink, letterSpacing: 2}}>中办 · 国办 印发</div></Rise>
        <Rise v={k(p.issuerAt + 0.3)} style={{marginTop: 12}}><div style={{fontFamily: CJK, fontSize: 28, color: T.sub}}>据新华社电</div></Rise>
        <div style={{marginTop: 70, opacity: k(p.stampAt, 0.35), transform: `scale(${1.4 - 0.4 * k(p.stampAt, 0.35)}) rotate(-4deg)`, transformOrigin: 'left center', display: 'inline-block', border: `5px solid ${T.yel}`, borderRadius: 12, padding: '14px 30px'}}>
          <div style={{fontFamily: DISP, fontSize: 70, color: T.yel, letterSpacing: 8, whiteSpace: 'nowrap'}}>{p.stamp}</div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 900, top: 60, width: DW + 40, height: 1080 - 60 - SUBZ, perspective: 1600, overflow: 'visible'}}>
        <div style={{width: DW, height: 1080 - 60 - SUBZ, overflow: 'hidden', background: '#fff', boxShadow: '0 40px 90px rgba(0,0,0,0.6)', borderRadius: 6, transform: `rotateY(-7deg) translateY(${(1 - pv) * 90}px)`, opacity: pv, position: 'relative'}}>
          <div style={{position: 'absolute', left: 0, top: drift, width: DW}}>
            <Img src={staticFile(p.img)} style={{width: DW, display: 'block'}} />
            {p.highlights.map((h, i) => (
              <div key={i} style={{position: 'absolute', left: h.x * sc, top: h.y * sc, width: h.w * sc * k(h.at, 0.7), height: h.h * sc, background: 'rgba(240,200,60,0.45)', mixBlendMode: 'multiply'}} />
            ))}
          </div>
        </div>
      </div>
    </Bg>
  );
};

// ---------- 国旗 ----------
const Flag: React.FC<{t: number}> = ({t}) => {
  const star = (x: number, y: number, r: number) => <polygon points={Array.from({length: 10}).map((_, i) => { const a = (Math.PI / 5) * i - Math.PI / 2; const rr = i % 2 === 0 ? r : r * 0.4; return `${x + Math.cos(a) * rr},${y + Math.sin(a) * rr}`; }).join(' ')} fill="#FFDE00" />;
  const x = (t * 20) % 100;
  return (
    <div style={{position: 'absolute', inset: -40, transform: `translateX(${Math.sin(t * 0.8) * 12}px)`}}>
      <svg viewBox="0 0 30 20" preserveAspectRatio="xMidYMid slice" style={{width: '100%', height: '100%'}}><rect width={30} height={20} fill="#DE2910" />{star(5, 5, 3)}{star(10, 2, 1)}{star(12, 4, 1)}{star(12, 7, 1)}{star(10, 9, 1)}</svg>
      <div style={{position: 'absolute', inset: 0, background: `repeating-linear-gradient(105deg, rgba(0,0,0,0.45) ${x - 100}%, rgba(255,255,255,0.15) ${x - 75}%, rgba(0,0,0,0.45) ${x - 50}%)`, mixBlendMode: 'multiply'}} />
    </div>
  );
};

// ---------- 财经数据表 ----------
export type Row = {name: string; v: string; unit: string; at: number};
export const DataTable: React.FC<{start: number; title: string; sub: string; year: string; preAt: number; rows: Row[]}> = ({start, title, sub, year, preAt, rows}) => {
  const {t, k} = useAbs(start);
  const L = 260, W = 1400, TOP = 70, HEAD = 230, ROWH = 170;
  const cur = rows.reduce((a, r, i) => (t >= r.at ? i : a), -1);
  const mv = cur >= 0 ? k(rows[cur].at, 0.4) : 0;
  const hlY = cur <= 0 ? 0 : interpolate(mv, [0, 1], [(cur - 1) * ROWH, cur * ROWH]);
  return (
    <Bg>
      <div style={{position: 'absolute', left: L, top: TOP, width: W, height: HEAD + 60 + ROWH * rows.length + 40, borderRadius: 30, overflow: 'hidden', opacity: k(start + 0.05, 0.4), transform: `translateY(${(1 - k(start + 0.05, 0.6)) * 40}px)`, border: `2px solid ${T.goldLine}`, background: `linear-gradient(180deg,${T.card1} 0%,#0A1A3A 60%,#070E20 100%)`, boxShadow: '0 30px 80px rgba(0,0,0,0.55)'}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: W, height: HEAD, overflow: 'hidden'}}>
          <Flag t={t} />
          <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(40,10,24,0.74), rgba(20,8,20,0.84))'}} />
          <div style={{position: 'absolute', left: 50, top: 40, fontFamily: EN, fontSize: 36, color: '#E8E2E6'}}>· {year} ·</div>
          <div style={{position: 'absolute', right: 50, top: 40, fontFamily: EN, fontSize: 36, color: '#E8E2E6'}}>· {year} ·</div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 58, textAlign: 'center', fontFamily: DISP, fontSize: 84, letterSpacing: 8, color: '#F2EEF0'}}>{title}</div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 162, textAlign: 'center', fontFamily: CJK, fontSize: 30, color: '#D9D2D6'}}>{sub}</div>
        </div>
        <div style={{position: 'absolute', left: 0, right: 0, top: HEAD, height: 2, background: T.goldLine}} />
        {cur >= 0 && <div style={{position: 'absolute', left: 60, width: W - 120, top: HEAD + 40 + hlY, height: ROWH - 16, borderRadius: 14, border: '2px solid rgba(232,226,150,0.8)', background: 'linear-gradient(90deg, rgba(20,70,160,0.9), rgba(20,120,140,0.75))', opacity: k(rows[0].at, 0.4)}} />}
        {rows.map((r, i) => {
          const a = k(r.at, 0.5), pre = k(preAt + i * 0.25, 0.5), y = HEAD + 40 + i * ROWH;
          return (
            <React.Fragment key={r.name}>
              <div style={{position: 'absolute', left: 0, width: W, top: y, height: ROWH - 16, opacity: pre, transform: `translateY(${(1 - pre) * 24}px)`, display: 'flex', alignItems: 'center'}}>
                <div style={{width: 560, textAlign: 'center', fontFamily: CJK, fontWeight: 500, fontSize: 60, color: a > 0.5 ? T.ink : T.dim}}>{r.name}</div>
                <div style={{height: 60, borderLeft: '4px dotted rgba(255,255,255,0.35)'}} />
                {a < 1 && <div style={{position: 'absolute', left: 676, fontFamily: NUMF, fontWeight: 800, fontSize: 110, color: 'rgba(246,239,160,0.25)', opacity: 1 - a}}>?</div>}
                <div style={{marginLeft: 110, opacity: a, transform: `scale(${1.12 - 0.12 * a})`, transformOrigin: 'left center', fontFamily: r.unit ? NUMF : DISP, fontWeight: r.unit ? 800 : 400, fontSize: r.unit ? 120 : 110, color: T.yel, lineHeight: 1, textShadow: SH}}>{r.v}</div>
                {r.unit && <div style={{marginLeft: 20, opacity: a, fontFamily: CJK, fontSize: 48, color: T.ink}}>{r.unit}</div>}
              </div>
              {i < rows.length - 1 && <div style={{position: 'absolute', left: 60, width: W - 120, top: y + ROWH - 8, borderTop: '3px dashed rgba(255,255,255,0.3)', opacity: pre}} />}
            </React.Fragment>
          );
        })}
      </div>
    </Bg>
  );
};

// ---------- 实拍 + 标签 + 九宫格大字 ----------
export const CrowdChips: React.FC<{start: number; end: number; clip: string; introAt: number; intro: string; headAt: number; head: [string, string]; chips: {t: string; at: number}[]; finale: string; finaleAt: number}> = (p) => {
  const {t, k} = useAbs(p.start);
  const grid = k(p.finaleAt, 0.7);
  return (
    <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      {grid < 1 && <AbsoluteFill style={{transform: `scale(${1.06 - 0.06 * (t - p.start) / (p.end - p.start)})`, opacity: 1 - grid}}><Video src={p.clip} /></AbsoluteFill>}
      {grid > 0 && Array.from({length: 9}).map((_, i) => (
        <div key={i} style={{position: 'absolute', left: (i % 3) * 640 + 4, top: Math.floor(i / 3) * 360 + 4, width: 632, height: 352, overflow: 'hidden', opacity: grid, transform: `scale(${1.15 - 0.15 * grid})`}}>
          <Video src={p.clip} style={{filter: 'grayscale(0.85) brightness(0.55)'}} />
        </div>
      ))}
      <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(5,8,20,0.92) 0%, rgba(5,8,20,0.72) 55%, rgba(5,8,20,0.35) 100%)', opacity: 1 - grid * 0.5}} />
      <div style={{position: 'absolute', left: 96, top: 120, opacity: 1 - grid}}>
        <Rise v={k(p.introAt)}><div style={{fontFamily: CJK, fontSize: 40, color: T.sub}}>{p.intro}</div></Rise>
        <Rise v={k(p.headAt, 0.6)} style={{marginTop: 10}}><div style={{fontFamily: DISP, fontSize: 130, color: T.ink, letterSpacing: 6}}>{p.head[0]}<span style={{color: T.yel}}>{p.head[1]}</span></div></Rise>
        <div style={{display: 'flex', gap: 28, marginTop: 60}}>{p.chips.map((c, i) => <Chip key={i} v={k(c.at, 0.35)}>{c.t}</Chip>)}</div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 330, textAlign: 'center', opacity: grid, transform: `scale(${1.2 - 0.2 * grid})`}}>
        <div style={{fontFamily: DISP, fontSize: 230, color: T.yel, letterSpacing: 20, textShadow: '8px 10px 0 rgba(5,10,30,0.95)'}}>{p.finale}</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- 3D 玻璃卡三赛道 ----------
export type Track = {name: string; en: string; clip: string; at: number; kpi: string; kat: number};
export const Tracks3D: React.FC<{start: number; titleAt: number; title: [string, string]; tracks: Track[]; source?: string}> = ({start, titleAt, title, tracks, source}) => {
  const {t, k} = useAbs(start);
  const active = tracks.reduce((a, r, i) => (t >= r.at ? i : a), -1);
  return (
    <Bg>
      <div style={{position: 'absolute', left: 96, top: 70}}><Rise v={k(titleAt)}><div style={{fontFamily: DISP, fontSize: 92, color: T.ink, letterSpacing: 6}}>{title[0]} <span style={{color: T.yel}}>{title[1]}</span></div></Rise></div>
      <div style={{position: 'absolute', left: 0, top: 230, width: 1920, height: 640, perspective: 2200}}>
        {tracks.map((c, i) => {
          const a = k(c.at, 0.7), on = active === i;
          return (
            <div key={i} style={{position: 'absolute', left: 150 + i * 570, top: 0, width: 500}}>
              <div style={{width: 500, height: 420, borderRadius: 24, overflow: 'hidden', transform: `rotateY(${14 - (1 - a) * 30}deg) translateY(${(1 - a) * 120}px)`, opacity: a, border: `3px solid rgba(255,255,255,${on ? 0.9 : 0.5})`, boxShadow: on ? '0 0 40px rgba(255,255,255,0.45)' : '0 0 18px rgba(255,255,255,0.15)', filter: active > i ? 'brightness(0.55) saturate(0.6)' : 'none', position: 'relative'}}>
                <Video src={c.clip} />
                <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(255,255,255,0.12), rgba(5,10,30,0.15) 45%, rgba(5,10,30,0.85))'}} />
                <div style={{position: 'absolute', inset: 12, border: '2px dashed rgba(255,255,255,0.3)', borderRadius: 16}} />
                <div style={{position: 'absolute', right: 30, bottom: 70, fontFamily: DISP, fontSize: 92, color: '#fff', textShadow: '0 0 14px rgba(150,220,255,0.8)'}}>{c.name}</div>
                <div style={{position: 'absolute', right: 30, bottom: 26, fontFamily: EN, fontWeight: 600, fontSize: 34, letterSpacing: 4, color: '#fff'}}>{c.en}</div>
              </div>
              <div style={{marginTop: 40, opacity: k(c.kat, 0.5)}}>
                <div style={{height: 4, width: 500 * k(c.kat, 0.6), background: T.gold}} />
                <div style={{marginTop: 18, fontFamily: CJK, fontSize: 26, color: T.sub}}>考核重点</div>
                <div style={{marginTop: 4, fontFamily: CJK, fontWeight: 900, fontSize: 52, color: T.yel}}>{c.kpi}</div>
              </div>
            </div>
          );
        })}
      </div>
      {source && <Source v={k(tracks[0].kat)}>{source}</Source>}
    </Bg>
  );
};

// ---------- 翻牌对比（含数字人小窗） ----------
const Pyramid: React.FC = () => (<svg width={300} height={190} viewBox="0 0 300 190"><path d="M150 10 L290 180 L10 180 Z" fill="none" stroke={T.yel} strokeWidth={8} strokeLinejoin="round" /><path d="M95 115 L205 115 M60 150 L240 150" stroke={T.yel} strokeWidth={5} /></svg>);
const Five: React.FC = () => (<svg width={340} height={190} viewBox="0 0 340 190"><path d="M10 180 L45 70 L80 140 L115 30 L150 130 L185 20 L220 130 L255 40 L290 140 L330 80 L330 180 Z" fill="none" stroke={T.yel} strokeWidth={8} strokeLinejoin="round" /></svg>);
const FlipCard: React.FC<{x: number; title: string; en: string; c: [string, string]; dim: number; flip: number; word: string; icon: React.ReactNode}> = ({x, title, en, c, dim, flip, word, icon}) => (
  <div style={{position: 'absolute', left: x, top: 330, width: 600, height: 520, borderRadius: 14, background: `linear-gradient(160deg, ${c[0]}, ${c[1]})`, boxShadow: '0 24px 50px rgba(0,0,0,0.5)', overflow: 'hidden', filter: `grayscale(${dim}) brightness(${1 - dim * 0.45})`, opacity: 1 - dim * 0.3}}>
    <div style={{position: 'absolute', left: 30, right: 30, top: 100, bottom: 30, border: '1.5px solid rgba(255,255,255,0.22)', borderRadius: 10}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 20, textAlign: 'center', fontFamily: CJK, fontSize: 26, letterSpacing: 6, color: 'rgba(225,230,245,0.8)'}}>高校结构</div>
    <div style={{position: 'absolute', left: '50%', top: 56, transform: 'translateX(-50%)', padding: '0 28px', background: c[0], fontFamily: DISP, fontSize: 70, letterSpacing: 10, color: T.ink, whiteSpace: 'nowrap'}}>{title}</div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 160, height: 300, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <div style={{position: 'absolute', opacity: 1 - flip, transform: `scale(${1 + flip * 0.1})`, fontFamily: NUMF, fontWeight: 800, fontSize: 240, color: T.yel, textShadow: '5px 6px 0 #1A1440'}}>?</div>
      <div style={{position: 'absolute', opacity: flip, transform: `scale(${1.12 - flip * 0.12})`, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10}}>{icon}<div style={{fontFamily: DISP, fontSize: 96, color: T.yel, letterSpacing: 8, textShadow: '5px 6px 0 #1A1440'}}>{word}</div></div>
    </div>
    <div style={{position: 'absolute', left: '50%', bottom: 18, transform: 'translateX(-50%)', padding: '0 22px', background: c[1], fontFamily: EN, fontWeight: 600, fontSize: 20, letterSpacing: 4, color: T.ink, whiteSpace: 'nowrap'}}>{en}</div>
  </div>
);
export const FlipPair: React.FC<{start: number; leftFlip: number; rightFlip: number; backAt: number; pipClip?: string; pipFrom?: number}> = ({start, leftFlip, rightFlip, backAt, pipClip, pipFrom = 0}) => {
  const {k} = useAbs(start);
  const inL = k(leftFlip - 0.6, 0.7), toR = k((leftFlip + rightFlip) / 2, 0.7), back = k(backAt, 0.5);
  const focus = Math.min(inL, 1 - back), side = interpolate(toR, [0, 1], [1, -1]);
  const dimR = focus * Math.max(side, 0), dimL = focus * Math.max(-side, 0);
  const pip = k(start + 0.15, 0.4);
  return (
    <Bg>
      <div style={{position: 'absolute', inset: 0, perspective: 1800}}>
        <div style={{position: 'absolute', inset: 0, transform: `scale(${1 + 0.08 * focus}) rotateX(${5 * focus}deg) rotateY(${-9 * side * focus}deg)`}}>
          <div style={{position: 'absolute', left: 420, top: 120, width: 1400, height: 1080 - 120 - SUBZ - 10, borderRadius: 22, border: '2.5px solid rgba(217,190,120,0.65)', background: 'linear-gradient(180deg, #13224A, #0B1630)', boxShadow: '0 30px 80px rgba(0,0,0,0.5)', opacity: k(start, 0.4)}}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 26, textAlign: 'center', fontFamily: CJK, fontSize: 28, letterSpacing: 6, color: T.sub}}>用教育部的说法</div>
            <div style={{position: 'absolute', left: 0, right: 0, top: 66, textAlign: 'center', fontFamily: DISP, fontSize: 80, letterSpacing: 14, color: T.ink}}>高校结构怎么变</div>
          </div>
          <div style={{opacity: k(start + 0.3, 0.5)}}>
            <FlipCard x={490} title="过去" en="BEFORE" c={['#2A2A70', '#1C1D58']} dim={dimL} flip={k(leftFlip, 0.45)} word="金字塔" icon={<Pyramid />} />
            <div style={{position: 'absolute', left: 1105, top: 560, fontFamily: NUMF, fontWeight: 800, fontSize: 80, color: T.gold}}>→</div>
            <FlipCard x={1160} title="以后" en="AFTER" c={['#5A1C33', '#421528']} dim={dimR} flip={k(rightFlip, 0.45)} word="五指山" icon={<Five />} />
          </div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 60, top: 140, width: 300, height: 400, borderRadius: 18, overflow: 'hidden', border: `4px solid ${T.gold}`, boxShadow: '0 20px 50px rgba(0,0,0,0.6)', opacity: pip, transform: `translateY(${(1 - pip) * 30}px)`}}>
        {pipClip ? <Video src={pipClip} from={pipFrom} style={{objectPosition: '50% 35%'}} /> : <Img src={staticFile('presenter.png')} style={{width: 711, height: 400, marginLeft: -206, objectFit: 'cover'}} />}
      </div>
    </Bg>
  );
};

// ---------- AI × 赛道卡：实拍玻璃卡 + 角色 + 大数字 + 标签 ----------
export const TrackAI: React.FC<{start: number; idx: string; track: string; clips: string[]; role: string; roleAt: number; bigLabel?: string; big?: string; bigUnit?: string; bigAt?: number; bigCaption?: string; chips: {t: string; at: number}[]; chipsTitle?: string; finale?: {t: string; at: number}; source?: string}> = (p) => {
  const {t, k} = useAbs(p.start);
  const n = p.clips.length;
  return (
    <Bg>
      <div style={{position: 'absolute', left: 96, top: 70, display: 'flex', alignItems: 'baseline', gap: 26}}>
        <Rise v={k(p.start + 0.05)}><div style={{fontFamily: NUMF, fontWeight: 800, fontSize: 60, color: T.gold}}>{p.idx}</div></Rise>
        <Rise v={k(p.start + 0.1)}><div style={{fontFamily: DISP, fontSize: 92, color: T.ink, letterSpacing: 6}}>{p.track} <span style={{color: T.sub, fontSize: 60}}>×</span> <span style={{color: T.yel}}>AI</span></div></Rise>
      </div>
      <div style={{position: 'absolute', left: 96, top: 230, width: 860, height: 560, perspective: 1800}}>
        {p.clips.map((c, i) => {
          const a = k(p.start + 0.1 + i * 0.25, 0.7);
          const w = n === 1 ? 860 : 860 / n - 16;
          return (
            <div key={i} style={{position: 'absolute', left: i * (w + 16), top: 0, width: w, height: 560, borderRadius: 22, overflow: 'hidden', border: '3px solid rgba(255,255,255,0.8)', boxShadow: '0 0 34px rgba(255,255,255,0.3)', transform: `rotateY(${10 - (1 - a) * 20}deg) translateY(${(1 - a) * 80}px)`, opacity: a}}>
              <Video src={c} />
              <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(255,255,255,0.08), rgba(5,10,30,0.1) 50%, rgba(5,10,30,0.75))'}} />
              <div style={{position: 'absolute', inset: 12, border: '2px dashed rgba(255,255,255,0.28)', borderRadius: 14}} />
            </div>
          );
        })}
        <div style={{position: 'absolute', left: 36, bottom: 30, opacity: k(p.roleAt, 0.5)}}>
          <Rise v={k(p.roleAt, 0.5)}><div style={{fontFamily: DISP, fontSize: 70, color: '#fff', textShadow: '0 4px 18px rgba(0,0,0,0.8)', letterSpacing: 4}}>{p.role}</div></Rise>
        </div>
      </div>
      <div style={{position: 'absolute', left: 1030, top: 230, width: 800}}>
        {p.big && (
          <>
            <Rise v={k((p.bigAt ?? 0) - 0.2)}><div style={{fontFamily: CJK, fontSize: 34, color: T.sub}}>{p.bigLabel}</div></Rise>
            <div style={{fontFamily: NUMF, fontWeight: 800, fontSize: 190, lineHeight: 1.05, color: T.yel, textShadow: SH, opacity: k(p.bigAt ?? 0, 0.4), transform: `scale(${1.1 - 0.1 * k(p.bigAt ?? 0, 0.4)})`, transformOrigin: 'left center'}}>{p.big}<span style={{fontFamily: CJK, fontSize: 64, color: T.ink, marginLeft: 12}}>{p.bigUnit}</span></div>
            <Rise v={k((p.bigAt ?? 0) + 0.6)}><div style={{fontFamily: CJK, fontWeight: 700, fontSize: 40, color: T.ink}}>{p.bigCaption}</div></Rise>
          </>
        )}
        {p.chipsTitle && <Rise v={k(p.chips[0]?.at - 0.3)} style={{marginTop: p.big ? 40 : 0}}><div style={{fontFamily: CJK, fontSize: 32, color: T.sub}}>{p.chipsTitle}</div></Rise>}
        <div style={{display: 'flex', flexWrap: 'wrap', gap: 20, marginTop: 20}}>{p.chips.map((c, i) => <Chip key={i} v={k(c.at, 0.35)} size={44}>{c.t}</Chip>)}</div>
        {p.finale && <div style={{marginTop: 36, opacity: k(p.finale.at, 0.35), transform: `scale(${1.3 - 0.3 * k(p.finale.at, 0.35)}) rotate(-3deg)`, transformOrigin: 'left center', display: 'inline-block', border: `4px solid ${T.yel}`, borderRadius: 12, padding: '10px 26px', fontFamily: DISP, fontSize: 64, color: T.yel, letterSpacing: 6}}>{p.finale.t}</div>}
      </div>
      {p.source && <Source v={k(p.start + 0.5)}>{p.source}</Source>}
    </Bg>
  );
};

// ---------- 引文卡：文件原句 + 高亮 ----------
export const QuoteDoc: React.FC<{start: number; header: string; headerAt: number; parts: {t: string; hl?: boolean}[]; quoteAt: number; hlAt: number; source: string}> = (p) => {
  const {k} = useAbs(p.start);
  const hl = k(p.hlAt, 0.9);
  return (
    <Bg>
      <div style={{position: 'absolute', left: 96, top: 90}}><Rise v={k(p.headerAt)}><div style={{fontFamily: DISP, fontSize: 88, color: T.ink, letterSpacing: 8}}>{p.header}</div></Rise></div>
      <div style={{position: 'absolute', left: 220, top: 270, width: 1480, height: 520, background: '#F4F1EA', borderRadius: 8, boxShadow: '0 40px 90px rgba(0,0,0,0.6)', padding: '70px 90px', boxSizing: 'border-box', opacity: k(p.quoteAt, 0.5), transform: `translateY(${(1 - k(p.quoteAt, 0.7)) * 60}px)`}}>
        <div style={{height: 6, width: 120, background: '#B8322A', marginBottom: 40}} />
        <div style={{fontFamily: CJK, fontWeight: 900, fontSize: 72, lineHeight: 1.55, color: '#1B1B22'}}>
          “{p.parts.map((x, i) => x.hl ? <span key={i} style={{backgroundImage: 'linear-gradient(rgba(240,190,40,0.75),rgba(240,190,40,0.75))', backgroundRepeat: 'no-repeat', backgroundPosition: 'left 85%', backgroundSize: `${hl * 100}% 42%`}}>{x.t}</span> : <span key={i}>{x.t}</span>)}”
        </div>
      </div>
      <Source v={k(p.quoteAt + 0.4)}>{p.source}</Source>
    </Bg>
  );
};

// ---------- 流程卡：定位 → 评价 → 资源 ----------
export const FlowCard: React.FC<{start: number; titleAt: number; title: [string, string]; nodes: {t: string; at: number}[]; outs: {t: string; at: number}[]; linkAt: number; source: string}> = (p) => {
  const {k} = useAbs(p.start);
  const node = (x: number, y: number, txt: string, v: number, gold = false) => (
    <div style={{position: 'absolute', left: x, top: y, width: 380, height: 150, borderRadius: 16, border: `3px solid ${gold ? T.yel : T.goldLine}`, background: gold ? 'linear-gradient(90deg, rgba(20,70,160,0.95), rgba(20,120,140,0.85))' : 'rgba(18,41,92,0.85)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: DISP, fontSize: 62, color: gold ? T.yel : T.ink, letterSpacing: 6, opacity: v, transform: `scale(${1.15 - 0.15 * v})`, boxShadow: '0 16px 40px rgba(0,0,0,0.45)'}}>{txt}</div>
  );
  const lv = k(p.linkAt, 0.8);
  return (
    <Bg>
      <div style={{position: 'absolute', left: 96, top: 80}}><Rise v={k(p.titleAt)}><div style={{fontFamily: DISP, fontSize: 88, color: T.ink, letterSpacing: 6}}>{p.title[0]}<span style={{color: T.yel}}>{p.title[1]}</span></div></Rise></div>
      {node(120, 420, p.nodes[0].t, k(p.nodes[0].at))}
      <div style={{position: 'absolute', left: 520, top: 490, width: 120 * k(p.nodes[1].at, 0.5), height: 6, background: T.gold}} />
      {node(660, 420, p.nodes[1].t, k(p.nodes[1].at))}
      <svg style={{position: 'absolute', left: 0, top: 0}} width={1920} height={1080}>
        {p.outs.map((o, i) => {
          const y = 280 + i * 200 + 75;
          return <path key={i} d={`M 1040 495 C 1120 495, 1120 ${y}, 1200 ${y}`} fill="none" stroke={lv > 0 ? T.yel : T.gold} strokeWidth={5} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k(o.at - 0.2, 0.5)} />;
        })}
      </svg>
      {p.outs.map((o, i) => node(1220, 280 + i * 200, o.t, k(o.at), lv > 0.5))}
      <Source v={k(p.titleAt + 1.2)}>{p.source}</Source>
    </Bg>
  );
};

// ---------- 实拍全屏 + 大字 ----------
export const FullBleed: React.FC<{start: number; clip: string; small: string; smallAt: number; big: string; bigAt: number; gold: string; goldAt: number}> = (p) => {
  const {t, k} = useAbs(p.start);
  return (
    <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: `scale(${1 + (t - p.start) * 0.012})`}}><Video src={p.clip} /></AbsoluteFill>
      <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(5,8,20,0.88) 0%, rgba(5,8,20,0.55) 45%, rgba(5,8,20,0) 75%)'}} />
      <div style={{position: 'absolute', left: 96, top: 200}}>
        <Rise v={k(p.smallAt)}><div style={{fontFamily: CJK, fontSize: 44, color: T.sub}}>{p.small}</div></Rise>
        <Rise v={k(p.bigAt, 0.6)} style={{marginTop: 20}}><div style={{fontFamily: DISP, fontSize: 120, color: T.ink, letterSpacing: 6}}>{p.big}</div></Rise>
        <Rise v={k(p.goldAt, 0.6)}><div style={{fontFamily: DISP, fontSize: 170, color: T.yel, letterSpacing: 10, textShadow: SH}}>{p.gold}</div></Rise>
      </div>
    </AbsoluteFill>
  );
};

// ---------- 怎么选 ----------
export const Choose: React.FC<{start: number; picks: {cond: string; type: string; at: number}[]; stamp: string; stampAt: number}> = ({start, picks, stamp, stampAt}) => {
  const {t, k} = useAbs(start);
  const W = 1500, H = 1080 - 80 - SUBZ - 20;
  return (
    <Bg>
      <div style={{position: 'absolute', left: 210, top: 80, width: W, height: H, borderRadius: 26, overflow: 'hidden', opacity: k(start, 0.4), border: '3px solid rgba(120,200,255,0.5)', background: 'linear-gradient(180deg,#0B2C66,#082456 60%,#061E48)', boxShadow: '0 0 40px rgba(60,140,255,0.25)'}}>
        {Array.from({length: 50}).map((_, i) => {
          const y = random(`y${i}`) * H, len = 30 + random(`l${i}`) * 160, sp = 80 + random(`s${i}`) * 240;
          const x = ((random(`x${i}`) * (W + 300) - (t - start) * sp) % (W + 300) + W + 300) % (W + 300) - 150;
          return <div key={i} style={{position: 'absolute', left: x, top: y, width: len, height: 5 + random(`h${i}`) * 4, borderRadius: 4, background: `rgba(90,220,255,${0.08 + random(`o${i}`) * 0.25})`}} />;
        })}
        <div style={{position: 'absolute', left: 90, top: 70}}>
          <div style={{fontFamily: EN, fontStyle: 'italic', fontWeight: 600, fontSize: 32, letterSpacing: 8, color: '#BFEFF6'}}>HOW TO CHOOSE</div>
          <div style={{fontFamily: DISP, fontSize: 130, letterSpacing: 12, color: T.ink, lineHeight: 1.15}}>怎么选</div>
        </div>
        {picks.map((p, i) => {
          const a = k(p.at, 0.45), last = i === picks.length - 1;
          return (
            <div key={i} style={{position: 'absolute', left: 90, top: 330 + i * 150, display: 'flex', alignItems: 'center', gap: 40, opacity: a, transform: `translateX(${(1 - a) * -40}px)`}}>
              <div style={{width: 560, padding: '18px 0', textAlign: 'center', borderRadius: 16, background: 'linear-gradient(180deg,#5EF0D8,#22B8C8)', fontFamily: CJK, fontWeight: 700, fontSize: 50, color: '#fff', textShadow: '0 2px 6px rgba(0,60,80,0.45)'}}>{p.cond}</div>
              <div style={{fontFamily: NUMF, fontWeight: 800, fontSize: 64, color: T.gold}}>→</div>
              <div style={{fontFamily: DISP, fontSize: 96, color: T.yel, letterSpacing: 6, textShadow: SH}}>{p.type}</div>
              {last && <div style={{marginLeft: 20, padding: '8px 22px', border: `3px solid ${T.yel}`, borderRadius: 10, fontFamily: CJK, fontWeight: 900, fontSize: 40, color: T.yel, opacity: k(stampAt, 0.4), transform: `rotate(-6deg) scale(${1.3 - 0.3 * k(stampAt, 0.4)})`}}>{stamp}</div>}
            </div>
          );
        })}
      </div>
    </Bg>
  );
};

// ---------- 汇聚：三条赛道汇向一个能力 ----------
export const Converge: React.FC<{start: number; titleAt: number; title: string; labels: string[]; centerAt: number; center: string}> = (p) => {
  const {t, k} = useAbs(p.start);
  const cv = k(p.centerAt, 0.6);
  const pulse = 1 + 0.03 * Math.sin((t - p.centerAt) * 4) * cv;
  return (
    <Bg>
      <div style={{position: 'absolute', left: 96, top: 80}}><Rise v={k(p.titleAt)}><div style={{fontFamily: DISP, fontSize: 84, color: T.ink, letterSpacing: 6}}>{p.title}</div></Rise></div>
      <svg style={{position: 'absolute', left: 0, top: 0}} width={1920} height={1080}>
        {p.labels.map((_, i) => {
          const y = 300 + i * 190;
          return <path key={i} d={`M 520 ${y} C 900 ${y}, 980 500, 1230 500`} fill="none" stroke={i === 1 ? T.gold : T.ink} strokeWidth={6} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k(p.titleAt + 0.4 + i * 0.25, 1.2)} opacity={0.85} />;
        })}
      </svg>
      {p.labels.map((l, i) => (
        <div key={l} style={{position: 'absolute', left: 96, top: 300 + i * 190 - 50, width: 400, textAlign: 'right', opacity: k(p.titleAt + 0.2 + i * 0.25)}}><span style={{fontFamily: DISP, fontSize: 76, color: T.ink, letterSpacing: 6}}>{l}</span></div>
      ))}
      <div style={{position: 'absolute', left: 1240, top: 360, width: 560, height: 280, borderRadius: 24, border: `4px solid ${T.yel}`, background: 'linear-gradient(135deg, rgba(20,70,160,0.95), rgba(20,120,140,0.85))', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: cv, transform: `scale(${(1.2 - 0.2 * cv) * pulse})`, boxShadow: `0 0 ${60 * cv}px rgba(246,239,160,0.35)`}}>
        <div style={{fontFamily: DISP, fontSize: 130, color: T.yel, letterSpacing: 8, textShadow: SH}}>{p.center}</div>
      </div>
    </Bg>
  );
};

// ---------- 路线图：赛道之间可衔接、可转轨 ----------
export const RouteMap: React.FC<{start: number; titleAt: number; labels: string[]; links: {t: string; at: number}[]; textAt: number; text: [string, string]}> = (p) => {
  const {k} = useAbs(p.start);
  const ys = [330, 520, 710], x0 = 520, x1 = 1780;
  return (
    <Bg>
      <div style={{position: 'absolute', left: 96, top: 80}}><Rise v={k(p.titleAt)}><div style={{fontFamily: DISP, fontSize: 84, color: T.ink, letterSpacing: 6}}>成长通道：<span style={{color: T.yel}}>能衔接 · 可转轨</span></div></Rise></div>
      {ys.map((y, i) => (
        <React.Fragment key={i}>
          <div style={{position: 'absolute', left: 96, top: y - 46, width: 380, textAlign: 'right', fontFamily: DISP, fontSize: 64, color: T.ink, opacity: k(p.titleAt + 0.2 + i * 0.2)}}>{p.labels[i]}</div>
          <div style={{position: 'absolute', left: x0, top: y - 4, width: (x1 - x0) * k(p.titleAt + 0.3 + i * 0.2, 1.0), height: 8, background: i === 1 ? T.gold : T.ink, borderRadius: 4}} />
        </React.Fragment>
      ))}
      <svg style={{position: 'absolute', left: 0, top: 0}} width={1920} height={1080}>
        {[[0, 1, 820], [1, 2, 1100], [2, 1, 1380], [1, 0, 1600]].map(([a, b, x], i) => {
          const l = p.links[i % p.links.length];
          return <path key={i} d={`M ${x} ${ys[a]} C ${x + 80} ${ys[a]}, ${x + 40} ${ys[b]}, ${x + 120} ${ys[b]}`} fill="none" stroke={T.yel} strokeWidth={5} strokeDasharray="14 10" opacity={k(l.at + Math.floor(i / 2) * 0.3, 0.6)} />;
        })}
      </svg>
      <div style={{position: 'absolute', left: 520, top: 790, display: 'flex', alignItems: 'baseline', gap: 26}}>
        <Rise v={k(p.textAt)}><div style={{fontFamily: CJK, fontWeight: 700, fontSize: 50, color: T.ink}}>{p.text[0]}</div></Rise>
        <Rise v={k(p.textAt + 0.9)}><div style={{fontFamily: DISP, fontSize: 70, color: T.yel, textShadow: SH}}>{p.text[1]}</div></Rise>
      </div>
    </Bg>
  );
};

export const Seq: React.FC<{a: number; b: number; children: React.ReactNode}> = ({a, b, children}) => (
  <Sequence from={Math.round(a * FPS)} durationInFrames={Math.round((b - a) * FPS)}>{children}</Sequence>
);

// 数字人画面：mp4 用视频，png/jpg 用静帧占位（真数字人到了直接换文件名）
export const Media: React.FC<{src: string; from?: number; style?: React.CSSProperties}> = ({src, from = 0, style}) =>
  /\.(png|jpe?g)$/i.test(src)
    ? <Img src={staticFile(src)} style={{objectFit: 'cover', ...style}} />
    : <OffthreadVideo src={staticFile(src)} startFrom={from} muted style={style} />;
