#!/usr/bin/env node
// Turns official documentation from open-licensed docs repositories into small cited passages for the agents'
// knowledge base (knowledge/_library/<corpus>.jsonl, read by scripts/kb.mjs). Run by hand when the library is
// refreshed, not in the Netlify build:
//
//   node scripts/ingest-library.mjs <dir-with-clones>
//
// <dir-with-clones> holds a clone of each repository in CORPORA (folder name = key) at the commit listed there.
// Each passage keeps the page title, the publisher, the licence and the page's address on the publisher's own
// docs site (never a repository link), so every answer built from it can show where it came from.
// Code samples, tables of contents and markup are dropped; prose and list items are cut into ~550-character pieces.
import fs from 'node:fs';
import path from 'node:path';
import { rel } from './lib.mjs';

const MAX = 550, MIN = 60, PER_PAGE = 16; // the first passages of a page carry its main points

// ------------------------------------------------------------------ corpora
// agents: [pathRegex, [slugs]] rules; a file goes to every agent whose rule matches its path (relative to root).
const CORPORA = {
  mdn: {
    repo: 'mdn/content', commit: '941d0926', root: 'files/en-us', ext: /index\.md$/, parse: 'md',
    cap: (f) => (/^web\/(accessibility\/aria\/reference|http\/reference)\//.test(f) ? 5 : PER_PAGE), // reference pages: the summary is enough
    pub: 'MDN Web Docs (Mozilla)', lic: 'CC BY-SA 2.5 (MDN contributors)',
    url: (f, fm) => fm.slug && `https://developer.mozilla.org/en-US/docs/${fm.slug}`,
    agents: [
      [/^web\/accessibility\//, ['accessibility-specialist']],
      [/^web\/accessibility\/guides\/|^web\/accessibility\/(index|aria\/index)/, ['frontend-engineer', 'ux-architect']],
      [/^web\/css\/guides\/(animations|transitions|easing_functions|motion_path|scroll-driven_animations|view_transitions)\//, ['motion-designer']],
      [/^web\/css\/guides\/(colors|color_adjustment|cascading_variables|properties_and_values_api|media_queries|fonts|text|box_alignment|grid_layout|flexible_box_layout|containment|logical_properties_and_values|cascade|nesting|conditional_rules)\//, ['ui-designer', 'design-systems-lead']],
      [/^web\/css\/guides\/(grid_layout|flexible_box_layout|containment|media_queries|positioned_layout|overflow|display|box_model|cascade|nesting)\//, ['frontend-engineer']],
      [/^web\/http\/(guides\/|reference\/(methods|status)\/|reference\/headers\/(accept|authorization|cache-control|content-type|content-encoding|content-security-policy|cookie|set-cookie|etag|if-none-match|location|origin|retry-after|strict-transport-security|vary|www-authenticate|access-control-[a-z-]+|idempotency-key|link|range|x-forwarded-for|forwarded|referer|referrer-policy|user-agent)(\/|$))/, ['backend-engineer']],
      [/^web\/http\/(guides\/(caching|cors|csp|cookies|compression|conditional_requests|redirections|permissions_policy|content_negotiation|overview|evolution_of_http)|reference\/(headers\/(cache-control|content-security-policy|strict-transport-security|x-frame-options|x-content-type-options|referrer-policy|permissions-policy|cross-origin-.*|set-cookie|vary|etag|location)|status\/(301|302|304|307|308|404|410|429|500|503)))(\/|$)/, ['devops-engineer']],
      [/^web\/security\//, ['security-engineer']],
      [/^web\/http\/(guides\/(csp|cors|cookies|permissions_policy)|reference\/headers\/(content-security-policy|strict-transport-security|x-frame-options|x-content-type-options|referrer-policy|permissions-policy|cross-origin-.*|set-cookie))(\/|$)/, ['security-engineer']],
      [/^web\/security\/(attacks|practical_implementation_guides)\//, ['red-team-reviewer', 'frontend-engineer']],
      [/^web\/performance\//, ['performance-seo-engineer', 'frontend-engineer']],
      [/^web\/progressive_web_apps\/(?!tutorials\/)/, ['mobile-engineer']],
      [/^web\/api\/(service_worker_api|storage_api|cache)\//, ['mobile-engineer', 'edge-ai-engineer']],
      [/^web\/api\/(webgpu_api|web_workers_api)\//, ['edge-ai-engineer']],
      [/^web\/api\/(web_audio_api|canvas_api|webgl_api)\/(?!constants)/, ['creative-technologist']],
    ],
  },
  wcag: {
    repo: 'w3c/wcag', commit: '2766fae', root: 'understanding', ext: /^(20|21|22)\/[a-z0-9-]+\.html$/, parse: 'html',
    pub: 'W3C Web Accessibility Initiative (WAI)', lic: 'W3C Document License',
    url: (f) => `https://www.w3.org/WAI/WCAG22/Understanding/${path.basename(f)}`,
    agents: [
      [/./, ['accessibility-specialist']],
      [/\/(contrast-minimum|contrast-enhanced|non-text-contrast|use-of-color|text-spacing|reflow|resize-text|target-size-minimum|target-size-enhanced|focus-visible|focus-appearance|images-of-text|visual-presentation|content-on-hover-or-focus)\.html$/, ['ui-designer', 'design-systems-lead']],
      [/\/(contrast-minimum|non-text-contrast|use-of-color|images-of-text)\.html$/, ['brand-director']],
      [/\/(headings-and-labels|labels-or-instructions|error-identification|error-suggestion|page-titled|link-purpose-in-context|link-purpose-link-only|reading-level|unusual-words|abbreviations|consistent-identification|non-text-content)\.html$/, ['content-designer']],
      [/\/(animation-from-interactions|pause-stop-hide|three-flashes-or-below-threshold|three-flashes|motion-actuation|timing-adjustable)\.html$/, ['motion-designer', 'creative-technologist']],
      [/\/(consistent-navigation|multiple-ways|bypass-blocks|focus-order|info-and-relationships|meaningful-sequence|consistent-help|redundant-entry|accessible-authentication-minimum|location|on-input|on-focus|error-prevention-legal-financial-data)\.html$/, ['ux-architect']],
      [/\/(name-role-value|keyboard|no-keyboard-trap|focus-order|status-messages|info-and-relationships|label-in-name|pointer-gestures|dragging-movements)\.html$/, ['frontend-engineer', 'qa-engineer']],
      [/\/(orientation|reflow|target-size-minimum|pointer-gestures|motion-actuation|identify-input-purpose)\.html$/, ['mobile-engineer']],
    ],
  },
  owasp: {
    repo: 'OWASP/CheatSheetSeries', commit: 'f9bd7a9', root: 'cheatsheets', ext: /_Cheat_Sheet\.md$/, parse: 'md',
    pub: 'OWASP Cheat Sheet Series', lic: 'CC BY-SA 4.0',
    url: (f) => `https://cheatsheetseries.owasp.org/cheatsheets/${f.replace(/\.md$/, '.html')}`,
    agents: [
      [/^(Authentication|Authorization|Session_Management|Password_Storage|Input_Validation|Cross_Site_Scripting_Prevention|DOM_based_XSS_Prevention|Content_Security_Policy|HTTP_Headers|Secrets_Management|Cross-Site_Request_Forgery_Prevention|Clickjacking_Defense|Third_Party_Javascript_Management|Software_Supply_Chain_Security|NPM_Security|CI_CD_Security|LLM_Prompt_Injection_Prevention|Threat_Modeling|Attack_Surface_Analysis|Logging|Error_Handling|REST_Security|Server_Side_Request_Forgery_Prevention|Unvalidated_Redirects_and_Forwards|File_Upload|HTML5_Security|Cryptographic_Storage|Transport_Layer_Security|Multifactor_Authentication|Forgot_Password|User_Privacy_Protection|Vulnerable_Dependency_Management|Securing_Cascading_Style_Sheets|AI_Agent_Security|Secure_AI_Model_Ops)_Cheat_Sheet/, ['security-engineer']],
      [/^(LLM_Prompt_Injection_Prevention|Threat_Modeling|Attack_Surface_Analysis|Abuse_Case|AI_Agent_Security|Secure_AI_Model_Ops|Vulnerable_Dependency_Management)_Cheat_Sheet/, ['red-team-reviewer']],
      [/^(LLM_Prompt_Injection_Prevention|AI_Agent_Security|Secure_AI_Model_Ops)_Cheat_Sheet/, ['ai-engineer', 'prompt-engineer']],
      [/^(Authentication|Session_Management|Password_Storage|Input_Validation|REST_Security|Server_Side_Request_Forgery_Prevention|File_Upload|Cross-Site_Request_Forgery_Prevention|Logging|Error_Handling|SQL_Injection_Prevention|Query_Parameterization|Database_Security|Mass_Assignment|Multifactor_Authentication|Forgot_Password)_Cheat_Sheet/, ['backend-engineer']],
      [/^(SQL_Injection_Prevention|Query_Parameterization|Database_Security)_Cheat_Sheet/, ['data-engineer']],
      [/^(Cross_Site_Scripting_Prevention|DOM_based_XSS_Prevention|Content_Security_Policy|Clickjacking_Defense|HTML5_Security|Third_Party_Javascript_Management|Securing_Cascading_Style_Sheets)_Cheat_Sheet/, ['frontend-engineer']],
      [/^(CI_CD_Security|Secrets_Management|HTTP_Headers|Content_Security_Policy|NPM_Security|Software_Supply_Chain_Security|Infrastructure_as_Code_Security)_Cheat_Sheet/, ['devops-engineer']],
      [/^(User_Privacy_Protection|Logging|Cookie_Theft_Mitigation)_Cheat_Sheet/, ['privacy-compliance']],
    ],
  },
  spacy: {
    repo: 'explosion/spaCy', commit: 'a83cdd3', root: 'website/docs', ext: /\.mdx$/, parse: 'md',
    pub: 'spaCy (Explosion)', lic: 'MIT',
    url: (f) => { const m = f.match(/^(usage|api|models)\/(.+)\.mdx$/); if (!m || m[2].startsWith('_') || /^v\d/.test(m[2])) return ''; return `https://spacy.io/${m[1]}${m[2] === 'index' ? '' : `/${m[2]}`}`; },
    agents: [
      [/^usage\/|^api\/(language|doc|token|span|matcher|phrasematcher|dependencymatcher|spanruler|entityruler|entityrecognizer|tagger|dependencyparser|lemmatizer|sentencizer|tokenizer|top-level|cli|scorer)\.mdx$/, ['spacy-expert']],
      [/^usage\/(training|index)\.mdx$|^api\/(scorer|cli)\.mdx$/, ['nlp-evaluator']],
      [/^usage\/(index|models)\.mdx$/, ['python-build-engineer']],
    ],
  },
  nltk: {
    repo: 'nltk/nltk', commit: '0ed5528', root: 'nltk/test', ext: /\.doctest$/, parse: 'rst',
    pub: 'NLTK Project', lic: 'Apache-2.0',
    url: (f) => `https://www.nltk.org/howto/${f.replace(/\.doctest$/, '.html')}`,
    agents: [
      [/./, ['nltk-expert']],
      [/^(metrics|classify|chunk|probability|collocations|sentiment|translate|tokenize)\.doctest$/, ['nlp-evaluator']],
    ],
  },
  pyodide: {
    repo: 'pyodide/pyodide', commit: '228fb0c', root: 'docs', ext: /^(usage|project)\/[a-z0-9-]+\.md$/, parse: 'md',
    pub: 'Pyodide', lic: 'MPL-2.0',
    url: (f) => `https://pyodide.org/en/stable/${f.replace(/\.md$/, '.html')}`,
    agents: [[/./, ['pyodide-engineer']], [/^usage\/(webworker|loading-packages|downloading-and-deploying|wasm-constraints)\.md$/, ['edge-ai-engineer', 'python-build-engineer']]],
  },
  react: {
    repo: 'reactjs/react.dev', commit: '15653c0', root: 'src/content', ext: /^(learn|reference\/react)\/[a-z0-9-]+\.md$/, parse: 'md',
    pub: 'React (react.dev)', lic: 'CC BY 4.0',
    url: (f) => `https://react.dev/${f.replace(/\.md$/, '').replace(/\/index$/, '')}`,
    agents: [
      [/./, ['frontend-engineer']],
      [/^learn\/(thinking-in-react|passing-props-to-a-component|your-first-component|importing-and-exporting-components|conditional-rendering|rendering-lists|keeping-components-pure|sharing-state-between-components|reusing-logic-with-custom-hooks)\.md$/, ['design-systems-lead', 'template-systems-engineer']],
    ],
  },
  playwright: {
    repo: 'microsoft/playwright', commit: 'f1b8838', root: 'docs/src', ext: /^[a-z0-9-]+(-js)?\.md$/, parse: 'md',
    pub: 'Playwright (Microsoft)', lic: 'Apache-2.0',
    url: (f, fm) => (/-(java|python|csharp)\.md$|^(release-notes|api)/.test(f) || !fm.id ? '' : `https://playwright.dev/docs/${fm.id}`),
    agents: [[/./, ['qa-engineer']], [/^(accessibility-testing|test-snapshots|aria-snapshots)(-js)?\.md$/, ['accessibility-specialist']]],
  },
  postgres: {
    repo: 'postgres/postgres', commit: 'ea39d58', root: 'doc/src/sgml', ext: /^(config|textsearch|user-manag|indices|datatype|mvcc|queries|perform|ddl|backup|json|client-auth)\.sgml$/, parse: 'sgml',
    pub: 'PostgreSQL Global Development Group', lic: 'PostgreSQL License',
    url: (f, fm) => fm.id && `https://www.postgresql.org/docs/current/${fm.id}.html`,
    agents: [[/./, ['data-engineer']], [/^(client-auth|user-manag)\.sgml$/, ['backend-engineer']]],
  },
  vite: {
    repo: 'vitejs/vite', commit: '10889fa', root: 'docs/guide', ext: /^[a-z-]+\.md$/, parse: 'md',
    pub: 'Vite', lic: 'MIT',
    url: (f) => `https://vite.dev/guide/${f === 'index.md' ? '' : f.replace(/\.md$/, '')}`,
    agents: [
      [/^(features|env-and-mode|build|static-deploy|assets|dep-pre-bundling|performance|troubleshooting|using-plugins|why|index|cli)\.md$/, ['frontend-engineer']],
      [/^(env-and-mode|build|static-deploy|troubleshooting|cli)\.md$/, ['devops-engineer']],
      [/^(build|performance|assets|features)\.md$/, ['performance-seo-engineer']],
      [/^(features|assets|build|using-plugins|env-and-mode)\.md$/, ['template-systems-engineer']],
    ],
  },
  webllm: {
    repo: 'mlc-ai/web-llm', commit: 'df83db6', root: 'docs/user', ext: /\.rst$/, parse: 'rst',
    pub: 'WebLLM (MLC)', lic: 'Apache-2.0',
    url: (f) => `https://webllm.mlc.ai/docs/user/${f.replace(/\.rst$/, '.html')}`,
    agents: [[/./, ['edge-ai-engineer', 'ai-engineer']]],
  },
  diataxis: {
    repo: 'evildmp/diataxis-documentation-framework', commit: '957c09c', root: 'source', ext: /^[a-z-]+\.rst$/, parse: 'rst',
    pub: 'Diátaxis', lic: 'CC BY-SA 4.0',
    url: (f) => (/^(index|colophon|news|translation)\.rst$/.test(f) ? '' : `https://diataxis.fr/${f.replace(/\.rst$/, '')}/`),
    agents: [[/./, ['technical-writer']], [/^(start-here|foundations|compass|map|quality|how-to-use-diataxis)\.rst$/, ['knowledge-curator', 'content-designer']]],
  },
  methods: {
    repo: '18F/methods', commit: '6628c6f', root: '_methods', ext: /\.md$/, parse: 'md',
    pub: '18F Methods (GSA)', lic: 'Public domain (CC0 1.0)',
    url: (f, fm) => fm.permalink && `https://methods.18f.gov${fm.permalink}`,
    agents: [
      [/./, ['ux-researcher']],
      [/^(stakeholder-and-user-interviews|personas|journey-mapping|design-hypothesis|kj-method|mental-modeling|affinity-mapping|prioritization|design-studio|service-blueprint|storyboarding|comparative-analysis|interview-checklist|user-scenarios)\.md$/, ['product-strategist']],
      [/^(card-sorting|heuristic-evaluation|site-mapping|wireframing|prototyping|task-flows|usability-testing|user-scenarios)\.md$/, ['ux-architect']],
      [/^(content-audit|style-tiles|visual-preference-testing)\.md$/, ['content-designer', 'ui-designer']],
      [/^(dot-voting|hopes-and-fears|prioritization|stakeholder-influence-mapping|design-studio|bodystorming)\.md$/, ['delivery-lead']],
    ],
  },
  digitalgov: {
    repo: 'GSA/digitalgov.gov', commit: '4979583', root: 'content/guides', ext: /\.md$/, parse: 'md',
    pub: 'Digital.gov (GSA)', lic: 'Public domain (CC0 1.0)',
    url: (f) => { const p = f.replace(/(_index|index)\.md$/, '').replace(/\.md$/, '/'); return /^(rpa|public-policy|dap|site-scanning)\//.test(p) ? '' : `https://digital.gov/guides/${p}`; },
    agents: [
      [/^hcd\//, ['ux-researcher', 'product-strategist']],
      [/^accessibility-for-teams\//, ['accessibility-specialist', 'content-designer', 'ui-designer', 'qa-engineer']],
      [/^web-analytics-playbook\//, ['growth-analyst']],
      [/^mobile-principles\//, ['mobile-engineer', 'ux-architect']],
      [/^public-participation\//, ['ux-researcher']],
    ],
  },
};
const SKIPPED = [
  ['Python Packaging User Guide (pypa/packaging.python.org)', 'no licence file in the repository, so reuse of its text is not confirmed'],
  ['GitHub Docs (github/docs)', 'text is CC BY 4.0, but its pages live on github.com, and the site links no code-repository hosts'],
];

// ------------------------------------------------------------------ text helpers
const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', mdash: '—', ndash: '–', hellip: '…', rsquo: '’', lsquo: '‘', rdquo: '”', ldquo: '“', copy: '©', reg: '®', trade: '™', times: '×', minus: '−', le: '≤', ge: '≥', ne: '≠', zwsp: '' };
const entities = (s) => s.replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (m, e) => {
  if (e[0] === '#') { const n = e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10); return Number.isFinite(n) ? String.fromCodePoint(n) : ''; }
  return ENT[e.toLowerCase()] ?? m;
});
const inline = (s) => entities(s
  .replace(/\{\{\s*[\w-]+\s*\(\s*"([^"]*)"[^}]*\}\}/g, '$1')     // MDN macros with a text argument, e.g. {{cssxref("color")}}
  .replace(/\{\{[^}]*\}\}/g, '').replace(/\{%[^%]*%\}/g, '').replace(/\{<[^>]*>\}/g, '')
  .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
  .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/\[([^\]]*)\]\[[^\]]*\]/g, '$1')
  .replace(/\{#[\w-]+\}|\{id="[^"]*"[^}]*\}/g, '').replace(/~~[^~]*~~/g, '')
  .replace(/:[a-z:]+:`([^`<]*?)\s*(<[^>]*>)?`/g, '$1')          // rST roles
  .replace(/`([^`<]+?)\s*<[^>]+>`__?/g, '$1')                    // rST links
  .replace(/<[^>]+>/g, ' ')
  .replace(/https?:\/\/\S+/g, '')
  .replace(/[*_`]+/g, '').replace(/\\([\\`*_{}[\]()#+.!-])/g, '$1')
  .replace(/\s+/g, ' ').replace(/\(\s*\)/g, '').trim());

const codeish = (s) => (s.match(/[{}();=<>$]/g) ?? []).length > s.length / 12 || /^(import|from|const|let|var|def|class|npm|pip|python|git)\b/.test(s);

/** Cuts a section's units into passages of at most MAX characters (sentence-split when one unit is too long). */
function pack(units) {
  const out = []; let cur = '';
  const push = () => { if (cur.length >= MIN) out.push(cur); cur = ''; };
  for (let u of units) {
    if (!u || codeish(u)) continue;
    if (u.length > MAX) {
      for (const s of u.match(/[^.!?]+[.!?]+["’”)]*\s*|[^.!?]+$/g) ?? [u]) {
        if (cur.length + s.length > MAX) push();
        cur = `${cur}${cur ? ' ' : ''}${s.trim()}`.slice(0, MAX * 2);
      }
      continue;
    }
    if (cur.length + u.length + 1 > MAX) push();
    cur = cur ? `${cur} ${u}` : u;
  }
  push();
  return out.map((t) => (t.length > MAX + 200 ? `${t.slice(0, MAX).replace(/\s+\S*$/, '')}…` : t));
}

// ------------------------------------------------------------------ parsers → { fm, title, sections: [{ head, units }] }
function frontMatter(text) {
  const fm = {};
  const m = text.match(/^---\n([\s\S]*?)\n---\n?/);
  if (!m) return { fm, body: text };
  for (const line of m[1].split('\n')) { const kv = line.match(/^([A-Za-z_-]+):\s*(.*)$/); if (kv) fm[kv[1]] = kv[2].replace(/^["']|["']$/g, '').trim(); }
  return { fm, body: text.slice(m[0].length) };
}

function parseMd(text) {
  const { fm, body } = frontMatter(text);
  let title = inline(fm.title ?? '');
  const sections = []; let sec = { head: '', units: [] }; sections.push(sec);
  let fence = null, para = [];
  const flush = () => { if (para.length) { const t = inline(para.join(' ')); if (t) sec.units.push(t); } para = []; };
  for (const raw of body.replace(/<!--[\s\S]*?-->/g, '').split('\n')) {
    const line = raw.replace(/\t/g, '  ');
    const f = line.match(/^\s*(```+|~~~+)/);
    if (fence) { if (f && f[1][0] === fence[0] && f[1].length >= fence.length) fence = null; continue; }
    if (f) { flush(); fence = f[1]; continue; }
    const h = line.match(/^(#{1,4})\s+(.*)$/);
    if (h) { flush(); const t = inline(h[2]).replace(/\s*\{#.*\}$/, ''); if (h[1] === '#' && !title) title = t; else { sec = { head: t, units: [] }; sections.push(sec); } continue; }
    if (/^\s*(import|export)\s/.test(line) || /^\s*<\/?[A-Z][\w.]*[^>]*>\s*$/.test(line) || /^\s*\{\{.*\}\}\s*$/.test(line) && !/\(/.test(line)) { flush(); continue; }
    if (/^\s*\|/.test(line)) { flush(); const cells = line.split('|').map((c) => inline(c)).filter(Boolean); if (cells.length > 1 && !/^[-: ]+$/.test(cells.join(''))) sec.units.push(cells.join(' · ')); continue; }
    if (/^\s*([-*+]|\d+[.)])\s+/.test(line)) { flush(); para.push(line.replace(/^\s*([-*+]|\d+[.)])\s+/, '')); continue; }
    if (/^\s*>\s?/.test(line)) { para.push(line.replace(/^\s*>\s?(\[!\w+\])?/, '')); continue; }
    if (!line.trim()) { flush(); continue; }
    if (/^ {4,}\S/.test(line) && !para.length) continue; // indented code
    para.push(line.trim());
  }
  flush();
  return { fm, title, sections };
}

function parseRst(text, doctest = false) {
  const lines = text.split('\n');
  let title = '';
  const sections = []; let sec = { head: '', units: [] }; sections.push(sec);
  let i = 0, para = [], skipIndent = false;
  const flush = () => {
    if (para.length) {
      const joined = para.join('\n');
      const t = inline(para.join(' '));
      if (t && !(doctest && /^\s*(>>>|\.\.\.)/m.test(joined))) sec.units.push(t);
      if (/::\s*$/.test(para[para.length - 1])) skipIndent = true;
    }
    para = [];
  };
  for (; i < lines.length; i++) {
    const line = lines[i], next = lines[i + 1] ?? '';
    if (/^\s*$/.test(line)) { flush(); continue; }
    if (/^\S/.test(line)) skipIndent = false;
    if (skipIndent) continue;
    if (/^\s*>>>/.test(line)) { flush(); skipIndent = false; while (i + 1 < lines.length && lines[i + 1].trim()) i++; continue; }
    if (/^([=\-~^"'`#*+])\1{2,}\s*$/.test(line)) continue; // overline or stray rule
    if (line.trim() && /^([=\-~^"'`#*+])\1{2,}\s*$/.test(next) && next.trim().length >= line.trim().length - 2) {
      flush(); const t = inline(line.trim());
      if (!title) title = t; else { sec = { head: t, units: [] }; sections.push(sec); }
      i++; continue;
    }
    if (/^\.\.\s/.test(line)) { flush(); skipIndent = true; continue; }
    if (/^\s+/.test(line) && !para.length && !/^\s*([-*+]|\d+[.)]|#\.)\s/.test(line)) continue;
    if (/^\s*([-*+]|\d+[.)]|#\.)\s+/.test(line)) { flush(); para.push(line.replace(/^\s*([-*+]|\d+[.)]|#\.)\s+/, '')); continue; }
    para.push(line.trim());
  }
  flush();
  return { fm: {}, title, sections };
}

function htmlToSections(html) {
  const body = html.replace(/<(script|style|nav|header|footer)\b[\s\S]*?<\/\1>/gi, '').replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<(pre|code)\b[^>]*>[\s\S]*?<\/\1>/gi, (m) => (/^<code/i.test(m) && m.length < 80 ? m : ' '));
  const title = inline((body.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) ?? body.match(/<title>([\s\S]*?)<\/title>/i) ?? [])[1] ?? '').replace(/^Understanding (Success Criterion|SC)\s*/i, 'Understanding SC ');
  const sections = []; let sec = { head: '', units: [] }; sections.push(sec);
  for (const part of body.split(/(?=<h[2-4]\b)/i)) {
    const h = part.match(/^<h[2-4][^>]*>([\s\S]*?)<\/h[2-4]>/i);
    if (h) { sec = { head: inline(h[1]), units: [] }; sections.push(sec); }
    const rest = h ? part.slice(h[0].length) : part.replace(/^[\s\S]*?<h1[^>]*>[\s\S]*?<\/h1>/i, '');
    for (const u of rest.split(/<\/?(?:p|li|dd|dt|tr|blockquote|div|section|ul|ol|dl|table|figcaption)\b[^>]*>/i)) { const t = inline(u); if (t) sec.units.push(t); }
  }
  return { fm: {}, title, sections };
}

/** PostgreSQL SGML: one result per <sect1 id>, since each sect1 is its own page on postgresql.org. */
function parseSgml(text) {
  const out = [];
  const clean = text.replace(/<!--[\s\S]*?-->/g, '').replace(/<(programlisting|screen|synopsis|literallayout)\b[\s\S]*?<\/\1>/gi, ' ');
  for (const m of clean.matchAll(/<sect1\s+id="([^"]+)"[^>]*>([\s\S]*?)<\/sect1>/gi)) {
    const [, id, body] = m;
    const r = htmlToSections(body.replace(/<title>([\s\S]*?)<\/title>/i, '<h1>$1</h1>').replace(/<sect[2-4][^>]*>\s*<title>([\s\S]*?)<\/title>/gi, '<h3>$1</h3>').replace(/<\/?para>/gi, '<p>'));
    out.push({ ...r, fm: { id } });
  }
  return out;
}

// ------------------------------------------------------------------ main
function walk(dir, base = dir) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walk(p, base)); else out.push(path.relative(base, p).replace(/\\/g, '/'));
  }
  return out.sort();
}

function ingest(srcRoot, key, c) {
  const root = path.join(srcRoot, key, c.root);
  const rows = []; let pages = 0;
  for (const f of walk(root)) {
    if (!c.ext.test(f)) continue;
    const agents = [...new Set(c.agents.flatMap(([re, slugs]) => (re.test(f) ? slugs : [])))];
    if (!agents.length) continue;
    const text = fs.readFileSync(path.join(root, f), 'utf8');
    const docs = c.parse === 'sgml' ? parseSgml(text) : [c.parse === 'html' ? htmlToSections(text) : c.parse === 'rst' ? parseRst(text, f.endsWith('.doctest')) : parseMd(text)];
    for (const d of docs) {
      const url = c.url(f, d.fm);
      if (!url || !d.title) continue;
      pages++;
      let n = 0;
      for (const s of d.sections) {
        if (/^(see also|specifications|browser compatibility|related|references?|resources|further reading|contributors|table of contents|examples?|syntax|parameters|return value|exceptions|sources|related resources|techniques|test rules|key terms|glossary)\b/i.test(s.head)) continue;
        const head = s.head && s.head !== d.title ? `${s.head}: ` : '';
        for (const t of pack(s.units)) if (n++ < (c.cap?.(f) ?? PER_PAGE)) rows.push({ agents, title: d.title, src: d.title, pub: c.pub, url, lic: c.lic, text: `${head}${t}` });
      }
    }
  }
  return { rows, pages };
}

const srcRoot = process.argv[2];
if (!srcRoot || !fs.existsSync(srcRoot)) { console.error('usage: node scripts/ingest-library.mjs <dir-with-clones>'); process.exit(2); }
const outDir = rel('knowledge', '_library');
fs.mkdirSync(outDir, { recursive: true });
const summary = [];
for (const [key, c] of Object.entries(CORPORA)) {
  if (!fs.existsSync(path.join(srcRoot, key))) { console.warn(`skip ${key}: no clone`); continue; }
  const { rows, pages } = ingest(srcRoot, key, c);
  fs.writeFileSync(path.join(outDir, `${key}.jsonl`), rows.map((r) => JSON.stringify(r)).join('\n') + '\n');
  summary.push({ key, c, pages, passages: rows.length, bytes: fs.statSync(path.join(outDir, `${key}.jsonl`)).size });
  console.log(`${key}: ${pages} pages, ${rows.length} passages`);
}

const readme = `# Official-docs library

Small cited passages from open-licensed official documentation, used by the agents' grounded answers
(\`scripts/kb.mjs\` adds each passage to the knowledge file of the agents listed in its \`agents\` field).
Generated by \`node scripts/ingest-library.mjs <dir-with-clones>\`; do not edit the \`.jsonl\` files by hand.

Each line holds one passage: \`agents\`, \`title\` (page title), \`pub\` (publisher), \`url\` (the page on the
publisher's own docs site), \`lic\` (licence) and \`text\`. Passages are short adaptations of the publishers' text,
with code samples and markup removed, and they stay under each source's licence below. Share-alike sources
(CC BY-SA) stay under the same licence.

| Corpus | Publisher | Licence | Source commit | Pages | Passages |
| --- | --- | --- | --- | --- | --- |
${summary.map((s) => `| ${s.key} | ${s.c.pub} | ${s.c.lic} | ${s.c.repo} @ ${s.c.commit} | ${s.pages} | ${s.passages} |`).join('\n')}

Licence notes: CC BY-SA 2.5 and 4.0 and CC BY 4.0 require attribution (title, publisher and page link on every
passage, shown with every answer) and, for share-alike, that adapted text keeps the same licence. The W3C Document
License allows copies with attribution to W3C. MIT, Apache-2.0, MPL-2.0 and the PostgreSQL License allow reuse
with their notices, which are named here. 18F Methods and Digital.gov are in the public domain (CC0 1.0).

Everyday words: english-common.txt lists everyday English words: the 5,000 most frequent (alphabetic, three letters
or more) in wordfreq 3.1.1, minus words this knowledge base uses over 4x more than English does ("button", "token").
wordfreq's word list data is CC BY-SA 4.0, so this list stays CC BY-SA 4.0. It is made by scripts/everyday-words.py
and never cited in answers; the chat uses it only to tell everyday words ("boss", "Friday") from a question's topic.

Not used:
${SKIPPED.map(([n, why]) => `- ${n}: ${why}.`).join('\n')}
`;
fs.writeFileSync(path.join(outDir, 'README.md'), readme);
console.log(`total ${summary.reduce((a, s) => a + s.passages, 0)} passages, ${(summary.reduce((a, s) => a + s.bytes, 0) / 1e6).toFixed(1)} MB`);
