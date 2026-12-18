/**
 * Planning aids for the player: Brainstorm (a menu of options) and the advisor's Briefing.
 * Both are advisory only: they never change the world. Their output is shape-checked
 * like every other AI call, and nation references are validated against the world.
 */
import { z } from 'zod';
import type { AdvisorBriefing, BrainstormFocus, BrainstormIdea, BriefingItem, Risk, WorldState } from '../../../shared/types';
import { config } from '../config';
import { resolveNation } from '../state/world';
import { completeJson } from './client';
import { mockBrainstorm, mockBriefing } from './mock';
import { ADVISOR_BRIEFING_SYSTEM_PROMPT, BRAINSTORM_SYSTEM_PROMPT, advisorBriefingUserPrompt, brainstormUserPrompt } from './prompts';

const RISKS: Risk[] = ['low', 'medium', 'high'];

const ideaSchema = z.object({
  title: z.string().min(1),
  order: z.string().min(1),
  rationale: z.string().default(''),
  risk: z.string().default('medium'),
  targets: z.array(z.string()).default([]),
});
export const brainstormSchema = z.object({ ideas: z.array(ideaSchema).min(1) });

const itemSchema = z.object({ nation: z.string().default(''), text: z.string().min(1) });
export const briefingSchema = z.object({
  headline: z.string().min(1),
  summary: z.string().min(1),
  threats: z.array(itemSchema).default([]),
  opportunities: z.array(itemSchema).default([]),
  recommended_orders: z.array(z.string()).default([]),
});

/** Keep only real, living nations; map names to ids. */
function cleanTargets(state: WorldState, refs: string[]): string[] {
  const ids = refs.map((r) => resolveNation(state, r)?.id).filter((id): id is string => !!id && state.nations[id].alive);
  return [...new Set(ids)].slice(0, 4);
}

function cleanItems(state: WorldState, items: { nation: string; text: string }[]): BriefingItem[] {
  return items.slice(0, 3).map((i) => ({ nation: resolveNation(state, i.nation)?.id ?? '', text: i.text.trim().slice(0, 300) }));
}

export async function brainstorm(state: WorldState, focus: BrainstormFocus, goal: string, queued: string[]): Promise<BrainstormIdea[]> {
  const raw = config.ai.mock
    ? mockBrainstorm(state, focus, goal)
    : await completeJson(
        [
          { role: 'system', content: BRAINSTORM_SYSTEM_PROMPT },
          { role: 'user', content: brainstormUserPrompt(state, focus, goal, queued) },
        ],
        brainstormSchema,
        { temperature: 1.0, maxTokens: 1400, label: 'brainstorm' },
      );
  return raw.ideas.slice(0, 6).map((i) => ({
    title: i.title.trim().slice(0, 80),
    order: i.order.trim().slice(0, 600),
    rationale: i.rationale.trim().slice(0, 400),
    risk: (RISKS as string[]).includes(i.risk.toLowerCase()) ? (i.risk.toLowerCase() as Risk) : 'medium',
    targets: cleanTargets(state, i.targets),
  }));
}

export async function briefing(state: WorldState): Promise<AdvisorBriefing> {
  const raw = config.ai.mock
    ? mockBriefing(state)
    : await completeJson(
        [
          { role: 'system', content: ADVISOR_BRIEFING_SYSTEM_PROMPT },
          { role: 'user', content: advisorBriefingUserPrompt(state) },
        ],
        briefingSchema,
        { temperature: 0.5, maxTokens: 900, label: 'briefing' },
      );
  return {
    turn: state.turn,
    date: state.date,
    headline: raw.headline.trim().slice(0, 140),
    summary: raw.summary.trim().slice(0, 800),
    threats: cleanItems(state, raw.threats),
    opportunities: cleanItems(state, raw.opportunities),
    recommendedOrders: raw.recommended_orders.map((o) => o.trim().slice(0, 300)).filter(Boolean).slice(0, 4),
  };
}
