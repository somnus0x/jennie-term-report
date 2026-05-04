/* global React, Jennie */

// Subject roster — 6 default chains, now Korean-school subjects
const SUBJECTS_DEFAULT = [
  { id: 'yominet', en: 'Yominet', subjectEn: 'P.E.', jp: '체육', glyph: '🐾', color: '#42F771', mark: '수', markEn: 'A', stamp: 'hanamaru', tooltip: 'Pet-rearing class · Onchain virtual world. Logged 47 epochs of Kamigotchi care.' },
  { id: 'civitia', en: 'Civitia', subjectEn: 'Civics', jp: '사회', glyph: '🏛', color: '#B8763A', mark: '수+', markEn: 'A+', stamp: 'hanamaru', tooltip: 'Social Studies · Built 12 city blocks. SILVER yield collected weekly.' },
  { id: 'echelon', en: 'Echelon', subjectEn: 'Math', jp: '수학', glyph: '✚', color: '#E9B949', mark: '수', markEn: 'A', stamp: 'hanko', tooltip: 'Mathematics · Lent 14.2k INIT. Borrow ratio kept under 60% all term.' },
  { id: 'milkyway', en: 'MilkyWay', subjectEn: 'Science', jp: '과학', glyph: '✦', color: '#5A4FCF', mark: '수+', markEn: 'A+', stamp: 'hanamaru', tooltip: 'Astronomy · Liquid-staked 8 epochs running. Top-decile delegation diversity.' },
  { id: 'intergaze', en: 'Intergaze', subjectEn: 'Art', jp: '미술', glyph: '✿', color: '#C8A8E8', mark: '우', markEn: 'B', stamp: 'hanko', tooltip: 'Art class · 3 NFTs minted, 2 secondary trades. Could explore more.' },
  { id: 'rave',     en: 'Rave',     subjectEn: 'Athletics', jp: '특활', glyph: '◆', color: '#E8418A', mark: '수', markEn: 'A', stamp: 'hanamaru', tooltip: 'Athletics · 31 perp positions. Win-rate 58%. Disciplined risk.' },
];

// Attendance: 12 epochs of stamps
const ATTENDANCE_DEFAULT = [
  { epoch: 'E1', kind: 'hanamaru', label: 'Epoch 1 · perfect', detail: '6/6 subjects active · hanamaru awarded' },
  { epoch: 'E2', kind: 'hanamaru', label: 'Epoch 2 · perfect', detail: '6/6 subjects active · hanamaru awarded' },
  { epoch: 'E3', kind: 'hanko',    label: 'Epoch 3', detail: '5/6 subjects · red hanko' },
  { epoch: 'E4', kind: 'snowflake',label: 'Epoch 4 · Freezing Jennie', detail: 'Special: Initia mainnet freeze attended' },
  { epoch: 'E5', kind: 'hanamaru', label: 'Epoch 5 · perfect', detail: '6/6 subjects active' },
  { epoch: 'E6', kind: 'hanko',    label: 'Epoch 6', detail: '4/6 subjects · red hanko' },
  { epoch: 'E7', kind: 'hanamaru', label: 'Epoch 7 · perfect', detail: '6/6 subjects active' },
  { epoch: 'E8', kind: 'jolly',    label: 'Epoch 8 · Jolly Jennie', detail: 'Special: Intergaze launch attended' },
  { epoch: 'E9', kind: 'hanamaru', label: 'Epoch 9 · perfect', detail: '6/6 subjects active' },
  { epoch: 'E10',kind: 'hanko',    label: 'Epoch 10', detail: '5/6 subjects · red hanko' },
  { epoch: 'E11',kind: 'hanamaru', label: 'Epoch 11 · perfect', detail: '6/6 subjects active' },
  { epoch: 'E12',kind: 'magical',  label: 'Epoch 12 · Magical Jennie', detail: 'Final epoch · S-rank tier achieved' },
];

function StampGlyph({ kind }) {
  if (kind === 'hanamaru') return <div className="hanko hanamaru" />;
  if (kind === 'hanko') return <div className="hanko">花</div>;
  if (kind === 'tick') return <div className="hanko tick">✓</div>;
  if (kind === 'snowflake') return <div className="hanko" style={{ background: '#A8E0F0', color: 'var(--ink)', clipPath: 'none', borderColor: '#7AB8D0', boxShadow: 'inset 0 0 0 2px var(--cream-hi)' }}>❄</div>;
  if (kind === 'jolly') return <div className="hanko" style={{ background: '#F2A6B6', clipPath: 'none' }}>❀</div>;
  if (kind === 'magical') return <div className="hanko hanamaru" style={{ background: 'linear-gradient(135deg, #FFE49A, #E9B949)' }} />;
  return null;
}

function Spine({ color, glyph }) {
  return (
    <div className="spine" style={{ background: color }}>
      <span className="glyph">{glyph}</span>
    </div>
  );
}

function SubjectRow({ subject, onTooltip }) {
  return (
    <div
      className="subject-row"
      onMouseEnter={(e) => onTooltip({
        title: `${subject.en} · ${subject.subjectEn}`,
        body: subject.tooltip,
        x: e.clientX, y: e.clientY,
      })}
      onMouseLeave={() => onTooltip(null)}
      onMouseMove={(e) => onTooltip({
        title: `${subject.en} · ${subject.subjectEn}`,
        body: subject.tooltip,
        x: e.clientX, y: e.clientY,
      })}
    >
      <Spine color={subject.color} glyph={subject.glyph} />
      <div className="subject-name">
        <span className="en">{subject.en} <span style={{ opacity: 0.5, fontSize: 13 }}>· {subject.subjectEn}</span></span>
        <span className="jp">{subject.jp}</span>
      </div>
      <div className="subject-mark">
        {subject.mark}
        <span className="en">{subject.markEn}</span>
      </div>
      <div className="subject-stamp">
        <StampGlyph kind={subject.stamp} />
      </div>
    </div>
  );
}

function AttendanceCell({ cell, onTooltip }) {
  return (
    <div
      className="att-cell"
      onMouseEnter={(e) => onTooltip({ title: cell.label, body: cell.detail, x: e.clientX, y: e.clientY })}
      onMouseLeave={() => onTooltip(null)}
      onMouseMove={(e) => onTooltip({ title: cell.label, body: cell.detail, x: e.clientX, y: e.clientY })}
    >
      <span className="epoch">{cell.epoch}</span>
      <StampGlyph kind={cell.kind} />
    </div>
  );
}

function ReportCard({
  tier = 'S',
  score = 872,
  subjects = SUBJECTS_DEFAULT,
  attendance = ATTENDANCE_DEFAULT,
  walletShort = '0xIsagi.init',
  term = 'Y26 · S2',
  termJp = 'Spring · Year 3',
  preview = false,
  onTooltip = () => {},
  jennieVariant,
}) {
  const tierGrade = { F: 'F', C: '미', B: '우', A: '수', S: '수' }[tier];
  const jVariant = jennieVariant || (tier === 'S' ? 'magical' : tier === 'F' ? 'baby' : 'idle');

  return (
    <div className={`card-frame tier-${tier} ${preview ? 'preview' : ''}`}>
      <div className="paper">
        {/* Header */}
        <div className={`card-header tier-${tier}`}>
          <div className="crest">
            <div className="crest-knot" />
          </div>
          <div className="card-title">
            INITIA ELEMENTARY
            <small>이니시아 초등학교 · 졸업앨범</small>
          </div>
          <div className="term-badge">
            <span className="big">{term}</span>
            {termJp}
          </div>
        </div>

        {/* Identity */}
        <div className="identity">
          <div className="id-portrait">
            <div className="label">학생 사진</div>
            <Jennie size={preview ? 48 : 80} variant={jVariant} float />
            <div className="name">{walletShort}</div>
          </div>
          <div className="id-meta">
            <div className="id-row">
              <span className="k">반 · Class</span>
              <span className="v">Interwoven 6-A <span className="jp">6학년 1반</span></span>
            </div>
            <div className="id-row">
              <span className="k">담임 · Homeroom</span>
              <span className="v">Jennie <span className="jp">선생님</span></span>
            </div>
            <div className="id-row">
              <span className="k">학기 · Term</span>
              <span className="v">{termJp} <span className="jp">{term}</span></span>
            </div>
            <div className="id-row">
              <span className="k">업데이트 · Updated</span>
              <span className="v">2026-04-29 23:14 UTC</span>
            </div>
          </div>
        </div>

        {/* Hero Score */}
        <div className="hero-score">
          <div className="hero-score-label">
            학력
            <small>HAKRYEOK · OVERALL</small>
          </div>
          <div className="hero-score-num">
            {score}<span className="max">/1000</span>
          </div>
          <div className="tier-stamp">{tierGrade}</div>
        </div>

        {/* Subjects */}
        <div className="section-head">
          <span>SUBJECTS</span>
          <span className="jp">교과</span>
          <span className="rule" />
        </div>
        <div className="subjects">
          {subjects.map((s) => (
            <SubjectRow key={s.id} subject={s} onTooltip={onTooltip} />
          ))}
        </div>

        {/* Attendance */}
        <div className="section-head">
          <span>ATTENDANCE</span>
          <span className="jp">출석</span>
          <span className="rule" />
        </div>
        <div className="attendance">
          <div className="attendance-grid">
            {attendance.map((c) => (
              <AttendanceCell key={c.epoch} cell={c} onTooltip={onTooltip} />
            ))}
          </div>
        </div>

        {/* Comment + polaroid */}
        <div className="comment-block">
          <div className="comment">
            「이번 학기 정말 잘했어요! 브릿징 실력이 많이 늘었고 Rave에서의 절제력이 뛰어났어요. Intergaze는 조금 더 노력해봐요!」
            <span className="quote-byline">Jennie 선생님</span>
          </div>
          <div className="polaroid">
            <div className="photo">
              <Jennie size={64} variant={jVariant} />
            </div>
            <div className="caption">졸업 사진<br />2026.봄</div>
          </div>
        </div>

        {/* Margin stickers — denser, photobook style */}
        <div className="doodle sakura" style={{ top: 116, right: 28, fontSize: 20, transform: 'rotate(-15deg)' }}>✿</div>
        <div className="doodle sakura" style={{ bottom: 240, right: 14, fontSize: 14, transform: 'rotate(20deg)' }}>✿</div>
        <div className="doodle heart" style={{ top: 360, right: 22, transform: 'rotate(8deg)' }}>♡</div>
        <div className="doodle star" style={{ top: 250, right: 36, transform: 'rotate(-12deg)' }}>★</div>
        <div className="doodle star" style={{ bottom: 380, left: 22, transform: 'rotate(15deg)' }}>★</div>
        <div className="doodle paw" style={{ bottom: 60, left: 30 }} />
        <div className="doodle paw" style={{ top: 420, left: 26, transform: 'rotate(-20deg)' }} />

        <div className="dog-ear" />
      </div>
    </div>
  );
}

window.ReportCard = ReportCard;
window.SUBJECTS_DEFAULT = SUBJECTS_DEFAULT;
window.ATTENDANCE_DEFAULT = ATTENDANCE_DEFAULT;
