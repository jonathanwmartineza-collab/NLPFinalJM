import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import { BUDGET } from '../../web/src/ai/models';
import { system, groundedSystem, WEB_RULES, EXPERT_TASK, SYNTH_TASK } from '../../web/src/ai/prompts';

const team = JSON.parse(fs.readFileSync('web/public/team.json', 'utf8'));
const lite = JSON.parse(fs.readFileSync('web/src/ai/_generated/agents.json', 'utf8'));

describe('team build output', () => {
  it('publishes every agent (36) with public fields only', () => {
    const n = fs.readdirSync('.claude/agents').filter((f) => f.endsWith('.md') && f !== 'README.md').length;
    expect(n).toBe(36);
    expect(team.agents.length).toBe(n);
    for (const a of team.agents) {
      expect(a).not.toHaveProperty('system');
      for (const k of ['slug', 'name', 'title', 'department', 'personality', 'mission', 'examplePrompts']) expect(a).toHaveProperty(k);
    }
    expect(team.studio.name).toBe('BrainyApp2');
    expect(team.studio).not.toHaveProperty('repoUrl'); // the site links to no code repository
    expect(JSON.stringify(team)).not.toMatch(/github\.com|gitlab\.com|bitbucket\.org/i);
  });
  it('generates a lite on-device prompt for every agent within the context budget', () => {
    expect(Object.keys(lite.agents).length).toBe(36);
    for (const [slug, a] of Object.entries<any>(lite.agents)) {
      expect(a.prompt, slug).toMatch(/^You are \w+/);
      expect(a.prompt, slug).not.toMatch(/Agent tool|Skill tool|\.claude\/|@agent-/);
      for (const task of ['', EXPERT_TASK, SYNTH_TASK]) expect(system(slug, task).length, slug).toBeLessThanOrEqual(BUDGET.systemChars);
      // The grounded head ends with "Sources:", so no cap may cut it before the numbered sources start.
      for (const task of ['', EXPERT_TASK]) expect(groundedSystem(slug, '', task).length, slug).toBeLessThanOrEqual(BUDGET.systemChars);
    }
  });
  it('gives the on-device model whole principles: no line cut off mid-sentence, no Claude Code tool instructions', () => {
    for (const [slug, a] of Object.entries<any>(lite.agents)) {
      for (const l of a.prompt.split('\n').filter((x: string) => x.startsWith('- '))) {
        expect(l, slug).toMatch(/[.!?)…"”]\s*$/);
        expect(l, slug).not.toMatch(/Agent calls|never run commands|Use Read on/);
      }
    }
  });
  it('fits the whole request into a 4,096-token context with margin (≈4 chars/token)', () => {
    // System prompt plus the numbered sources block (grounded answers), history, the question and the reply.
    const worst = (BUDGET.systemChars + BUDGET.knowledgeChars) / 4 + BUDGET.historyChars / 4 + BUDGET.inputChars / 4 + BUDGET.maxTokens;
    expect(worst).toBeLessThanOrEqual(4_096 * 0.85);
    expect(WEB_RULES.length).toBeLessThan(500);
  });
});
