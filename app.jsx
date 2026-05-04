/* global React, ReactDOM, ReportCard, SUBJECTS_DEFAULT, ATTENDANCE_DEFAULT, Jennie, TweaksPanel, useTweaks, TweakSection, TweakRadio, TweakToggle, TweakSelect */

const { useState, useEffect, useRef } = React;

// ============================================================
// Tier presets — affect score, Jennie variant, decoration
// ============================================================
const TIER_PRESETS = {
  F: { score: 142, label: 'Freshman', jp: '新入生' },
  C: { score: 380, label: 'Average', jp: '普通' },
  B: { score: 612, label: 'Honors', jp: '優等' },
  A: { score: 786, label: 'Top of Class', jp: '首席' },
  S: { score: 872, label: 'Iridium · Magical', jp: '神童' },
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
          Jennie's Term Report
          <span className="jp">ジェニー先生の通信簿</span>
        </h1>
        <p className="flow-body">
          A non-transferable on-chain reputation card for the Initia ecosystem.
          Each rollup is a school subject. Your wallet is the student.
          Sensei Jennie grades the term.
        </p>

        <div className="wallet-list">
          <button className="wallet-row" onClick={() => onConnect('initia')}>
            <div className="icon" style={{ background: '#0E1733', color: '#E9B949' }}>🪢</div>
            <div className="name">Initia Wallet</div>
            <div className="meta">recommended</div>
          </button>
          <button className="wallet-row" onClick={() => onConnect('keplr')}>
            <div className="icon" style={{ background: '#1F2940', color: '#fff' }}>K</div>
            <div className="name">Keplr</div>
            <div className="meta">cosmos</div>
          </button>
          <button className="wallet-row" onClick={() => onConnect('metamask')}>
            <div className="icon" style={{ background: '#F6851B', color: '#fff' }}>M</div>
            <div className="name">MetaMask</div>
            <div className="meta">via interop</div>
          </button>
        </div>

        <div style={{ fontSize: 11, fontFamily: 'var(--f-mono)', color: 'rgba(255,230,170,0.4)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
          Free to mint · Soulbound · Refreshes each epoch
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
    'Reading wallet history on Initia L1',
    'Scanning Yominet · Civitia · MilkyWay activity',
    'Computing Echelon · Rave · Intergaze scores',
    'Calculating gakuryoku (学力)',
    'Sealing report card with Sensei Jennie',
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
        <div className="flow-eyebrow">Step 2 of 3 · Reading on-chain</div>
        <h1 className="flow-title">
          Sensei Jennie is reviewing
          <span className="jp">採点中…</span>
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
      <div className="flow-eyebrow" style={{ color: 'var(--gold)', textAlign: 'center' }}>
        STEP 3 OF 3 · CONFIRM MINT
      </div>
      <h1 className="flow-title" style={{ color: 'var(--bone)', textAlign: 'center', margin: 0 }}>
        Your report is ready.
        <span className="jp">通信簿ができました</span>
      </h1>

      <div style={{ transform: 'scale(0.55)', transformOrigin: 'top center', marginBottom: -380, marginTop: -80 }}>
        <ReportCard preview={false} walletShort={walletShort} />
      </div>

      <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}>
        <button className="btn btn-primary" onClick={handle} disabled={minting} style={{ fontSize: 15, padding: '14px 28px' }}>
          {minting ? '✦ Sealing the booklet…' : '✦ Mint your report card'}
        </button>
        <span style={{ fontFamily: 'var(--f-mono)', fontSize: 11, color: 'rgba(255,230,170,0.5)', letterSpacing: '0.08em' }}>
          Free · Soulbound · Token #{Math.floor(Math.random() * 9000 + 1000)}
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
            <div className="sub">Soulbound · ERC-1155 · Initia L1</div>
            <div className="kv-row"><span className="k">Owner</span><span className="v">{walletShort}</span></div>
            <div className="kv-row"><span className="k">Score</span><span className="v gold">{score} / 1000</span></div>
            <div className="kv-row"><span className="k">Tier</span><span className="v gold">{tier} · {tierLabel}</span></div>
            <div className="kv-row"><span className="k">Term</span><span className="v">Y26 S2 · Spring</span></div>
            <div className="kv-row"><span className="k">Updated</span><span className="v">2 hrs ago</span></div>
            <div className="kv-row"><span className="k">Refreshes</span><span className="v">in 4d 12h</span></div>
          </div>

          <div className="side-card">
            <h3>Subject Breakdown</h3>
            <div className="sub">Click any to inspect</div>
            <div className="trait-list">
              {SUBJECTS_DEFAULT.map((s) => (
                <div key={s.id} className="trait-pill"
                  onMouseEnter={(e) => onTooltip({ title: `${s.en} · ${s.subjectEn}`, body: s.tooltip, x: e.clientX, y: e.clientY })}
                  onMouseLeave={() => onTooltip(null)}
                  onMouseMove={(e) => onTooltip({ title: `${s.en} · ${s.subjectEn}`, body: s.tooltip, x: e.clientX, y: e.clientY })}
                >
                  <div className="swatch" style={{ background: s.color }} />
                  <div className="name">{s.en} <span style={{ opacity: 0.5 }}>· {s.subjectEn}</span></div>
                  <div className="grade">{s.mark}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="side-card">
            <h3>Share</h3>
            <div className="sub">Show off Sensei Jennie's grade</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <button className="btn btn-primary" onClick={() => onShare('x')} style={{ width: '100%', justifyContent: 'center' }}>
                ✦ Share to X / Twitter
              </button>
              <button className="btn btn-ink" onClick={() => onShare('copy')} style={{ width: '100%', justifyContent: 'center' }}>
                Copy permalink
              </button>
              <button className="btn btn-ghost" onClick={() => onShare('download')} style={{ width: '100%', justifyContent: 'center' }}>
                Download PNG
              </button>
            </div>
          </div>

          <div className="side-card">
            <h3>How scoring works</h3>
            <div className="sub" style={{ marginBottom: 0 }}>
              Each Initia rollup is a "subject." Activity in that rollup earns marks (甲乙丙) and stamps. Your overall <em style={{ color: 'var(--gold-pale)', fontStyle: 'normal', fontFamily: 'var(--f-jp)' }}>学力</em> (gakuryoku) is the weighted sum, refreshed each epoch.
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
  const [phase, setPhase] = useState('connect'); // connect | scanning | mint | view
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
      x: 'Composing share-to-X intent…',
      copy: 'Permalink copied to clipboard',
      download: 'Rendering PNG snapshot…',
    }[kind];
    setToast(msg);
    setTimeout(() => setToast(null), 2200);
  };

  return (
    <div className="app-root">
      <div className="topbar">
        <div className="brand">
          <div className="brand-mark">学</div>
          <span className="brand-name">Initia <em>Elementary</em></span>
          <span className="brand-tag">Term Report v1</span>
        </div>
        <nav className="topbar-nav">
          <button className={phase === 'view' ? 'active' : ''} onClick={() => phase !== 'view' && null}>My Report</button>
          <button>Leaderboard</button>
          <button>Stamps</button>
          <button>Roster</button>
        </nav>
        <div style={{ display: 'flex', gap: 8 }}>
          {phase === 'view' ? (
            <>
              <button className="btn btn-ghost" onClick={() => setPhase('connect')}>Disconnect</button>
              <button className="btn btn-primary" onClick={() => handleShare('x')}>✦ Share</button>
            </>
          ) : (
            <button className="btn btn-ghost" onClick={() => setPhase('view')}>Skip to viewer →</button>
          )}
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

      <div className="app-foot">
        <div>INITIA ELEMENTARY · TERM REPORT v1.0 · 通信簿システム</div>
        <div>Soulbound · Refreshes per epoch · Sealed by Sensei Jennie 🪢</div>
      </div>

      <Tooltip data={tooltipData} />
      {toast && <div className="toast">{toast}</div>}

      {/* Tweaks panel */}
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
            <button className="btn btn-ghost" onClick={() => setPhase('connect')}>→ Connect screen</button>
            <button className="btn btn-ghost" onClick={() => setPhase('scanning')}>→ Scanning</button>
            <button className="btn btn-ghost" onClick={() => setPhase('mint')}>→ Mint preview</button>
            <button className="btn btn-ghost" onClick={() => setPhase('view')}>→ Viewer</button>
          </div>
        </TweakSection>
      </TweaksPanel>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
