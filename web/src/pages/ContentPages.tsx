import { useState } from 'react';
import type { Team } from '../lib/types';
import { onLinkClick } from '../lib/router';
import { TIERS } from '../ai/models';
import { deleteModels, useEngine, initEngine } from '../ai/engine';

const Ext = ({ href, children }: { href: string; children: React.ReactNode }) => <a href={href} target="_blank" rel="noopener noreferrer">{children}<span className="sr-only"> (opens in a new tab)</span></a>;
const Page = ({ children }: { children: React.ReactNode }) => <div className="page" tabIndex={0} role="region" aria-label="Page content"><div className="page-inner prose">{children}</div></div>;

const REPO = 'https://github.com/jonathanwmartineza-collab/NLPFinalJM';
const RESEARCH: [string, string][] = [['README.md', 'Research index'], ['01-use-case.md', 'Use case'], ['02-nltk.md', 'NLTK'], ['03-spacy.md', 'spaCy'], ['04-dataset.md', 'Dataset'], ['05-netlify.md', 'Netlify'], ['06-pyodide.md', 'Pyodide'], ['07-architecture.md', 'Architecture']];

const STUDIO_DOCS = ['01-roles.md', '02-app-types.md', '03-ux-ui-standards.md', '04-one-shot-prompting.md', '05-claude-code.md', '06-skills.md', '07-netlify.md', '08-claude-api.md', '09-reference-teardown.md', 'HANDOFF.md', 'MASTER_PROMPT.md', 'OPERATING_MANUAL.md', 'decisions.md', 'how-to-talk-to-your-team.md', 'models.md', 'real-model-test-script.md', 'skills-lock.md', 'skills-matrix.md', 'threat-model.md'];

export function ResourcesPage({ team }: { team: Team }) {
  return (
    <Page>
      <h1>Resources</h1>
      <p className="lede">Everything this free studio relies on. Research dated {team.studio.researchDate}; models, browsers and limits change, so check the sources.</p>
      <h2 id="nlp-final">NLP final project (NLTK + spaCy)</h2>
      <p>This copy of BrainyApp2 is an NLP final project. The <a href="/nlp" onClick={onLinkClick}>NLP Lab</a> shows NLTK running live in your browser and spaCy results built at deploy time, each panel labelled with its library.</p>
      <ul>
        <li><Ext href={REPO}>GitHub repository (NLPFinalJM)</Ext> · <Ext href={`${REPO}#readme`}>README with deploy steps</Ext></li>
        <li><Ext href="https://claude.ai/artifact/K55JqCeSxXULMmzki6yv73">Final project guide</Ext></li>
        <li>Research: {RESEARCH.map(([f, t], i) => <span key={f}>{i > 0 && ' · '}<Ext href={`${REPO}/blob/main/docs/research/${f}`}>{t}</Ext></span>)}</li>
        <li>Team: <Ext href={`${REPO}/blob/main/docs/expert-roster.md`}>Expert roster</Ext> · <Ext href={`${REPO}/blob/main/docs/agent-brains.md`}>Agent brains (models and personalities)</Ext> · <Ext href={`${REPO}/blob/main/CLAUDE.md`}>CLAUDE.md</Ext> · <Ext href={`${REPO}/tree/main/.claude/agents`}>Agents</Ext> · <Ext href={`${REPO}/tree/main/.claude/skills`}>Skills</Ext> · <Ext href={`${REPO}/tree/main/knowledge`}>Knowledge notes</Ext> · <Ext href={`${REPO}/blob/main/docs/README.md`}>All docs</Ext></li>
        <li>Studio docs: {STUDIO_DOCS.map((f, i) => <span key={f}>{i > 0 && ' · '}<Ext href={`${REPO}/blob/main/docs/${f}`}>{f.replace(/\.md$/, '')}</Ext></span>)} · <Ext href={`${REPO}/tree/main/docs/adr`}>Architecture decisions (adr/)</Ext> · <Ext href={`${REPO}/tree/main/docs`}>docs/ folder</Ext></li>
        <li>Code: <Ext href={`${REPO}/tree/main/nlp`}>Python NLP pipeline (nlp/)</Ext> · <Ext href={`${REPO}/blob/main/netlify.toml`}>netlify.toml</Ext> · <Ext href={`${REPO}/blob/main/requirements.txt`}>requirements.txt</Ext> · <Ext href={`${REPO}/tree/main/tests`}>Tests</Ext></li>
        <li>Libraries: <Ext href="https://www.nltk.org/">NLTK</Ext> · <Ext href="https://www.nltk.org/howto/sentiment.html">NLTK VADER</Ext> · <Ext href="https://spacy.io/">spaCy</Ext> · <Ext href="https://spacy.io/api/entityruler">spaCy EntityRuler</Ext> · <Ext href="https://pyodide.org/">Pyodide</Ext> · <Ext href="https://docs.netlify.com/configure-builds/available-software-at-build-time/">Netlify build software (Python)</Ext></li>
      </ul>
      <h2>On-device AI</h2>
      <ul>
        <li><Ext href="https://webllm.mlc.ai">WebLLM</Ext> (Apache-2.0) by the <Ext href="https://mlc.ai">MLC</Ext> team runs the models in your browser with <Ext href="https://developer.mozilla.org/en-US/docs/Web/API/WebGPU_API">WebGPU</Ext>. <Ext href="https://webllm.mlc.ai/models/">Model list</Ext>.</li>
        {TIERS.map((t) => <li key={t.id}><b>{t.label}</b>: <Ext href={t.source}>{t.f16.replace(/-q4f16_1-MLC$/, '')}</Ext>, needs ≈{t.sizeGb} GB graphics memory, licence <Ext href={t.licenceUrl}>{t.licence}</Ext>{t.attribution ? `. ${t.attribution}.` : '.'}</li>)}
      </ul>
      <h2>Platform documentation</h2>
      <ul>
        <li><Ext href="https://code.claude.com/docs/en/sub-agents">Claude Code subagents</Ext> · <Ext href="https://code.claude.com/docs/en/skills">Claude Code skills</Ext></li>
        <li><Ext href="https://docs.netlify.com/">Netlify documentation</Ext></li>
      </ul>
      <h2>Standards the team follows</h2>
      <ul>
        <li><Ext href="https://www.w3.org/TR/WCAG22/">WCAG 2.2</Ext> · <Ext href="https://www.nngroup.com/articles/ten-usability-heuristics/">Nielsen's 10 heuristics</Ext> · <Ext href="https://web.dev/articles/vitals">Core Web Vitals</Ext> · <Ext href="https://owasp.org/www-project-top-10-for-large-language-model-applications/">OWASP LLM Top 10</Ext></li>
      </ul>
      <h2>Community skills</h2>
      <p>Some of the team's skills come from open-source skill collections published by Anthropic, Vercel and Matt Pocock, each under its own open-source licence. <Ext href="https://www.firecrawl.dev/blog/best-claude-code-skills">An overview of popular Claude Code skills</Ext>.</p>
    </Page>
  );
}

export function GuidePage({ team }: { team: Team }) {
  return (
    <Page>
      <h1>Guide</h1>
      <p className="lede">How to get answers from {team.studio.name}'s {team.agents.length} AI experts, in the browser or in Claude Code.</p>
      <h2>Start in 3 steps</h2>
      <ol>
        <li><b>Turn on the free AI.</b> Pick a model (the recommended one is already selected) and download it once. It runs on your device.</li>
        <li><b>Ask.</b> Type a question for the whole team on the <a href="/" onClick={onLinkClick}>home page</a>, or pick one expert from the list.</li>
        <li><b>Read the answer.</b> In team mode, {team.agents.find((a) => a.slug === 'orchestrator')?.name ?? 'the studio director'} combines the experts' answers into one, and you can open each expert's contribution.</li>
      </ol>
      <h2>Four ways to work</h2>
      <ul>
        <li><b>Ask the whole team</b> for questions that span several areas. The router picks 2 to 4 experts; they answer one after another on your device; the red team checks big decisions.</li>
        <li><b>Ask one expert</b> when you know who you need. Each expert page shows example questions to start from.</li>
        <li><b>One-shot Studio</b> turns a short brief into a complete, accessible web page you can preview, refine and download.</li>
        <li><b>Prompt Library</b> has tested one-shot build prompts. Copy one, or open it in the Studio.</li>
      </ul>
      <h2>Use the team in Claude Code</h2>
      <ol>
        <li>Put the studio's <code>.claude/</code>, <code>knowledge/</code> and <code>prompts/</code> folders in your project and start Claude Code there.</li>
        <li>Ask one expert with <code>@agent-&lt;slug&gt;</code>, for example <code>@agent-ux-architect Design the onboarding flow</code>.</li>
        <li>Ask the whole team with <code>@agent-orchestrator</code> and describe your goal; it plans the work and delegates to the right experts.</li>
      </ol>
      <p>No GPU? Every expert page offers <b>Copy this expert's prompt</b>, which you can paste into any AI chat.</p>
      <h2>How the website works</h2>
      <ul>
        <li>Each expert is defined in one file. At build time a script validates them and turns them into the expert list and short on-device prompts.</li>
        <li>Answers are generated on your device. The only network traffic for AI is the one-time model download from Hugging Face.</li>
        <li>Generated pages run only in a sandbox with no access to this site, your data or the network.</li>
      </ul>
      <h2>Where the experts' answers come from</h2>
      <ul>
        <li>Each expert answers only from its own sourced knowledge notes and the official documentation passages assigned to it, not from the model's memory.</li>
        <li>For every question the app searches those notes (BM25 keyword search) and gives the model only the few passages that match best, up to 10 passages in about 2,800 characters. A question that asks two things is searched part by part, so each part gets its own passages.</li>
        <li>The model must put a source number like [1] after each sentence, and every answer ends with links to the original pages it used.</li>
        <li>If the notes don't cover a question well enough, or it names a product, law or version the notes never mention, the expert says it can't answer from its sourced notes and the model is not called, so it can't guess.</li>
        <li>The experts were stress-tested on hundreds of held-out questions graded for correct facts, correct sources and invented details. Small on-device models can still miss or mix up details, so check the linked sources.</li>
      </ul>
      <h2>Troubleshooting</h2>
      <ul>
        <li><b>“This device can't run the free AI”</b>: use a recent Chrome or Edge on a laptop or desktop, make sure hardware acceleration is on, and update your graphics drivers.</li>
        <li><b>Out of memory</b>: choose the Lite model, close other tabs and apps.</li>
        <li><b>Download stuck</b>: check your connection and free disk space, then try again; finished parts are kept.</li>
        <li><b>“Running in another tab”</b>: only one tab can use the AI at a time. Close the other one and reload.</li>
        <li><b>Projector or bright room</b>: turn on high contrast with the contrast button next to the expert search.</li>
      </ul>
    </Page>
  );
}

export function PrivacyPage() {
  const s = useEngine();
  const [msg, setMsg] = useState('');
  return (
    <Page>
      <h1>Privacy note</h1>
      <p className="lede">Plain-language summary of what this site does with your information. General information, not legal advice.</p>
      <h2>Your messages stay on your device</h2>
      <ul>
        <li>The AI runs in your browser. What you type to the experts and the Studio is processed on your device and is not sent to us or to any AI company.</li>
        <li>Your chats and Studio pages are saved in this browser (localStorage and IndexedDB). Use “Clear options” in any chat or in the Studio: “Clear” erases that tool's work (with Undo), and “Free up space” deletes everything this site stored, including the downloaded model.</li>
        <li>This site has no accounts, no analytics and no cookies.</li>
      </ul>
      <h2>The model download</h2>
      <ul>
        <li>When you turn the AI on, your browser downloads the model you chose from Hugging Face (and a small program file from GitHub). Like any website, they receive your IP address and browser details for that download. Their own privacy policies apply.</li>
        <li>The model is saved in this browser so it doesn't download again. You can delete it here at any time.</li>
      </ul>
      <p><button type="button" className="btn ghost sm" onClick={async () => { await initEngine(); await deleteModels(); setMsg('Downloaded models were deleted from this browser.'); }}>Delete downloaded models</button> <span role="status">{msg}</span>
        {s.storage && <span className="small"> This site uses {(s.storage.usedMb / 1000).toFixed(2)} GB of storage in this browser.</span>}</p>
      <h2>Voice</h2>
      <p>Dictation uses your browser's speech recognition, which may send audio to the browser maker's speech service. Reading answers aloud uses voices on your device.</p>
      <h2>AI-generated content</h2>
      <p>All answers and pages are produced by small AI models. They can be wrong. Review them before you rely on them, and don't treat them as legal, financial or medical advice.</p>
    </Page>
  );
}

export function NotFound() {
  return <Page><h1>Page not found</h1><p>That page doesn't exist. <a href="/" onClick={onLinkClick}>Go back to the team</a>.</p></Page>;
}
