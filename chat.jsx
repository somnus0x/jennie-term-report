/* global React, Jennie */
// Sensei Jennie chat — KakaoTalk-styled message thread.
//
// Auto-types a sequence of messages reviewing the student's grades,
// with a "typing…" indicator between bubbles.

const { useState, useEffect, useRef } = React;

// Per-tier message scripts. Tone shifts with the grade.
const SCRIPTS = {
  S: [
    { from: 'jennie', text: '음~ 보고서 다 봤어요 ✨' },
    { from: 'jennie', text: '학력 872점!! 우리 반 최고예요 🌟' },
    { from: 'jennie', text: 'Yominet에서 47 에폭 동안 케어 잘했고...', delay: 1100 },
    { from: 'jennie', text: 'Rave 절제력은 정말 칭찬해요 👏', delay: 1100 },
    { from: 'me', text: '감사합니다 선생님 🙇' },
    { from: 'jennie', text: '졸업앨범에 도장 찍어 줄게요!', delay: 900 },
    { from: 'jennie', text: '내년에도 잘 부탁해요 🐾💕', delay: 900 },
  ],
  A: [
    { from: 'jennie', text: '786점이에요! 정말 잘했어요 ✨' },
    { from: 'jennie', text: 'Intergaze만 조금 더 노력하면...', delay: 1000 },
    { from: 'jennie', text: '다음 학기엔 S랭크 가능해요!', delay: 1000 },
    { from: 'me', text: '네 더 열심히 할게요!' },
    { from: 'jennie', text: '응응 우리 학생 화이팅 🌸', delay: 800 },
  ],
  B: [
    { from: 'jennie', text: '612점, 평균은 넘었어요 :)' },
    { from: 'jennie', text: 'MilkyWay랑 Civitia가 강점이에요', delay: 1100 },
    { from: 'jennie', text: 'Echelon 차입 비율 잘 관리하고요', delay: 1100 },
    { from: 'me', text: '확인했습니다' },
    { from: 'jennie', text: '꾸준히 하면 더 좋아질 거예요 ✨', delay: 900 },
  ],
  C: [
    { from: 'jennie', text: '380점... 더 노력해봐요 🥹' },
    { from: 'jennie', text: 'Yominet 출석은 좋은데...', delay: 1100 },
    { from: 'jennie', text: 'Echelon이랑 Intergaze 활동을 늘려봐요', delay: 1100 },
    { from: 'me', text: '죄송합니다 선생님' },
    { from: 'jennie', text: '괜찮아요! 다음 학기에 화이팅 🐾', delay: 900 },
  ],
  F: [
    { from: 'jennie', text: '142점이네요... 신입생이라 그런가?' },
    { from: 'jennie', text: '먼저 Yominet에서 Kamigotchi 키워봐요', delay: 1100 },
    { from: 'jennie', text: '하나씩 차근차근 해봐요 🌱', delay: 1100 },
    { from: 'me', text: '넵... 노력하겠습니다' },
    { from: 'jennie', text: '응응 천천히 가도 괜찮아요 💕', delay: 900 },
  ],
};

function TypingDots() {
  return (
    <div className="kt-bubble kt-from-jennie kt-typing" aria-label="Sensei Jennie is typing">
      <span className="kt-dot" />
      <span className="kt-dot" />
      <span className="kt-dot" />
    </div>
  );
}

function TimeStamp({ time }) {
  return <div className="kt-timestamp">{time}</div>;
}

function ChatScreen({ tier = 'S', walletShort = '0xIsagi.init', onBack }) {
  const script = SCRIPTS[tier] || SCRIPTS.S;
  const [visible, setVisible] = useState([]);
  const [typing, setTyping] = useState(true);
  const scrollRef = useRef(null);

  useEffect(() => {
    let cancelled = false;
    let i = 0;
    const tick = () => {
      if (cancelled) return;
      const msg = script[i];
      if (!msg) { setTyping(false); return; }
      const typingTime = msg.from === 'jennie' ? (msg.delay || 1300) : 250;
      setTyping(msg.from === 'jennie');
      setTimeout(() => {
        if (cancelled) return;
        setVisible((v) => [...v, msg]);
        setTyping(false);
        i += 1;
        setTimeout(tick, msg.from === 'jennie' ? 280 : 600);
      }, typingTime);
    };
    setTimeout(tick, 600);
    return () => { cancelled = true; };
  }, [tier]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [visible.length, typing]);

  return (
    <div className="kt-screen">
      <div className="kt-frame">
        {/* phone notch */}
        <div className="kt-notch" />

        {/* status bar */}
        <div className="kt-statusbar">
          <span>9:41</span>
          <span className="kt-statusbar-icons">
            <span>●●●●</span>
            <span className="kt-battery">▮▮▮</span>
          </span>
        </div>

        {/* KakaoTalk header */}
        <div className="kt-header">
          <button className="kt-back" onClick={onBack} aria-label="뒤로">‹</button>
          <div className="kt-header-avatar"><Jennie size={32} variant="idle" /></div>
          <div className="kt-header-name">
            <strong>Jennie 선생님</strong>
            <span>• 온라인 · Initia Elementary</span>
          </div>
          <button className="kt-icon" aria-label="검색">⌕</button>
          <button className="kt-icon" aria-label="더보기">≡</button>
        </div>

        {/* date stamp */}
        <div className="kt-thread" ref={scrollRef}>
          <div className="kt-date">2026년 4월 29일 (목)</div>

          {visible.map((m, i) => (
            <ChatBubble key={i} msg={m} prev={visible[i - 1]} walletShort={walletShort} />
          ))}
          {typing && (
            <div className="kt-row kt-row-jennie">
              <div className="kt-avatar"><Jennie size={32} variant="idle" /></div>
              <div className="kt-stack">
                <div className="kt-name">Jennie 선생님</div>
                <TypingDots />
              </div>
            </div>
          )}
        </div>

        {/* input bar (decorative — no real submit) */}
        <div className="kt-input">
          <button className="kt-icon-round" aria-label="추가">＋</button>
          <input className="kt-text" placeholder="메시지 입력..." readOnly />
          <button className="kt-icon-round kt-emoji" aria-label="이모티콘">☺</button>
          <button className="kt-send" aria-label="보내기">▶</button>
        </div>
      </div>
    </div>
  );
}

function ChatBubble({ msg, prev, walletShort }) {
  const isJennie = msg.from === 'jennie';
  const sameSender = prev && prev.from === msg.from;

  return (
    <div className={`kt-row kt-row-${isJennie ? 'jennie' : 'me'}`}>
      {isJennie && (
        <div className="kt-avatar" style={{ visibility: sameSender ? 'hidden' : 'visible' }}>
          {!sameSender && <Jennie size={32} variant="idle" />}
        </div>
      )}
      <div className="kt-stack">
        {isJennie && !sameSender && <div className="kt-name">Jennie 선생님</div>}
        <div className="kt-bubble-wrap">
          <div className={`kt-bubble kt-from-${isJennie ? 'jennie' : 'me'}`}>{msg.text}</div>
          <div className="kt-time">{isJennie ? '오후 8:14' : '오후 8:15'}</div>
        </div>
      </div>
    </div>
  );
}

window.ChatScreen = ChatScreen;
