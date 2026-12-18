/** HTTP routes. Thin: parse + validate input, call the service, map errors. */
import { Router, type NextFunction, type Request, type Response } from 'express';
import { z } from 'zod';
import { AIError } from '../ai/client';
import { BRAINSTORM_FOCUSES } from '../../../shared/types';
import { ADVISOR_SUGGESTIONS } from '../ai/prompts';
import { config } from '../config';
import * as db from '../db/database';
import { listScenarios, ScenarioError } from '../scenarios';
import * as game from '../services/gameService';

export const api = Router();

type Handler = (req: Request, res: Response) => unknown | Promise<unknown>;
const h = (fn: Handler) => (req: Request, res: Response, next: NextFunction) => {
  Promise.resolve(fn(req, res))
    .then((body) => res.json(body))
    .catch(next);
};
const body = <T extends z.ZodTypeAny>(schema: T, req: Request): z.infer<T> => {
  const r = schema.safeParse(req.body ?? {});
  if (!r.success) throw new game.HttpError(400, r.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`).join('; '));
  return r.data;
};

// Only non-secret info is exposed: never the key.
api.get('/health', h(() => ({ ok: true, aiMode: config.ai.mock ? 'mock' : 'live', model: config.ai.mock ? null : config.ai.model })));

api.get('/scenarios', h(() => listScenarios()));

api.get('/advisor/suggestions', h(() => ADVISOR_SUGGESTIONS));

api.get('/games', h(() => db.listGames()));

api.post(
  '/games',
  h((req) => {
    const b = body(
      z.object({ scenarioId: z.string(), nation: z.string(), startMonth: z.string().optional(), name: z.string().max(80).optional() }),
      req,
    );
    return game.createGame(b.scenarioId, b.nation, b.startMonth, b.name);
  }),
);

api.get('/games/:id', h((req) => game.getGame(req.params.id)));

api.post(
  '/games/:id/turn',
  h((req) => {
    const b = body(z.object({ action: z.string().max(6000).default(''), months: z.number().int().default(1) }), req);
    return game.endTurn(req.params.id, b.action, b.months);
  }),
);

api.post('/games/:id/undo', h((req) => game.undoTurn(req.params.id)));

api.post(
  '/games/:id/brainstorm',
  h((req) => {
    const b = body(
      z.object({
        focus: z.enum(BRAINSTORM_FOCUSES).default('any'),
        goal: z.string().max(300).default(''),
        queued: z.array(z.string().max(800)).max(20).default([]),
      }),
      req,
    );
    return game.brainstorm(req.params.id, b.focus, b.goal, b.queued);
  }),
);

api.post('/games/:id/advisor/briefing', h((req) => game.requestBriefing(req.params.id)));

api.post(
  '/games/:id/advisor',
  h((req) => game.askAdvisor(req.params.id, body(z.object({ message: z.string().min(1).max(3000) }), req).message)),
);

api.post(
  '/games/:id/chat/:nation',
  h((req) => game.sendChat(req.params.id, req.params.nation, body(z.object({ message: z.string().min(1).max(3000) }), req).message)),
);

api.post('/games/:id/chat/:nation/conclude', h((req) => game.concludeChat(req.params.id, req.params.nation)));

api.post('/games/:id/saves', h((req) => game.saveGame(req.params.id, body(z.object({ name: z.string().max(80).default('') }), req).name)));

api.get('/saves', h(() => db.listSaves()));

api.post('/saves/:id/load', h((req) => game.loadSave(Number(req.params.id))));

api.delete(
  '/saves/:id',
  h((req) => {
    if (!db.deleteSave(Number(req.params.id))) throw new game.HttpError(404, 'Save not found');
    return { ok: true };
  }),
);

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function errorHandler(err: Error, _req: Request, res: Response, _next: NextFunction) {
  if (err instanceof game.HttpError) return res.status(err.status).json({ error: err.message });
  if (err instanceof ScenarioError) return res.status(400).json({ error: err.message });
  if (err instanceof AIError) return res.status(502).json({ error: `The AI engine failed: ${err.message}` });
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
}
