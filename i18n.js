/*!
 * KO/EN bilingual switch — dictionary overlay, zero network requests. (v3)
 *
 *   <script src="i18n.js" data-theme="light" data-slot=".topbar__inner" defer></script>
 *
 * Language choice, in order:
 *   1) ?lang=ko|en
 *   2) localStorage pick of a manual toggle
 *   3) automatic: Asia/Seoul timezone or a Korean browser locale -> ko, otherwise en
 * Writes <html lang="en" data-lang="en"> so hub-nav.js follows.
 * The KO/EN control sits in the page header (data-slot) and falls back to a fixed pill.
 * Dictionary keys are Korean strings exactly as rendered; values are the English edition.
 */
(function () {
  'use strict';

  var DICT = {
"GitHub 저장소": "GitHub repository",
"OECD 디지털정부 워크숍": "OECD digital government workshop",
"© 2026 송창기 · 모든 권리 보유": "© 2026 Song Chang-gi · all rights reserved",
"감사담당관실": "Audit Office",
"건 표시 중": "shown",
"검색어를 줄이거나 분야를 전체로 되돌려 보세요.": "Shorten the search or set the field back to All.",
"공공데이터 개방 우수기관 시상": "Awards for excellence in opening public data",
"공공서비스 사용자 만족도 조사": "Public service user satisfaction survey",
"공직자 청렴교육 정례화": "Regular integrity training for public officials",
"관련 링크": "Related links",
"교육훈련": "Training",
"국제협력": "International cooperation",
"국제협력담당관실": "International Cooperation Office",
"내부 직원용 · 대변인실": "For internal staff · Spokesperson's Office",
"담당과와 연락처를 한 화면에서 찾습니다": "Find the responsible division and phone number<br><span class=\"mark\">on one screen</span>",
"데이터 · 고지": "Data & notices",
"데이터정책과": "Data Policy Division",
"디지털혁신 우수사례 공모": "Call for digital innovation best practices",
"디지털혁신과": "Digital Innovation Division",
"모바일 신분증 발급 확대": "Mobile ID issuance expanded",
"민원서비스": "Civil service",
"민원혁신과": "Civil Service Innovation Division",
"바로 가기": "Shortcuts",
"분야 필터": "Field filter",
"샘플 데이터 10건 · 단일 HTML 배포본 · v1.1.0": "10 sample notices · single-HTML build · v1.1.0",
"안전관리": "Safety management",
"안전관리과": "Safety Management Division",
"여름철 폭우 대비 안전점검": "Safety inspections ahead of summer downpours",
"이 도구": "This tool",
"인재개발과": "Talent Development Division",
"재난관리정책과": "Disaster Management Policy Division",
"전체": "All",
"정책 공지 찾기": "Policy notice finder",
"정책기획관실": "Policy Planning Office",
"제목 또는 분야 검색 (예: 안전, 민원포털)": "Search title or field (e.g. safety, civil-service portal)",
"제목 또는 분야로 검색": "Search by title or field",
"제목이나 분야를 입력하면 바로 걸러집니다. 연락처를 누르면 전화가 연결됩니다.": "Type a title or a field and the list filters at once. Tap a phone number to call.",
"조건 초기화": "Clear filters",
"조건에 맞는 공지가 없습니다": "No notices match these filters",
"청렴윤리": "Integrity & ethics",
"출처: 행정안전부 정책브리핑(샘플) · 최종 갱신 2026-12-08": "Source: Ministry of the Interior and Safety policy briefing (sample) · last updated 8 Dec 2026",
"통합민원포털 개편 안내": "Integrated civil-service portal redesigned",
"하반기 신규 공무원 합동연수": "Joint training for new officials in the second half",
"학교 안전점검 결과 발표": "School safety inspection results announced",
"행정안전부": "Ministry of the Interior and Safety",
"행정안전부 대변인실 · 정책 공지 안내": "Ministry of the Interior and Safety · Spokesperson's Office · policy notices",
"행정혁신": "Administrative innovation",
"업무 도구 시나리오 · 대변인실": "Work-tool scenario · Spokesperson's Office",
"샘플 데이터 10건 · 단일 HTML 배포본 · v1.2.0": "10 sample notices · single-HTML build · v1.2.0",
"전시장 218점": "Portfolio · 218 works",
"구조도 3장": "Architecture · 3 sheets",
"출처: 행정안전부 정책브리핑(샘플) · 최종 갱신 2026-12-11": "Source: Ministry of the Interior and Safety policy briefing (sample) · last updated 11 Dec 2026","G4 · 업무 유틸 · 행정안전부 대변인실 정책 공지": "G4 · Work utility · MOIS Spokesperson's Office","정책 공지를, 담당과까지 한 화면에서.": "Policy notices,<br><span class=\"mark\">down to the desk</span><br>on one screen.","행정안전부 대변인실의 정책 공지를 제목·분야로 걸러 담당과와 전화번호를 바로 확인하는 단일 HTML 도구입니다. 빌드도 서버도 외부 API도 없이 파일 하나로 동작합니다.": "A single HTML tool that filters the Ministry of the Interior and Safety's policy notices by title or field and shows the owning desk and phone number at once. One file, with no build, no server and no external API.","도구 열기": "Open the tool","배포": "Build","파일 1개": "One file","빌드·서버·API 0": "No build, server or API","데이터": "Data","샘플 10건": "10 samples","UI 확인용 데이터": "UI sample data","분야": "Fields","6개": "Six","검색·필터·연락처": "Search · filter · call","버전": "Version","실제 화면 · 1440px — 검색창과 분야 칩, 카드마다 담당과와 번호": "Korean edition, live · 1440px — search box, field chips, a desk and number on every card","390px — 카드 한 장씩, 전화번호는 44px 터치 영역": "Korean edition · 390px — one card per row, phone number at a 44px touch target","정책 공지 찾기 도구의 첫 화면 — 검색창, 분야 필터, 공지 카드 10건": "First screen of the policy notice finder — search box, field filters, ten notice cards","390px 화면 — 한 줄에 카드 하나, 44px 터치 영역": "390px screen — one card per row, 44px touch targets","기능": "Features","여섯 가지만 합니다. 검색하고, 거르고, 전화합니다.": "Six things only: search, filter, call.","제목·분야 검색": "Search by title or field","부분 일치로 걸러 일치한 글자를 형광으로 표시합니다. / 키로 검색창에, Esc 로 지웁니다.": "Partial match, with the hit highlighted. <code>/</code> jumps to the search box, <code>Esc</code> clears it.","여섯 분야 칩에 분야별 건수를 붙였습니다. 선택 상태는 aria-pressed 로 노출합니다.": "Six field chips, each with its count; the selected one is exposed through aria-pressed.","결과 수": "Result count","검색과 필터에 맞춰 즉시 갱신합니다. 처음 10건, ‘안전’으로 두 건.": "Updates as you type: ten at first, two for ‘safety’.","빈 결과": "Empty state","맞는 공지가 없으면 안내와 함께 조건 초기화 버튼을 보입니다.": "When nothing matches, a note and a clear-filters button.","연락처": "Phone numbers","담당과 번호를 tel: 링크로 두어 폰에서 눌러 바로 통화합니다.": "Each desk number is a tel: link, so a tap on a phone calls it.","접근성·모바일": "Access & mobile","h1 하나, aria-live 결과 영역, 포커스 링, 움직임 줄이기 존중. 390px 가로 넘침 0, 터치 44px.": "One h1, an aria-live result area, focus rings, reduced-motion respected. No overflow at 390px, 44px targets.","데이터와 배포": "Data & deployment","policy-notice-finder.html 한 파일 (빌드 없음)": "<code>policy-notice-finder.html</code> — one file, no build","화면 안 const 정책공지 배열 10건 — 샘플": "A <code>const notices</code> array inside the page — 10 sample rows","실데이터": "Real data","같은 형식으로 배열을 바꿔 넣으면 그대로 동작": "Swap the array for the same shape and the tool just works","서체": "Type","IBM Plex Sans KR · Mono 자체 호스팅": "IBM Plex Sans KR · Mono, self-hosted","바깥으로 나가는 값": "Values leaving the page","0 — 외부 API·CDN·저장 없음": "0 — no external API, CDN or storage","검증": "Verification","2026-12-11 라이브 실측.": "Measured on the live site, 11 Dec 2026.","100.0 A+ · P0 게이트 4/4 · 1920/390 넘침 0 · 콘솔 오류 0": "100.0 A+ · P0 gates 4/4 · no overflow at 1920/390 · 0 console errors","기능 스모크": "Function smoke","10건 → ‘안전’ 2건 · 분야 필터 · 빈 결과/초기화 · 단축키 · tel:": "10 notices → 2 for ‘safety’ · field filter · empty state/reset · shortcuts · tel:","외부 요청": "External requests","0건 (자체 호스팅 폰트만)": "0 (self-hosted fonts only)","행정안전부 대변인실 업무를 가정한 단일 HTML 도구 · v1.2.0": "A single HTML tool built around a MOIS Spokesperson's Office workflow · v1.2.0","샘플 데이터 · 외부 API 없음": "Sample data · no external API","관련": "Related","최종 갱신 2026-12-11": "Last updated 11 Dec 2026",
/* 2026-12-15 첫 화면·실측·처리 위치·밝은 종이 추가 */
"공지·안내를 받는 담당자 · 업무 유틸 · 2026-12": "For the people on the receiving end of notices · work utility · 2026-12",
"공지 목록에서, 담당과와 번호를 찾는 일.": "Finding the desk and the phone number in a list of notices.",
"정책 공지·안내문을 받으면 누가 담당인지, 어디로 전화할지 찾느라 목록을 다시 뒤집니다. 이 도구는 제목과 분야로 걸러 담당과와 전화번호를 바로 보여 줍니다. 빌드도 서버도 외부 API도 없이 파일 하나로 도는데, 화면 안에는 행정안전부 대변인실 공지 10건이 샘플로 들어 있습니다.": "A policy notice arrives, and the list gets turned over again to find who owns it and where to call. This tool filters by title and field and puts <b>the desk and the phone number</b> in front of you. It runs from one file with no build, no server and no external API; the screen holds ten notices from the Ministry of the Interior and Safety's spokesperson office as a sample.",
"지금": "Today",
"여기서는": "Here",
"긴 공지 목록을 위에서부터 읽어 담당과를 찾는다": "the long notice list is read from the top to find the owning desk",
"제목·분야 두 글자로 걸러 바로 보인다": "two letters of a title or field narrow it and the row shows",
"부서명을 찾은 뒤 전화번호를 따로 찾는다": "the desk name is found, then the number is looked up separately",
"카드마다 담당과와 번호가 붙고, 폰에서는 누르면 걸린다": "every card carries its desk and number, and on a phone a tap dials",
"부서 인수인계 때 누가 무슨 공지를 받았는지 다시 물어본다": "at handover someone is asked again who received which notice",
"공지마다 담당과가 화면에 적혀 그대로 넘긴다": "each notice shows its desk, so it can be handed over as it stands",
"검색 반영": "Search repaint",
"10건 · 이 PC 실측": "10 rows · measured on this PC",
"바깥 요청": "Outside requests",
"0건": "0",
"외부 API·CDN·추적 없음": "no external API, CDN or tracking",
"샘플": "Sample",
"10건 · 6분야": "10 rows · 6 fields",
"배열만 바꾸면 실데이터": "swap the array for real data",
"실측": "Measured",
"잰 것만 숫자로 적고, 표본과 조건과 한계를 같이 둡니다.": "Only measured numbers, each with its sample, conditions and limits.",
"2.1ms — 표본 10건 중 ‘안전’ 입력 1회, 조건 1440px·이 PC·2026-12-15. 두 번의 화면 갱신까지 잰 값이고, 다른 기기에서는 달라집니다": "2.1ms — one typing of ‘안전’ over the 10 samples, 1440px on this PC, 2026-12-15. The figure runs to two repaints and will differ on other machines",
"분야 칩 반영": "Field chip repaint",
"20.6ms — 같은 조건에서 칩 1회 누름. 10장 카드를 다시 그리는 시간이 들어 있습니다": "20.6ms — one chip press under the same conditions, including the repaint of ten cards",
"0건 — 같은 조건, 문서가 부른 요청 9개를 모두 셈. 서체도 저장소에서 셉니다": "0 — same conditions; all nine requests the document makes were counted, fonts included, and every one is its own",
"찾은 건수": "Rows found",
"‘안전’ → 2건 · 전체 10건 — 화면 안 배열 기준. 실제 기관 자료로 잰 값이 아닙니다": "‘안전’ → 2 · 10 in all — against the array inside the page, not against a real agency file",
"한계": "Limits",
"어긋남 보정·유사어 추천은 없습니다. 표본이 10건이라 1,000건 규모의 응답 시간은 재지 않았습니다": "There is no typo correction and no similar-word suggestion. With ten samples the response time at a scale of 1,000 rows was not measured.",
"처리 위치": "Where it runs",
"검색·걸러내기·전화 걸기가 모두 브라우저 안에서 끝나고, 저장(쿠키·DB)도 하지 않습니다": "search, filtering and dialing all finish in the browser, and nothing is stored (no cookies, no database)",
"AI 사용": "AI use",
"없음 — 모델 호출이 0건이라 로컬 모델(Ollama·vLLM)도 필요 없고, 망분리 PC에서도 같은 방식으로 돕니다": "None — zero model calls, so no local model (Ollama, vLLM) is needed and an air-gapped PC works the same way",
"0 — 외부 API·CDN·추적·저장 없음": "0 — no external API, CDN, tracking or storage",
"2026-12-15 라이브 실측 · 위 01 실측과 같은 조건.": "Measured live on 2026-12-15, under the same conditions as 01 above.",
"검색 정확도": "Search accuracy",
"8/8 (100%) — 질의 8건(분야 이름 6 + 제목 낱말 2)의 결과 건수가 데이터에서 손으로 센 기대값과 모두 일치. 표본은 화면 안 10건(합성)이라 실제 기관 자료의 정확도는 아닙니다": "8/8 (100%) — the counts for eight queries (six field names, two title words) all match what was counted by hand from the data. The sample is the ten rows inside the page (synthetic), so this is not an accuracy figure for a real agency file",
};
  var RULES = [["(\\d[\\d,]*)건 표시 중", "g", "$1 shown"]];
  var TITLE_EN = "Policy notice finder · Ministry of the Interior and Safety";
  var META_EN = {"description": "Filter the Ministry of the Interior and Safety's policy notices by title or field and see the responsible division and phone number on one screen. A single HTML file with no build step and no external API.", "og:title": "Policy notice finder · Ministry of the Interior and Safety", "og:description": "Filter policy notices by title and field, with the responsible division and contact number on one screen.", "og:locale": "en_US"};
  var SITE_CSS = ".masthead-top .ls,.foot-top .ls{--ls-line:#CDD6DC;--ls-ink:#0E1A24;border-radius:2px;padding:0;gap:0;" +
    "font-family:'IBM Plex Mono',ui-monospace,'Consolas',monospace;font-weight:500;font-size:11px;letter-spacing:.12em}" +
    ".masthead-top .ls a{min-width:44px;min-height:44px;padding:0;border-radius:2px}" +
    ".masthead-top .ls .ls-sep{display:none}" +
    ".masthead-top .ls a+a{border-left:1px solid var(--ls-line)}" +
    ".masthead-top .ls a[aria-current=\"true\"]{background:#0E1A24;color:#FFF;text-decoration:none}" +
    ".masthead-top .ls a:hover{background:#DDE4E9}";

  var KO = /[\uac00-\ud7af]/;
  var KO_G = /[\uac00-\ud7af]/g;
  var script = document.currentScript || document.querySelector('script[src*="i18n.js"]');
  var ds = (script && script.dataset) || {};
  /* 페이지별 EN 제목·설명 — 같은 스크립트를 쓰는 여러 면이 서로 다른 카드를 갖도록 */
  if (ds.titleEn) TITLE_EN = ds.titleEn;
  if (ds.descEn) META_EN.description = ds.descEn;
  if (ds.ogTitleEn) META_EN['og:title'] = ds.ogTitleEn;
  if (ds.ogDescEn) META_EN['og:description'] = ds.ogDescEn;
  var theme = ds.theme || 'light';
  var slotSel = ds.slot || '';
  var LS_KEY = ds.ls || 'pickle-lang';

  var params;
  try { params = new URLSearchParams(location.search); } catch (e) { params = null; }

  function stored() {
    try {
      var v = localStorage.getItem(LS_KEY);
      return v === 'ko' || v === 'en' ? v : '';
    } catch (e) { return ''; }
  }
  function remember(l) { try { localStorage.setItem(LS_KEY, l); } catch (e) {} }

  function detect() {
    var p = params && String(params.get('lang') || '').toLowerCase();
    if (p === 'ko' || p === 'en') return { lang: p, source: 'url' };
    var s = stored();
    if (s) return { lang: s, source: 'stored' };
    try {
      var tz = (Intl.DateTimeFormat().resolvedOptions().timeZone || '');
      var nl = String(navigator.language || navigator.userLanguage || '').toLowerCase();
      if (tz === 'Asia/Seoul' || /^ko\b/.test(nl) || /^ko-/.test(nl)) return { lang: 'ko', source: 'auto' };
    } catch (e) {}
    return { lang: 'en', source: 'auto' };
  }

  var pick = detect();
  var isEN = pick.lang === 'en';

  function norm(s) { return String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); }

  function lookup(s) {
    var k = norm(s);
    if (!k || !KO.test(k)) return null;
    return Object.prototype.hasOwnProperty.call(DICT, k) ? DICT[k] : null;
  }

  /* Dynamic strings (counts, dates, numbers) — an ordered rule list per site. */
  function eok(n) {
    if (!isFinite(n)) return null;
    var v, u;
    if (n >= 10000) { v = n / 10000; u = 'tn'; }
    else if (n >= 10) { v = n / 10; u = 'bn'; }
    else { v = n * 100; u = 'm'; }
    var d = v >= 100 ? 0 : 1;
    return 'KRW ' + v.toFixed(d).replace(/\.0$/, '') + u;
  }

  function ruleify(s) {
    if (!KO.test(s)) return null;
    /* the DOM may use non-breaking spaces; rules are written with plain ones */
    s = String(s).replace(/[\u00a0\u2007\u202f]/g, ' ').replace(/\s+/g, ' ').trim();
    var out = s;
    for (var i = 0; i < RULES.length; i++) {
      var r = RULES[i], fmt = r[3] || '';
      try {
        if (fmt === 'eok') {
          out = out.replace(new RegExp(r[0], r[1] || 'g'), function (m, g1) {
            var t = eok(parseFloat(String(g1).replace(/,/g, '')));
            return t == null ? m : t;
          });
        } else if (fmt === 'map') {
          /* replacement $n pulls capture n through the dictionary (station names…) */
          out = out.replace(new RegExp(r[0], r[1] || 'g'), function () {
            var caps = Array.prototype.slice.call(arguments, 1, -2);
            return String(r[2]).replace(/\$(\d)/g, function (_, d) {
              var g = caps[Number(d) - 1];
              if (g == null) return '';
              var t = lookup(g);
              return t != null ? t : g;
            });
          });
        } else {
          out = out.replace(new RegExp(r[0], r[1] || 'g'), r[2]);
        }
      } catch (e) { /* noop */ }
    }
    if (out === s) return null;
    var before = (s.match(KO_G) || []).length, after = (out.match(KO_G) || []).length;
    return !after || after <= before * 0.4 ? out : null;
  }

  var ATTRS = ['placeholder', 'aria-label', 'title', 'alt', 'aria-description'];

  function applyAttrs(root) {
    var els = root.querySelectorAll('[placeholder],[aria-label],[title],[alt],[aria-description]');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      for (var j = 0; j < ATTRS.length; j++) {
        var a = ATTRS[j], v = el.getAttribute(a);
        if (!v || !KO.test(v)) continue;
        var t = lookup(v) || ruleify(v);
        if (t != null && t !== v) el.setAttribute(a, t);
      }
    }
  }

  /* A text node inside <pre>/<code> can hold several lines; translate line by line so the
     terminal layout and its indentation survive. */
  function applyLines(n) {
    var raw = n.nodeValue;
    if (raw.indexOf('\n') < 0) return null;
    var lines = raw.split('\n'), hit = false;
    for (var i = 0; i < lines.length; i++) {
      var m = lines[i].match(/^(\s*)([\s\S]*?)(\s*)$/);
      if (!m || !KO.test(m[2])) continue;
      var t = lookup(m[2]) || ruleify(m[2]);
      if (t != null) { lines[i] = m[1] + t + m[3]; hit = true; }
    }
    return hit ? lines.join('\n') : null;
  }

  function applyTextNodes(root) {
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var jobs = [], n, t, r;
    while ((n = walker.nextNode())) {
      if (!n.nodeValue || !KO.test(n.nodeValue)) continue;
      var p = n.parentElement;
      if (p && p.closest('script,style,noscript')) continue;
      t = lookup(n.nodeValue);
      if (t != null) { jobs.push([n, t, 1]); continue; }
      var pl = applyLines(n);
      if (pl != null) { jobs.push([n, pl, 0]); continue; }
      r = ruleify(n.nodeValue);
      if (r != null) jobs.push([n, r, 0]);
    }
    for (var i = 0; i < jobs.length; i++) {
      var node = jobs[i][0], val;
      if (jobs[i][2]) {
        var raw = node.nodeValue;
        var lead = (raw.match(/^\s*/) || [''])[0];
        var trail = (raw.match(/\s*$/) || [''])[0];
        val = lead + jobs[i][1] + trail;
      } else {
        val = jobs[i][1];
      }
      /* writing the same text back would still queue a mutation and spin the observer */
      if (val !== node.nodeValue) node.nodeValue = val;
    }
  }

  /* Block pass: a sentence split by inline markup (<b>, <br>, <em>) is matched whole.
     Interactive or media descendants are never replaced unless the EN edition carries
     its own matching markup, so links, buttons, images and players keep working. */
  var BLOCK_SEL = 'h1,h2,h3,h4,h5,h6,p,li,td,th,summary,figcaption,dt,dd,blockquote,caption,label,div,strong,em,b,small';
  var GUARD = 'a,button,input,select,textarea,img,svg,video,iframe,audio,[role="button"],[onclick]';

  function applyBlocks(root) {
    var els = root.querySelectorAll(BLOCK_SEL);
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (!el.children.length) continue;
      if (!KO.test(el.textContent)) continue;
      var t = lookup(el.innerText) || lookup(el.textContent);
      if (t == null) continue;
      if (el.querySelector(GUARD) && t.indexOf('<a ') === -1 && t.indexOf('<button') === -1) continue;
      /* never throw away ids, tables, lists, lists of charts or media — the page's own
         scripts look these up after load */
      if (el.querySelector('[id],table,ul,ol,svg,canvas,pre,img,video,iframe,audio,input,select,textarea')
          && t.indexOf('id=') < 0) continue;
      /* idempotent: a translation that still holds Korean (a source filename, a hanja cell)
         must not be re-applied on every pass, or the observer would spin forever */
      if (el.getAttribute('data-ls-en') === t) continue;
      el.setAttribute('data-ls-en', t);
      el.innerHTML = t;
    }
  }

  function setMeta() {
    if (!isEN) return;
    if (TITLE_EN && document.title !== TITLE_EN) document.title = TITLE_EN;
    for (var k in META_EN) {
      if (!Object.prototype.hasOwnProperty.call(META_EN, k)) continue;
      var el = document.querySelector('meta[name="' + k + '"],meta[property="' + k + '"]');
      if (el) el.setAttribute('content', META_EN[k]);
    }
  }

  function applyAll() {
    applyBlocks(document.body);
    applyTextNodes(document.body);
    applyAttrs(document.body);
    setMeta();
    document.documentElement.lang = 'en';
    document.documentElement.setAttribute('data-lang', 'en');
  }

  /* ── KO/EN control — header slot, fixed pill as fallback ─────────────────── */
  var CSS = '' +
    '.ls{--ls-line:rgba(127,127,127,.42);--ls-hover:rgba(127,127,127,.14);--ls-on:rgba(127,127,127,.20);' +
    '--ls-ink:#0f172a;color:var(--ls-ink);' +
    'display:inline-flex;align-items:center;gap:0;flex:0 0 auto;padding:2px;border:1px solid var(--ls-line);' +
    'border-radius:999px;font:800 12px/1 ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,"Apple SD Gothic Neo","Malgun Gothic",sans-serif;' +
    'letter-spacing:.04em;vertical-align:middle}' +
    '.ls[data-ink="light"]{--ls-ink:#f5f7fa;--ls-line:rgba(255,255,255,.30);--ls-hover:rgba(255,255,255,.12);--ls-on:rgba(255,255,255,.18)}' +
    '.ls a{display:inline-flex;align-items:center;justify-content:center;min-width:44px;min-height:44px;padding:0 10px;' +
    'border-radius:999px;color:var(--ls-ink);text-decoration:none;transition:background-color .18s,color .18s}' +
    '.ls a:hover{background:var(--ls-hover)}' +
    '.ls a:focus-visible{outline:2px solid currentColor;outline-offset:2px}' +
    '.ls a[aria-current="true"]{background:var(--ls-on);text-decoration:underline;text-underline-offset:3px;text-decoration-thickness:2px}' +
    '.ls-sep{width:1px;height:14px;background:var(--ls-line)}' +
    '.ls .ls-d{display:contents}' +
    '.ls .ls-m{display:none}' +
    '@media (max-width:640px){.ls .ls-d{display:none}.ls .ls-m{display:inline-flex}}' +
    '#ls-fixed{position:fixed;left:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:2147483000;' +
    'background:rgba(18,22,30,.86);color:#f8fafc;--ls-ink:#f8fafc;--ls-line:rgba(255,255,255,.32);' +
    '--ls-hover:rgba(255,255,255,.14);--ls-on:rgba(255,255,255,.22);' +
    '-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);box-shadow:0 6px 22px rgba(0,0,0,.28)}' +
    '#ls-fixed[data-inv="1"]{background:rgba(255,255,255,.92);color:#0f172a;--ls-ink:#0f172a;' +
    '--ls-line:rgba(15,23,42,.18);--ls-hover:rgba(15,23,42,.06);--ls-on:rgba(15,23,42,.12)}' +
    '#ls-fixed{box-sizing:border-box}' +
    '@media print{.ls,#ls-fixed{display:none}}';

  function hrefFor(lang) {
    var u;
    try { u = new URL(location.href); } catch (e) { return lang === 'en' ? '?lang=en' : '?lang=ko'; }
    u.searchParams.set('lang', lang);
    return u.pathname + (u.search || '') + u.hash;
  }

  function esc(s) { return String(s).replace(/"/g, '%22').replace(/</g, '%3C'); }

  function buildSwitch() {
    if (document.getElementById('ls-fixed') || document.querySelector('.ls')) return;
    var st = document.createElement('style');
    st.textContent = CSS + SITE_CSS;
    document.head.appendChild(st);

    var box = document.createElement('div');
    box.className = 'ls';
    box.setAttribute('data-ink', ds.ink || 'dark');
    box.setAttribute('role', 'group');
    box.setAttribute('aria-label', isEN ? 'Language' : 'Language / 언어');
    box.innerHTML =
      '<span class="ls-d">' +
      '<a href="' + esc(hrefFor('ko')) + '" lang="ko" hreflang="ko" data-set-lang="ko"' + (isEN ? '' : ' aria-current="true"') + '>KO</a>' +
      '<span class="ls-sep" aria-hidden="true"></span>' +
      '<a href="' + esc(hrefFor('en')) + '" lang="en" hreflang="en" data-set-lang="en"' + (isEN ? ' aria-current="true"' : '') + '>EN</a>' +
      '</span>' +
      '<a class="ls-m" href="' + esc(hrefFor(isEN ? 'ko' : 'en')) + '" lang="' + (isEN ? 'ko' : 'en') + '"' +
      ' hreflang="' + (isEN ? 'ko' : 'en') + '" data-set-lang="' + (isEN ? 'ko' : 'en') + '"' +
      ' aria-label="' + (isEN ? 'View in Korean' : 'View in English') + '">' + (isEN ? 'KO' : 'EN') + '</a>';

    var host = null;
    if (slotSel) {
      try { host = document.querySelector(slotSel); } catch (e) { host = null; }
    }
    if (host) host.appendChild(box);
    else { box.id = 'ls-fixed'; document.body.appendChild(box); }

    box.addEventListener('click', function (ev) {
      var a = ev.target.closest ? ev.target.closest('[data-set-lang]') : null;
      if (a) remember(a.getAttribute('data-set-lang'));
    });
  }

  function start() {
    if (isEN) applyAll();
    buildSwitch();
    if (!isEN) return;
    /* run as soon as the page rewrites itself (live dashboards redraw every tick), but
       never re-enter from our own edits */
    /* Re-apply from a macrotask, never from a microtask: a page that redraws itself must be
       allowed to paint, and a cheap periodic sweep covers live dashboards that rewrite text
       between mutations. */
    var timer = null;
    function pass() {
      timer = null;
      try { applyAll(); } catch (e) { /* noop */ }
    }
    function schedule() { if (!timer) timer = setTimeout(pass, 0); }
    var obs = new MutationObserver(schedule);
    obs.observe(document.body, { childList: true, subtree: true, characterData: true });
    var sweeps = 0;
    var sweep = setInterval(function () {
      pass();
      if (++sweeps > 60) clearInterval(sweep);   /* ~9 s of cover for live redraws */
    }, 150);
  }

  function boot() {
    var delay = Number(ds.delay || 0);
    if (ds.when === 'load') setTimeout(start, delay || 150);
    else start();
  }
  if (document.readyState === 'complete') boot();
  else if (ds.when === 'load') window.addEventListener('load', boot);
  else if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  /* 페이지 스크립트가 같은 사전을 읽을 수 있게 — 영문 화면에서 검색·필터가 번역된 글자를 대상으로 돌도록 */
  window.__lsLookup = function (s) { return lookup(s); };
  window.__lsPick = pick;
})();
