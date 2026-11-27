// 高校分类改革 · 图鉴版样片 0–55.3 秒
// 配音 vo_full.mp3 与数字人 D1/D2/D3 沿用；画面全部按「剪辑手法图鉴」新做
// 主图 = 赛道透视图：三条赛道（5.2 秒）→ 千校挤一条（46.3 秒）→ 一条分成三条（53.9 秒）
import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile} from 'remotion';
import {Seq, FPS, useAbs, Rise, T, CJK, DISP, NUMF, EN, SUBZ} from '../components/base';
import {ARollWindow} from '../components/extra';
import {PipCircle, PunchIn, SideCards, ChapterTag} from '../components/aroll';
import {Foot, BigNum} from '../components/broll';

export const EDU2_END = 55.3;
export const EDU2_FRAMES = Math.round(EDU2_END * FPS);
const SH = '6px 7px 0 rgba(5,10,30,0.92)';
const LANES = [
  {l: '研究型', c: '#3A5BE0', g: 'rgba(90,130,255,0.75)'},
  {l: '应用型', c: '#8A4FE0', g: 'rgba(170,110,255,0.75)'},
  {l: '技能型', c: '#E0455A', g: 'rgba(255,90,110,0.75)'},
];
// 数字人片段在配音里的起点
const D = {D1: 0, D2: 21.43, D3: 52.72};
const fr = (t: number, a: number) => Math.max(0, Math.round((t - a) * FPS));

// ================= 主图：赛道透视 =================
const VX = 960, VY = 330, BOT = 1080;
const px = (xb: number, y: number) => VX + (xb - VX) * (y - VY) / (BOT - VY); // 底边 x=xb 的直线在高度 y 处的 x
const lanePoly = (xa: number, xb: number, yTop: number) => `${xa},${BOT} ${xb},${BOT} ${px(xb, yTop)},${yTop} ${px(xa, yTop)},${yTop}`;
const Ground: React.FC = () => (
  <AbsoluteFill style={{background: `linear-gradient(180deg, #050913 0%, #0B1638 ${VY / 10.8}%, #0A1430 100%)`}}>
    <div style={{position: 'absolute', left: 0, right: 0, top: VY - 140, height: 280, background: 'radial-gradient(ellipse at 50% 50%, rgba(232,196,104,0.22), transparent 65%)'}} />
    <svg width={1920} height={1080} style={{position: 'absolute'}}>
      {Array.from({length: 13}).map((_, i) => { const y = VY + Math.pow(i / 12, 1.8) * (BOT - VY); return <line key={i} x1={0} x2={1920} y1={y} y2={y} stroke="rgba(150,170,220,0.08)" strokeWidth={1.5} />; })}
      {Array.from({length: 17}).map((_, i) => { const xb = -1600 + i * 320; return <line key={i} x1={xb} y1={BOT} x2={VX} y2={VY} stroke="rgba(150,170,220,0.06)" strokeWidth={1.5} />; })}
    </svg>
  </AbsoluteFill>
);

// 三条赛道
const ThreeLanes: React.FC<{start: number; at: number}> = ({start, at}) => {
  const {k} = useAbs(start);
  const xs = [[300, 760], [760, 1160], [1160, 1620]];
  return (
    <AbsoluteFill>
      <Ground />
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        {xs.map(([a, b], i) => {
          const g = k(at + i * 0.18, 0.7);
          const yTop = BOT - (BOT - (VY + 40)) * g;
          return <polygon key={i} points={lanePoly(a + 6, b - 6, yTop)} fill={LANES[i].c} opacity={0.82} style={{filter: `drop-shadow(0 0 18px ${LANES[i].g})`}} />;
        })}
        {[300, 760, 1160, 1620].map((x, i) => <line key={i} x1={x} y1={BOT} x2={px(x, VY + 40)} y2={VY + 40} stroke="#F2F0EA" strokeWidth={4} opacity={k(at, 0.5) * 0.7} strokeDasharray="26 20" />)}
      </svg>
      {xs.map(([a, b], i) => {
        const v = k(at + 0.3 + i * 0.18, 0.4);
        const y = 760, cx = px((a + b) / 2, y);
        return <div key={i} style={{position: 'absolute', left: cx - 120, top: y - 50, width: 240, textAlign: 'center', opacity: v, transform: `translateY(${(1 - v) * 30}px)`}}>
          <span style={{display: 'inline-block', padding: '10px 26px', borderRadius: 12, background: 'rgba(5,10,30,0.82)', border: `3px solid ${LANES[i].c}`, fontFamily: DISP, fontSize: 52, color: '#fff', letterSpacing: 4}}>{LANES[i].l}</span>
        </div>;
      })}
    </AbsoluteFill>
  );
};

// 千校挤一条赛道
const OneLane: React.FC<{start: number}> = ({start}) => {
  const {t, k} = useAbs(start);
  const lane = k(46.35, 0.7);
  const yTop = BOT - (BOT - (VY + 30)) * lane;
  const rows: {y: number; n: number}[] = [];
  for (let r = 0; r < 9; r++) { const y = VY + 50 + Math.pow(r / 8, 1.5) * (BOT - VY - 140); rows.push({y, n: 7}); }
  const tags = [{s: '冲博士点', at: 49.4}, {s: '拼论文', at: 50.05}, {s: '拼人才帽子', at: 50.55}];
  const stamp = k(51.4, 0.3);
  return (
    <AbsoluteFill>
      <Ground />
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <polygon points={lanePoly(620, 1300, yTop)} fill="#4A5068" opacity={0.85} />
        <line x1={620} y1={BOT} x2={px(620, yTop)} y2={yTop} stroke="#F2F0EA" strokeWidth={4} opacity={0.6} />
        <line x1={1300} y1={BOT} x2={px(1300, yTop)} y2={yTop} stroke="#F2F0EA" strokeWidth={4} opacity={0.6} />
      </svg>
      {rows.map((r, ri) => {
        const s = (r.y - VY) / (BOT - VY);
        const xa = px(640, r.y), xb = px(1280, r.y);
        const sz = 22 + 74 * s;
        const v = k(47.5 + (8 - ri) * 0.2, 0.35); // 由远到近一排排挤进来
        return Array.from({length: r.n}).map((_, j) => {
          const cx = xa + (xb - xa) * (j + 0.5) / r.n;
          return <div key={`${ri}-${j}`} style={{position: 'absolute', left: cx - sz / 2, top: r.y - sz, width: sz, height: sz, borderRadius: sz * 0.18, opacity: v,
            background: 'linear-gradient(160deg,#2B4FB8,#13286A)', border: `${Math.max(1.5, sz * 0.04)}px solid #E8C468`, display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: DISP, fontSize: sz * 0.55, color: '#E8C468', boxShadow: `0 ${sz * 0.12}px ${sz * 0.25}px rgba(0,0,0,0.5)`}}>校</div>;
        });
      })}
      <div style={{position: 'absolute', left: 0, right: 0, top: 70, display: 'flex', justifyContent: 'center', gap: 28}}>
        {tags.map((g) => { const v = k(g.at, 0.3); return <span key={g.s} style={{opacity: v, transform: `scale(${1.25 - 0.25 * v})`, display: 'inline-block', padding: '12px 30px', borderRadius: 40, background: 'rgba(10,20,50,0.9)', border: '2.5px solid rgba(210,214,224,0.6)', fontFamily: CJK, fontWeight: 700, fontSize: 44, color: '#E4E6EC'}}>{g.s}</span>; })}
      </div>
      <div style={{position: "absolute", left: 0, right: 0, top: 160, textAlign: "center", opacity: stamp}}>
        <span style={{display: 'inline-block', transform: `scale(${1.4 - 0.4 * stamp}) rotate(-5deg)`, border: '7px solid #E5484D', borderRadius: 16, padding: '6px 34px', background: 'rgba(20,8,12,0.75)', fontFamily: DISP, fontSize: 110, letterSpacing: 14, color: '#FF6B70'}}>千校一面</span>
      </div>
    </AbsoluteFill>
  );
};

// 一条分成三条
const SplitLanes: React.FC<{start: number; at: number}> = ({start, at}) => {
  const {k} = useAbs(start);
  const trunkTop = 720;
  const ends = [{x: 520}, {x: 960}, {x: 1400}];
  return (
    <AbsoluteFill>
      <Ground />
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <polygon points={lanePoly(700, 1220, trunkTop)} fill="#4A5068" opacity={0.85} />
        {ends.map((e, i) => {
          const g = k(at + i * 0.15, 0.6);
          const sx = px((700 + 1220) / 2 + (i - 1) * 160, trunkTop);
          return <path key={i} d={`M ${sx} ${trunkTop + 10} C ${sx} ${trunkTop - 160}, ${e.x} ${VY + 220}, ${e.x} ${VY + 60}`} fill="none" stroke={LANES[i].c} strokeWidth={70} strokeLinecap="round"
            pathLength={1} strokeDasharray={1} strokeDashoffset={1 - g} style={{filter: `drop-shadow(0 0 20px ${LANES[i].g})`}} />;
        })}
      </svg>
      {ends.map((e, i) => { const v = k(at + 0.45 + i * 0.15, 0.4); return <div key={i} style={{position: 'absolute', left: e.x - 120, top: VY - 40, width: 240, textAlign: 'center', opacity: v}}>
        <span style={{display: 'inline-block', padding: '10px 26px', borderRadius: 12, background: 'rgba(5,10,30,0.85)', border: `3px solid ${LANES[i].c}`, fontFamily: DISP, fontSize: 50, color: '#fff', letterSpacing: 4}}>{LANES[i].l}</span></div>; })}
      <div style={{position: 'absolute', left: 0, right: 0, top: 70, textAlign: 'center', opacity: k(at - 0.1, 0.4)}}>
        <span style={{fontFamily: DISP, fontSize: 96, letterSpacing: 10, color: T.yel, textShadow: SH}}>不能只有一个赛道</span>
      </div>
    </AbsoluteFill>
  );
};

// ================= 其他镜头 =================
// B1.8 两张数字牌，说到哪张亮哪张（素材底快切）
const TwoTiles: React.FC<{start: number}> = ({start}) => {
  const {t, k} = useAbs(start);
  const a = k(10.95, 0.4), b = k(11.15, 0.4);
  const f1 = k(15.1, 0.4);
  const on2 = k(16.2, 0.45);
  const n = interpolate(t, [17.63, 18.9], [0, 91.1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: (x) => 1 - Math.pow(1 - x, 3)});
  const tile = (x: number, v: number, active: number, no: string, head: string, body: React.ReactNode, foot: string) => (
    <div style={{position: 'absolute', left: x, top: 200, width: 740, height: 560, borderRadius: 20, opacity: v * (0.45 + 0.55 * active), filter: `brightness(${0.6 + 0.4 * active})`,
      transform: `translateY(${(1 - v) * 50}px) scale(${0.94 + 0.06 * active})`, background: 'linear-gradient(160deg, rgba(43,79,184,0.95), rgba(13,30,90,0.96))',
      border: `3px solid ${active > 0.5 ? '#E8C468' : 'rgba(210,214,224,0.4)'}`, boxShadow: active > 0.5 ? '0 0 40px rgba(232,196,104,0.35), 0 30px 70px rgba(0,0,0,0.55)' : '0 30px 70px rgba(0,0,0,0.55)', textAlign: 'center'}}>
      <div style={{position: 'absolute', left: 28, top: 22, width: 64, height: 64, borderRadius: 32, background: '#E8C468', fontFamily: NUMF, fontWeight: 800, fontSize: 38, color: '#0B1638', lineHeight: '64px'}}>{no}</div>
      <div style={{marginTop: 110, fontFamily: CJK, fontWeight: 700, fontSize: 42, color: T.ink, padding: '0 40px'}}>{head}</div>
      <div style={{height: 230, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{body}</div>
      <div style={{fontFamily: CJK, fontSize: 24, color: T.sub}}>{foot}</div>
    </div>
  );
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 60, textAlign: 'center', opacity: k(10.9, 0.35)}}><span style={{fontFamily: DISP, fontSize: 84, letterSpacing: 10, color: T.ink, textShadow: SH}}>你看<span style={{color: T.yel}}>两组数</span></span></div>
      {tile(180, a, 1 - on2, '1', '今年获批新增最多的本科专业',
        <div style={{position: 'relative', width: '100%', height: 200}}>
          <div style={{position: 'absolute', inset: 0, opacity: 1 - f1, fontFamily: NUMF, fontWeight: 800, fontSize: 190, color: '#9AA0AE', lineHeight: '200px'}}>?</div>
          <div style={{position: 'absolute', inset: 0, opacity: f1, transform: `scale(${1.2 - 0.2 * f1})`, fontFamily: DISP, fontSize: 130, color: T.yel, letterSpacing: 8, textShadow: SH, lineHeight: '200px'}}>人工智能</div>
        </div>, '麦可思梳理（不完全统计）')}
      {tile(1000, b, on2, '2', '应届毕业生专题调查',
        <div><div style={{fontFamily: NUMF, fontWeight: 800, fontSize: 150, color: T.yel, textShadow: SH, lineHeight: 1}}>{t >= 17.6 ? n.toFixed(1) : '?'}<span style={{fontSize: 70}}>{t >= 17.6 ? '%' : ''}</span></div>
          <div style={{marginTop: 16, fontFamily: CJK, fontWeight: 700, fontSize: 38, color: T.ink, opacity: k(19.4, 0.4)}}>因为 AI 改了求职计划</div></div>, '中国青年报 · 1333 名应届生')}
    </AbsoluteFill>
  );
};

// B4.1 章节标题
const ChapterTitle: React.FC<{start: number; at: number; no: string; title: string; en: string}> = ({start, at, no, title, en}) => {
  const {k} = useAbs(start);
  const v = k(at, 0.8);
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', paddingBottom: SUBZ}}>
      <div style={{textAlign: 'center', opacity: v, filter: `blur(${(1 - v) * 18}px)`}}>
        <div style={{fontFamily: CJK, fontWeight: 700, fontSize: 40, letterSpacing: 16, color: '#E8C468'}}>{no}</div>
        <div style={{fontFamily: DISP, fontSize: 170, letterSpacing: 18, color: T.ink, textShadow: '0 6px 30px rgba(0,0,0,0.7)', marginTop: 10}}>{title}</div>
        <div style={{fontFamily: EN, fontWeight: 600, fontSize: 26, letterSpacing: 10, color: T.sub, marginTop: 14}}>{en}</div>
      </div>
    </AbsoluteFill>
  );
};

// B2.1 证据卡：文件白卡 3D 飞入
const PolicyCard: React.FC<{start: number}> = ({start}) => {
  const {k} = useAbs(start);
  const v = k(29.95, 0.6);
  const hl = k(31.2, 0.8);
  return (
    <AbsoluteFill style={{perspective: 1800}}>
      <div style={{position: 'absolute', left: 960 - 560, top: 150, width: 1120, height: 560, borderRadius: 10, background: '#FBFAF6', boxShadow: '0 40px 100px rgba(0,0,0,0.6)', opacity: v,
        transform: `translateY(${(1 - v) * 140}px) rotateX(${8 + (1 - v) * 20}deg) rotateY(-7deg)`, padding: '50px 70px', boxSizing: 'border-box', textAlign: 'center'}}>
        <div style={{fontFamily: CJK, fontWeight: 700, fontSize: 40, color: '#C8262D', letterSpacing: 6}}>中共中央办公厅　国务院办公厅</div>
        <div style={{height: 5, background: '#C8262D', margin: '26px 40px 40px'}} />
        <div style={{position: 'relative', display: 'inline-block'}}>
          <div style={{position: 'absolute', left: -10, right: -10, top: '18%', bottom: '8%', background: 'rgba(240,200,60,0.55)', transform: `scaleX(${hl})`, transformOrigin: 'left'}} />
          <div style={{position: 'relative', fontFamily: DISP, fontSize: 86, color: '#14182A', letterSpacing: 4, lineHeight: 1.25}}>关于分类推进<br />高校改革的意见</div>
        </div>
        <div style={{fontFamily: CJK, fontSize: 30, color: '#59607A', marginTop: 30}}>2026 年 9 月 · 新华社公开发布</div>
      </div>
    </AbsoluteFill>
  );
};

// “第一次”大字 + 说明
const FirstTime: React.FC<{start: number}> = ({start}) => {
  const {k} = useAbs(start);
  const v = k(33.9, 0.35);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 230, textAlign: 'center'}}>
      <Rise v={k(33.3)}><div style={{fontFamily: CJK, fontWeight: 700, fontSize: 48, color: T.ink, textShadow: '0 2px 12px rgba(0,0,0,0.8)'}}>专门围绕“高校分类”</div></Rise>
      <div style={{marginTop: 20, opacity: v, transform: `scale(${1.3 - 0.3 * v})`}}><span style={{fontFamily: DISP, fontSize: 200, letterSpacing: 20, color: T.yel, textShadow: SH}}>中央首次</span></div>
      <Rise v={k(35.4)}><div style={{marginTop: 10, display: 'inline-block', padding: '10px 32px', borderRadius: 12, background: 'rgba(232,196,104,0.95)', fontFamily: CJK, fontWeight: 700, fontSize: 44, color: '#0B1638'}}>做顶层设计</div></Rise>
    </div>
  );
};

// B1.4 变体：3D 漂浮白卡进度条（毛入学率 61.3%）
const RateCard: React.FC<{start: number}> = ({start}) => {
  const {t, k} = useAbs(start);
  const v = k(42.3, 0.5);
  const fill = interpolate(t, [42.9, 44.4], [0, 61.3], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: (x) => 1 - Math.pow(1 - x, 3)});
  const stage = k(44.6, 0.4);
  const W = 1280, BX = 90, BW = W - 180;
  const X = (p: number) => BX + BW * p / 100;
  return (
    <AbsoluteFill style={{perspective: 2000}}>
      <div style={{position: 'absolute', left: 960 - W / 2, top: 200, width: W, height: 480, borderRadius: 16, background: '#FBFBF8', boxShadow: '0 50px 120px rgba(0,0,0,0.65)', opacity: v,
        transform: `rotateY(-12deg) rotateX(7deg) translateY(${(1 - v) * 100}px)`}}>
        <div style={{position: 'absolute', left: 50, top: 34, fontFamily: CJK, fontWeight: 700, fontSize: 38, color: '#1A2340'}}>高等教育毛入学率 · 2025 年</div>
        <div style={{position: 'absolute', left: BX, top: 230, width: BW, height: 60, borderRadius: 30, background: '#E9ECF3'}} />
        <div style={{position: 'absolute', left: BX, top: 230, width: BW * fill / 100, height: 60, borderRadius: 30, background: 'linear-gradient(90deg,#5B3CC4,#8A4FE0)'}} />
        {[{p: 15, s: '15% 大众化'}, {p: 50, s: '50% 普及化'}].map((m) => (
          <div key={m.p} style={{position: 'absolute', left: X(m.p) - 2, top: 200, width: 4, height: 120, background: '#1A2340', opacity: 0.6}}>
            <div style={{position: 'absolute', top: 128, left: -100, width: 200, textAlign: 'center', fontFamily: CJK, fontSize: 26, color: '#59607A'}}>{m.s}</div>
          </div>
        ))}
        <div style={{position: 'absolute', left: X(fill) - 120, top: 110, width: 240, textAlign: 'center', fontFamily: NUMF, fontWeight: 800, fontSize: 84, color: '#5B3CC4', opacity: k(42.9, 0.3)}}>{fill.toFixed(1)}%</div>
        <div style={{position: 'absolute', right: 60, top: 360, opacity: stage, transform: `translateY(${(1 - stage) * 20}px) rotate(-4deg)`, padding: '10px 28px', background: '#E5484D', borderRadius: 10, fontFamily: DISP, fontSize: 52, color: '#fff', letterSpacing: 4}}>已进入普及化阶段</div>
      </div>
    </AbsoluteFill>
  );
};

// A4 窗口 + 右侧：主图缩略 + 提醒
const Remind: React.FC<{start: number}> = ({start}) => {
  const {k} = useAbs(start);
  return (
    <ARollWindow start={start} clip="dh16_D2.mp4" clipFrom={fr(start, D.D2)} shrinkAt={start + 0.05} side="left">
      <div style={{position: 'absolute', left: 1180, top: 200, width: 680}}>
        <Rise v={k(25.4)}><div style={{fontFamily: CJK, fontWeight: 700, fontSize: 50, color: T.ink}}>家里有孩子要读大学的</div></Rise>
        <div style={{display: 'flex', gap: 14, marginTop: 30}}>
          {LANES.map((l, i) => <span key={l.l} style={{opacity: k(25.8 + i * 0.12, 0.35), padding: '8px 20px', borderRadius: 10, background: l.c, fontFamily: DISP, fontSize: 40, color: '#fff'}}>{l.l}</span>)}
        </div>
        <div style={{marginTop: 36, opacity: k(26.95, 0.35), transform: `scale(${1.12 - 0.12 * k(26.95, 0.35)})`, transformOrigin: 'left center', display: 'inline-block', padding: '16px 34px', borderRadius: 16, border: `3px solid ${T.gold}`, background: 'rgba(18,41,92,0.92)'}}>
          <div style={{fontFamily: DISP, fontSize: 70, letterSpacing: 6, color: T.yel}}>这几分钟</div>
          <div style={{fontFamily: DISP, fontSize: 70, letterSpacing: 6, color: T.yel}}>建议你看完</div>
        </div>
      </div>
    </ARollWindow>
  );
};

const Line2: React.FC<{start: number; a: string; aAt: number; b?: string; bAt?: number; top?: number}> = ({start, a, aAt, b, bAt, top = 120}) => {
  const {k} = useAbs(start);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top, textAlign: 'center'}}>
      <Rise v={k(aAt)}><div style={{fontFamily: CJK, fontWeight: 700, fontSize: 54, color: T.ink, textShadow: '0 2px 14px rgba(0,0,0,0.85)'}}>{a}</div></Rise>
      {b && <Rise v={k(bAt!, 0.45)}><div style={{fontFamily: DISP, fontSize: 112, letterSpacing: 8, color: T.yel, textShadow: SH, marginTop: 6}}>{b}</div></Rise>}
    </div>
  );
};

export const Edu2: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    {/* A1 全屏口播 */}
    <Seq a={0} b={1.76}><PunchIn start={0} clip="dh16_D1.mp4" small={{text: '我们可能又要见证历史了', at: 0.1}} punchAt={99} word="" /></Seq>
    {/* B1.1 大数字：叠层不动，底下航拍快切 */}
    <Seq a={1.76} b={3.3}><Foot clip="f_aerial1.mp4" /></Seq>
    <Seq a={3.3} b={5.18}><Foot clip="f_aerial3.mp4" /></Seq>
    <Seq a={1.76} b={5.18}><BigNum start={1.76} label="全国普通高校" labelAt={1.85} to={3196} unit="所" at={2.1} caption="要被分成三条赛道" capAt={4.2} top={200} /></Seq>
    {/* 主图第一次：三条赛道 */}
    <Seq a={5.18} b={7.85}><ThreeLanes start={5.18} at={5.25} /><Line2 start={5.18} a="以后选大学" aAt={5.25} b="= 先替孩子选赛道" bAt={6.2} top={70} /></Seq>
    {/* A1 全屏 */}
    <Seq a={7.85} b={9.84}><PunchIn start={7.85} clip="dh16_D1.mp4" clipFrom={fr(7.85, D.D1)} small={{text: '而真正逼着这件事加速的', at: 7.97}} punchAt={99} word="" /></Seq>
    {/* A3 推近 + 花字 */}
    <Seq a={9.84} b={10.87}><PunchIn start={9.84} clip="dh16_D1.mp4" clipFrom={fr(9.84, D.D1)} punchAt={9.84} word="是 AI" /></Seq>
    {/* B1.8 两张数字牌 + 压暗聚焦，底下素材快切 */}
    <Seq a={10.87} b={13.4}><Foot clip="f_lib2.mp4" dim={0.72} /></Seq>
    <Seq a={13.4} b={16.2}><Foot clip="f_ai2.mp4" dim={0.72} /></Seq>
    <Seq a={16.2} b={18.8}><Foot clip="f_crowd1.mp4" dim={0.72} /></Seq>
    <Seq a={18.8} b={21.43}><Foot clip="f_walk3.mp4" dim={0.72} /></Seq>
    <Seq a={10.87} b={21.43}><TwoTiles start={10.87} /></Seq>
    {/* A2 两侧道具卡 */}
    <Seq a={21.43} b={25.3}>
      <SideCards start={21.43} clip="dh16_D2.mp4"
        left={{kicker: '学校还在', title: '老办法\n培养人', at: 21.6, tone: 'gray', mark: 'x'}}
        right={{kicker: 'AI 正在改写', title: '“有用\n的人”', at: 23.0, tone: 'gold'}} dimLeftAt={23.35} />
    </Seq>
    {/* A4 人缩进窗口 + 主图缩略 */}
    <Seq a={25.3} b={28.43}><Remind start={25.3} /></Seq>
    {/* B4.1 章节标题 */}
    <Seq a={28.43} b={29.9}><Foot clip="f_lib1.mp4" dim={0.7} /><ChapterTitle start={28.43} at={28.5} no="第 一 章" title="发生了什么" en="CHAPTER 1 · WHAT HAPPENED" /></Seq>
    {/* B2.1 证据卡 */}
    <Seq a={29.9} b={33.21}><Foot clip="f_doc3.mp4" dim={0.65} /><PolicyCard start={29.9} /></Seq>
    {/* B1.1 大字强调 */}
    <Seq a={33.21} b={35.0}><Foot clip="f_meet2.mp4" dim={0.6} /></Seq>
    <Seq a={35.0} b={37.08}><Foot clip="f_aerial1.mp4" dim={0.6} from={60} /></Seq>
    <Seq a={33.21} b={37.08}><FirstTime start={33.21} /></Seq>
    {/* B1.1 大数字 4872 万，底下人群快切 */}
    <Seq a={37.08} b={39.3}><Foot clip="f_crowd1.mp4" from={60} /></Seq>
    <Seq a={39.3} b={42.3}><Foot clip="f_lib1.mp4" from={30} /></Seq>
    <Seq a={37.08} b={42.3}><BigNum start={37.08} label="全国高等教育在学总规模 · 2025" labelAt={38.1} to={4872} unit="万人" at={41.05} source="教育部统计" top={240} /><Line2 start={37.08} a="先看几个数" aAt={37.1} top={90} /></Seq>
    {/* B1.4 变体：3D 白卡进度条 */}
    <Seq a={42.3} b={46.28}><Foot clip="f_exam2.mp4" dim={0.78} /><RateCard start={42.3} /></Seq>
    {/* 主图第二次：千校挤一条赛道 */}
    <Seq a={46.28} b={52.72}><OneLane start={46.28} /><Line2 start={46.28} a="过去却挤在同一条赛道上" aAt={47.5} top={370} /></Seq>
    {/* A1 全屏 */}
    <Seq a={52.72} b={53.9}><PunchIn start={52.72} clip="dh16_D3.mp4" small={{text: '这次的思路就一句话', at: 52.8}} punchAt={99} word="" /></Seq>
    {/* 主图第三次：一条分成三条 */}
    <Seq a={53.9} b={EDU2_END}><SplitLanes start={53.9} at={53.95} /></Seq>

    {/* L1 人像角标（只在有数字人画面的时段） */}
    <Seq a={1.76} b={7.85}><PipCircle start={1.76} clip="dh16_D1.mp4" clipStart={D.D1} at={1.76} /></Seq>
    <Seq a={53.9} b={EDU2_END}><PipCircle start={53.9} clip="dh16_D3.mp4" clipStart={D.D3} at={53.9} side="right" /></Seq>
    {/* L4 常驻章节角标 */}
    <Seq a={29.9} b={52.72}><ChapterTag start={29.9} at={30.0} no="01" title="发生了什么" en="WHAT HAPPENED" /></Seq>

    <Audio src={staticFile('vo_full.mp3')} />
  </AbsoluteFill>
);
