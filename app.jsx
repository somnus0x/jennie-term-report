/* global React, ReactDOM, ReportCard, SUBJECTS_DEFAULT, ATTENDANCE_DEFAULT, Jennie, ChatScreen, TweaksPanel, useTweaks, TweakSection, TweakRadio, TweakToggle, TweakSelect */

const { useState, useEffect, useRef } = React;

// dev mode — show Tweaks panel + skip-to-viewer button only when ?dev=1
const IS_DEV = typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('dev');

// ============================================================
// Tier presets — affect score, Jennie variant, decoration
// ============================================================
const TIER_PRESETS = {
  F: { score: 142, label: 'Freshman', jp: '신입생' },
  C: { score: 380, label: 'Average',  jp: '평범' },
  B: { score: 612, label: 'Honors',   jp: '우등생' },
  A: { score: 786, label: 'Top of Class', jp: '수석' },
  S: { score: 872, label: 'Iridium · Magical', jp: '영재' },
};

// ============================================================
// Tooltip portal
// ============================================================
function Tooltip({ data }) {
  if (!data) return null;
  const x = Math.min(data.x + 14, window.innerWidth - 260);
  const y = Math.min(data.y + 14, window.innerHeight - 80);
  return (
    <div className="tooltip" style={{ left: x, top: y }}>
      {data.title && <strong>{data.title}</strong>}
      {data.body}
    </div>
  );
}

// ============================================================
// Connect screen
// ============================================================
function ConnectScreen({ onConnect }) {
  return (
    <div className="flow-screen">
      <div className="flow-card">
        <div className="flow-eyebrow">Soulbound · ERC-1155 · Initia L1</div>
        <h1 className="flow-title">
          Jennie 졸업앨범
          <span className="jp">제니 선생님의 졸업앨범</span>
        </h1>
        <p className="flow-body">
          입학을 환영합니다 🌸 A non-transferable on-chain graduation album for the Initia ecosystem.
          Each rollup is a class subject. Your wallet is the student.
          Jennie 선생님 grades the term.
        </p>

        <div className="wallet-list">
          <button className="wallet-row" onClick={() => onConnect('initia')}>
            <div className="icon" style={{ background: 'var(--rose)', color: 'var(--ink)' }}>🪢</div>
            <div className="name">Initia Wallet</div>
            <div className="meta">추천</div>
          </button>
          <button className="wallet-row" onClick={() => onConnect('keplr')}>
            <div className="icon" style={{ background: 'var(--sky)', color: 'var(--ink)' }}>K</div>
            <div className="name">Keplr</div>
            <div className="meta">cosmos</div>
          </button>
          <button className="wallet-row" onClick={() => onConnect('metamask')}>
            <div className="icon" style={{ background: 'var(--peach)', color: 'var(--ink)' }}>M</div>
            <div className="name">MetaMask</div>
            <div className="meta">interop</div>
          </button>
        </div>

        <div style={{ fontSize: 13, fontFamily: 'var(--f-hand)', color: 'var(--graphite)', letterSpacing: '0.01em' }}>
          무료 발급 · 소울바운드 · 매 에폭 갱신
        </div>
      </div>
    </div>
  );
}

// ============================================================
// Scanning screen — pretends to read on-chain activity
// ============================================================
function ScanningScreen({ onComplete }) {
  const checks = [
    'Initia L1 지갑 기록 읽는 중',
    'Yominet · Civitia · MilkyWay 활동 스캔',
    'Echelon · Rave · Intergaze 점수 계산',
    '학력 (hakryeok) 산출 중',
    '제니 선생님이 도장 찍는 중',
  ];
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (step >= checks.length) {
      const t = setTimeout(onComplete, 600);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setStep(step + 1), 750 + Math.random() * 400);
    return () => clearTimeout(t);
  }, [step]);

  return (
    <div className="flow-screen">
      <div className="flow-card">
        <div className="flow-eyebrow">2/3 단계 · 온체인 기록 분석 중</div>
        <h1 className="flow-title">
          채점 중…
          <span className="jp">Jennie 선생님이 보고 있어요</span>
        </h1>
        <div className="mint-stage">
          <div style={{ margin: '8px 0 4px' }}>
            <Jennie size={96} variant="magical" float />
          </div>
          <div className="mint-checks">
            {checks.map((c, i) => (
              <div key={i} className={`check-row ${i < step ? 'done' : i === step ? 'active' : ''}`}>
                <span className="check-icon" />
                <span>{c}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// Mint preview screen
// ============================================================
function MintScreen({ onMint, walletShort }) {
  const [minting, setMinting] = useState(false);
  const handle = () => {
    setMinting(true);
    setTimeout(onMint, 1400);
  };

  return (
    <div className="flow-screen" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 28 }}>
      <div className="flow-eyebrow" style={{ color: 'var(--rose-deep)', textAlign: 'center' }}>
        3/3 단계 · 발급 확인
      </div>
      <h1 className="flow-title" style={{ color: 'var(--ink)', textAlign: 'center', margin: 0 }}>
        졸업앨범 완성!
        <span className="jp">Your album is ready</span>
      </h1>

      <div style={{ transform: 'scale(0.55)', transformOrigin: 'top center', marginBottom: -380, marginTop: -80 }}>
        <ReportCard preview={false} walletShort={walletShort} />
      </div>

      <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}>
        <button className="btn btn-primary" onClick={handle} disabled={minting} style={{ fontSize: 15, padding: '14px 28px' }}>
          {minting ? '도장 찍는 중…' : '✦ 졸업앨범 발급'}
        </button>
        <span style={{ fontFamily: 'var(--f-hand)', fontSize: 14, color: 'var(--graphite)', letterSpacing: '0.01em' }}>
          무료 · 소울바운드 · Token #{Math.floor(Math.random() * 9000 + 1000)}
        </span>
      </div>
    </div>
  );
}

// ============================================================
// Main viewer screen — card + side panel
// ============================================================
function ViewerScreen({ tweaks, walletShort, onShare, onTooltip, tooltipData }) {
  const tier = tweaks.tier;
  const score = TIER_PRESETS[tier].score;
  const tierLabel = TIER_PRESETS[tier].label;

  return (
    <div className="stage">
      <div className="stage-grid">
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <ReportCard
            tier={tier}
            score={score}
            walletShort={walletShort}
            onTooltip={onTooltip}
          />
        </div>

        <div className="side">
          <div className="side-card">
            <h3>Token #4271</h3>
            <div className="sub">소울바운드 · ERC-1155 · Initia L1</div>
            <div className="kv-row"><span className="k">학생 · Owner</span><span className="v">{walletShort}</span></div>
            <div className="kv-row"><span className="k">학력 · Score</span><span className="v gold">{score} / 1000</span></div>
            <div className="kv-row"><span className="k">등급 · Tier</span><span className="v gold">{tier} · {tierLabel}</span></div>
            <div className="kv-row"><span className="k">학기 · Term</span><span className="v">Y26 S2 · Spring</span></div>
            <div className="kv-row"><span className="k">업데이트</span><span className="v">2시간 전</span></div>
            <div className="kv-row"><span className="k">다음 갱신</span><span className="v">4일 12시간 후</span></div>
          </div>

          <div className="side-card">
            <h3>교과 · Subjects</h3>
            <div className="sub">아무 과목이나 눌러서 확인하세요</div>
            <div className="trait-list">
              {SUBJECTS_DEFAULT.map((s) => (
                <div key={s.id} className="trait-pill"
                  onMouseEnter={(e) => onTooltip({ title: `${s.en} · ${s.subjectEn}`, body: s.tooltip, x: e.clientX, y: e.clientY })}
                  onMouseLeave={() => onTooltip(null)}
                  onMouseMove={(e) => onTooltip({ title: `${s.en} · ${s.subjectEn}`, body: s.tooltip, x: e.clientX, y: e.clientY })}
                >
                  <div className="swatch" style={{ background: s.color }} />
                  <div className="name">{s.en} <span style={{ opacity: 0.55 }}>· {s.jp}</span></div>
                  <div className="grade">{s.mark}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="side-card">
            <h3>공유 · Share</h3>
            <div className="sub">졸업앨범 자랑하기</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <button className="btn btn-primary" onClick={() => onShare('x')} style={{ width: '100%', justifyContent: 'center' }}>
                ✦ X에 공유하기
              </button>
              <button className="btn btn-ink" onClick={() => onShare('copy')} style={{ width: '100%', justifyContent: 'center' }}>
                링크 복사
              </button>
              <button className="btn btn-ghost" onClick={() => onShare('download')} style={{ width: '100%', justifyContent: 'center' }}>
                PNG 다운로드
              </button>
            </div>
          </div>

          <div className="side-card">
            <h3>채점 방식</h3>
            <div className="sub" style={{ marginBottom: 0, fontSize: 13, lineHeight: 1.55 }}>
              각 Initia 롤업이 하나의 "교과목"이에요. 활동에 따라 도장 (수·우·미·양·가) 을 받고, 전체 <em style={{ color: 'var(--rose-deep)', fontStyle: 'normal', fontFamily: 'var(--f-display)' }}>학력</em> 점수는 매 에폭마다 갱신됩니다.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// App root — flow state machine + tweaks
// ============================================================
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "tier": "S",
  "showTweaks": true,
  "season": "spring",
  "layout": "single"
}/*EDITMODE-END*/;

function App() {
  const [phase, setPhase] = useState('connect'); // connect | scanning | mint | view | chat
  const [walletShort, setWalletShort] = useState('0xIsagi.init');
  const [tooltipData, setTooltipData] = useState(null);
  const [toast, setToast] = useState(null);
  const [tweaks, setTweak] = useTweaks(TWEAK_DEFAULTS);

  const handleConnect = (kind) => {
    const fakeAddr = {
      initia: '0xIsagi.init',
      keplr: 'init1...kepl',
      metamask: '0x7a4f...2c8e',
    }[kind];
    setWalletShort(fakeAddr);
    setPhase('scanning');
  };

  const handleShare = (kind) => {
    const msg = {
      x: 'X에 공유 중…',
      copy: '링크가 복사됐어요',
      download: 'PNG 저장 중…',
    }[kind];
    setToast(msg);
    setTimeout(() => setToast(null), 2200);
  };

  const isFlow = phase === 'connect' || phase === 'scanning' || phase === 'mint';
  const inApp = phase === 'view' || phase === 'chat';

  return (
    <div className="app-root">
      <div className="topbar">
        <div className="brand">
          <div className="brand-mark">졸</div>
          <span className="brand-name">Initia <em>Elementary</em></span>
          <span className="brand-tag">졸업앨범 v1</span>
        </div>
        <nav className="topbar-nav">
          <button className={phase === 'view' ? 'active' : ''} onClick={() => inApp && setPhase('view')}>졸업앨범</button>
          <button className={phase === 'chat' ? 'active' : ''} onClick={() => inApp && setPhase('chat')}>선생님 채팅</button>
          <button title="준비 중">랭킹 <span style={{ fontSize: 10, opacity: 0.55 }}>· soon</span></button>
          <button title="준비 중">도장첩 <span style={{ fontSize: 10, opacity: 0.55 }}>· soon</span></button>
        </nav>
        <div style={{ display: 'flex', gap: 8 }}>
          {inApp ? (
            <>
              <button className="btn btn-ghost" onClick={() => setPhase('connect')}>로그아웃</button>
              <button className="btn btn-primary" onClick={() => handleShare('x')}>✦ 공유</button>
            </>
          ) : IS_DEV ? (
            <button className="btn btn-ghost" onClick={() => setPhase('view')}>건너뛰기 →</button>
          ) : null}
        </div>
      </div>

      {phase === 'connect' && <ConnectScreen onConnect={handleConnect} />}
      {phase === 'scanning' && <ScanningScreen onComplete={() => setPhase('mint')} />}
      {phase === 'mint' && <MintScreen walletShort={walletShort} onMint={() => setPhase('view')} />}
      {phase === 'view' && (
        <ViewerScreen
          tweaks={tweaks}
          walletShort={walletShort}
          onShare={handleShare}
          onTooltip={setTooltipData}
          tooltipData={tooltipData}
        />
      )}
      {phase === 'chat' && (
        <ChatScreen
          tier={tweaks.tier}
          walletShort={walletShort}
          onBack={() => setPhase('view')}
        />
      )}

      <div className="app-foot">
        <div>INITIA ELEMENTARY · 졸업앨범 시스템 v1.0</div>
        <div>소울바운드 · 매 에폭 갱신 · Jennie 선생님이 도장 찍어드려요 🐾</div>
      </div>

      <Tooltip data={tooltipData} />
      {toast && <div className="toast">{toast}</div>}

      {/* Tweaks panel — dev only */}
      {IS_DEV && (
        <TweaksPanel title="Tweaks">
          <TweakSection title="Report card">
            <TweakRadio
              label="Tier"
              value={tweaks.tier}
              onChange={(v) => setTweak('tier', v)}
              options={[
                { value: 'F', label: 'F' },
                { value: 'C', label: 'C' },
                { value: 'B', label: 'B' },
                { value: 'A', label: 'A' },
                { value: 'S', label: 'S' },
              ]}
            />
          </TweakSection>
          <TweakSection title="Flow">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <button className="btn btn-ghost" onClick={() => setPhase('connect')}>→ Connect</button>
              <button className="btn btn-ghost" onClick={() => setPhase('scanning')}>→ Scanning</button>
              <button className="btn btn-ghost" onClick={() => setPhase('mint')}>→ Mint preview</button>
              <button className="btn btn-ghost" onClick={() => setPhase('view')}>→ Viewer</button>
              <button className="btn btn-ghost" onClick={() => setPhase('chat')}>→ Chat</button>
            </div>
          </TweakSection>
        </TweaksPanel>
      )}
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
