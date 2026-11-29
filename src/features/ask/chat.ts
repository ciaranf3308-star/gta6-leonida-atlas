/**
 * Ask Nylah — the chat layer (v0.33.4).
 *
 * The user, 2026-11-29: "my AI chat is wank. Why can't it be a normal
 * AI chat bot I can talk away to that can highlight things in the map
 * once I've settled what I'm looking for..."
 *
 * So Ask is a real chat now:
 * - multi-turn, history kept on-device (localStorage, capped) — the
 *   bot remembers what "those" means;
 * - short replies, never a text wall — the MAP HIGHLIGHT is the
 *   answer, and the text is a line or two plus the count;
 * - follow-ups resolve locally against the settled target ("show me
 *   those", "only the ones in Capri", "what's left?") — no model
 *   call, no wait, and no chance of the model drifting the scope;
 * - ONE shared deadline for a whole submit (router + narration + the
 *   finder AI note all share it). The old flow ran two sequential
 *   30 s calls, so the honest fallback landed at ~58–60 s on a dead
 *   connection. The local finder answer lands immediately regardless;
 *   the deadline only bounds the AI chat.
 *
 * The spoiler rule is unchanged and enforced here, not by the
 * prompt: a follow-up highlight shows ONLY the settled target (or a
 * narrower slice of it) — never extras from other layers. A question
 * naming a NEW set or a NEW kind is a fresh ask, never a follow-up.
 */
import { cardSetForQuestion, normalizeAsk } from './retrieval';
import type { Place } from '../../domain/types';

/** ONE shared deadline for a whole Ask submit — router + narration +
 *  the finder AI note all share it. Far under the old ~60 s. */
export const ASK_CHAT_DEADLINE_MS = 15_000;
/** Grace for the tools path: if the router has not resolved within
 *  this, the local finder answer lands first and the tools answer
 *  replaces it in place when it arrives. */
export const ASK_TOOLS_GRACE_MS = 2_500;
/** On-device chat history — the conversation survives reopening the
 *  sheet. Messages only (role, text, cards, highlight) — never the
 *  key, never proposals, never hints. */
export const ASK_CHAT_STORAGE_KEY = 'leonida-ask-chat-v1';
export const ASK_CHAT_MAX_MESSAGES = 30;

/** What the last answer settled on — the thing "those" refers to. */
export interface SettledTarget {
  kind: 'set' | 'kind' | 'area' | 'place' | 'list';
  /** Display label, e.g. "Delights Dancers cards". */
  label: string;
  placeIds: string[];
  /** When kind === 'set': the set id, so a question naming a
   *  DIFFERENT set is a fresh ask, not a follow-up. */
  setId?: string;
  /** When kind === 'kind': the layer ids the answer drew from. */
  layerIds?: string[];
}

export interface FollowUpResolution {
  placeIds: string[];
  /** Short label for the chip + the reply, e.g. "Delights Dancers cards in Capri". */
  label: string;
  /** One short reply line — the highlight is the answer. */
  reply: string;
}

export interface FollowUpInput {
  question: string;
  settled: SettledTarget | null;
  places: readonly Place[];
  /** Place ids already found/looted — the "what's left?" filter.
   *  Undefined means unknown: a "left" question is then NOT a
   *  follow-up (the tools/finder path must answer it honestly). */
  completedIds?: ReadonlySet<string>;
  /** The database item kind behind a place id, when the place is a
   *  collectible pin — so a follow-up can tell watches from cards
   *  from magazines inside the shared 'loot-collectibles' layer. */
  itemKindOf?: (placeId: string) => string | null | undefined;
}

/** The follow-up kind key of one place: its collectible kind when
 *  known, else its base layer. */
function kindKeyOfPlace(
  place: Place,
  itemKindOf?: (placeId: string) => string | null | undefined,
): string {
  if (place.layerId.startsWith('cards:')) return 'cards';
  // The LAYER is the place's kind when it defines one — a gym that
  // hosts a card is a gym, not a card. The db lookup below matches
  // by locationId, so a trading-card item hosted at Dynamix Gym
  // used to type the whole gym as 'cards': "show me a card near
  // Capri" after a gyms answer re-highlighted Dynamix instead of
  // being a fresh ask. Only the mixed loot-collectibles layer lets
  // the item decide (a magazine, a watch and a card share it).
  const layerKind: Record<string, string> = {
    gyms: 'gyms',
    breakable: 'breakable',
    equipment: 'equipment',
    'loot-heists': 'loot-heists',
    lootable: 'lootable',
    interiors: 'interiors',
  };
  if (layerKind[place.layerId]) return layerKind[place.layerId]!;
  if (place.layerId.startsWith('shops-')) return 'shops';
  if (place.layerId === 'loot-collectibles') {
    const itemKind = kindKeyForItemKind(itemKindOf?.(place.id));
    if (itemKind) return itemKind;
  }
  return baseLayerId(place.layerId);
}

const PRONOUN = /\b(those|them|these|that set|those ones|the ones|that one)\b/;
const ONLY = /\b(only|just)\b/;
const SHOW = /^(show|highlight|put)\b/;
const LEFT = /\b(left|remaining|still to find|not found|not yet|unfound)\b/;
const QUESTION_WORD = /^(what|where|which|how|any|is|are|can|do|does|tell|give|find)\b/;

function baseLayerId(layerId: string): string {
  return layerId.split(':')[0] ?? layerId;
}

/**
 * The kind words a follow-up may name — deliberately more precise
 * than the sanitizer's CROSS_LAYER_KEYWORDS (which conflates watches
 * with cards): a "watches" question after a Delights answer is a
 * fresh ask, not a refinement of the Delights pins.
 */
export const FOLLOWUP_KIND_WORDS: Readonly<Record<string, readonly string[]>> = {
  cards: ['card', 'cards', 'collectible', 'collectable', 'trading card'],
  watches: ['watch', 'watches'],
  meditation: ['meditation', 'meditations'],
  magazine: ['magazine', 'magazines'],
  flamingo: ['flamingo', 'flamingos'],
  vehicle: ['car', 'cars', 'vehicle', 'vehicles', 'rare car'],
  gyms: ['gym', 'gyms', 'fitness', 'train', 'training', 'gains'],
  equipment: ['workout', 'equipment', 'weights', 'bench', 'kettlebell', 'dumbbell'],
  breakable: ['breakable', 'break into', 'break-in', 'burglar', 'burglary'],
  lootable: ['loot', 'lootable', 'rob', 'robbery', 'steal'],
  'loot-heists': ['bank job', 'heist', 'vault'],
  interiors: ['interior', 'interiors', 'enterable', 'go inside'],
  shops: ['shop', 'shops', 'store', 'stores', 'buy'],
};

function wordRegex(word: string): RegExp {
  return new RegExp(`\\b${word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`);
}

/** The kind keys the question names (empty = it names no kind). */
export function kindKeysInQuestion(question: string): Set<string> {
  const q = normalizeAsk(question);
  const keys = new Set<string>();
  for (const [key, words] of Object.entries(FOLLOWUP_KIND_WORDS)) {
    if (words.some((word) => wordRegex(word).test(q))) keys.add(key);
  }
  return keys;
}

/** Map a database item kind to a follow-up kind key. */
export function kindKeyForItemKind(itemKind: string | null | undefined): string | null {
  switch (itemKind) {
    case 'trading-card':
      return 'cards';
    case 'watch':
      return 'watches';
    case 'meditation':
      return 'meditation';
    case 'magazine':
      return 'magazine';
    case 'flamingo':
      return 'flamingo';
    case 'waink-scan':
      return 'waink';
    case 'vehicle-scan':
      return 'vehicle';
    case 'animal':
      return 'animal';
    case 'underwater':
      return 'underwater';
    case 'earbuds':
      return 'earbuds';
    case 'other':
      return 'other';
    default:
      return null;
  }
}

/** The area the question narrows to, if any — matched against the
 *  settled places' own regions, so the area is never invented. A
 *  full region name matches; so does "in <first word>" ("in Rialto"
 *  matches "Rialto Islands"). Longest match wins. */
function areaInQuestion(
  question: string,
  regions: ReadonlyMap<string, string>,
): string | null {
  let best: string | null = null;
  let bestLength = 0;
  for (const [normalized, display] of regions) {
    const firstWord = normalized.split(' ')[0] ?? '';
    const full = question.includes(normalized);
    const inFirst =
      firstWord.length >= 4 && question.includes(`in ${firstWord}`);
    if (!full && !inFirst) continue;
    const length = full ? normalized.length : firstWord.length;
    if (length > bestLength) {
      best = display;
      bestLength = length;
    }
  }
  return best;
}

/**
 * Resolve a follow-up against the settled target — locally, no model
 * call. Returns null when the question is a fresh ask (names a new
 * set or kind, or is a new question entirely), so the normal
 * retrieval/tools path answers it. A resolution is always a
 * NARROWER slice of the settled target — never a wider one, never
 * an extra from another layer.
 */
export function resolveFollowUp(input: FollowUpInput): FollowUpResolution | null {
  const { settled, places } = input;
  if (!settled || settled.placeIds.length === 0) return null;
  const q = normalizeAsk(input.question);
  if (!q) return null;

  // A question naming a NEW set is a fresh ask.
  const namedSet = cardSetForQuestion(input.question);
  if (namedSet && settled.setId && namedSet.id !== settled.setId) return null;

  const byId = new Map(places.map((place) => [place.id, place]));
  const kindKeyOf = (id: string): string | null => {
    const place = byId.get(id);
    return place ? kindKeyOfPlace(place, input.itemKindOf) : null;
  };
  // The kinds the settled target actually holds — for a set answer
  // that is just 'cards'; for an area list it is the mixed kinds
  // on the map. A question naming a kind OUTSIDE this set is a
  // fresh ask ("show me the magazines" after Delights is not a
  // refinement of the Delights pins). A question naming a kind
  // INSIDE it narrows ("only the cards" after an area list).
  const settledKinds = new Set<string>();
  for (const id of settled.placeIds) {
    const key = kindKeyOf(id);
    if (key) settledKinds.add(key);
  }
  const askedKinds = kindKeysInQuestion(input.question);
  for (const key of askedKinds) {
    if (!settledKinds.has(key)) return null;
  }

  // An area reference that names NO area in the map is a miss, not a
  // refinement: "only the ones in Ambrosia" when the settled set has
  // nothing in Ambrosia must not re-highlight the whole set — the
  // finder answers the miss ("nothing in that area — nearest…").
  // The phrase after "in" is the area reference; "in the Delights
  // Dancers set" names a set, not an area, and is a fresh ask too.
  const inPhrase = q.match(/\bin\s+([a-z]+(?: [a-z]+){0,2})/)?.[1] ?? null;
  const allRegions = new Map<string, string>();
  for (const place of places) {
    if (place.region) allRegions.set(normalizeAsk(place.region), place.region);
  }
  if (inPhrase !== null && areaInQuestion(`in ${inPhrase}`, allRegions) === null) {
    return null;
  }

  const regions = new Map<string, string>();
  for (const id of settled.placeIds) {
    const place = byId.get(id);
    if (place?.region) regions.set(normalizeAsk(place.region), place.region);
  }
  const area = areaInQuestion(q, regions);
  const hasPronoun = PRONOUN.test(q);
  const hasOnly = ONLY.test(q);
  const hasShow = SHOW.test(q);
  const asksLeft = LEFT.test(q);
  // A question that only re-names the settled set/kind is a
  // refinement, not a fresh ask — "gyms in Capri" after a gyms
  // answer narrows the settled gyms to Capri. But a real question
  // that merely MENTIONS the kind ("Where can I train?" after gyms)
  // is a fresh ask: it goes through the finder/tools, which answer
  // it from the live data instead of re-showing the last answer.
  // The (c) probe caught the greedy version — the follow-up
  // answered locally, so the dead-connection timing check never
  // ran a model call at all.
  const namesSettledSet = Boolean(namedSet && settled.setId && namedSet.id === settled.setId);
  const namesSettledKind = askedKinds.size > 0;
  const renamesSettled =
    (namesSettledSet || namesSettledKind) && !QUESTION_WORD.test(q);

  // A bare area word after a settled answer is a refinement ("in
  // Capri", "Capri") — but a real question about an area ("what's
  // in Capri?") is a fresh ask.
  const bareAreaRefinement =
    area !== null && !QUESTION_WORD.test(q) && !hasShow && !hasPronoun && !hasOnly;
  const triggers =
    hasPronoun ||
    hasOnly ||
    hasShow ||
    asksLeft ||
    renamesSettled ||
    bareAreaRefinement;
  if (!triggers) return null;
  // "What's left?" needs the found set — without it, the honest
  // answer comes from the tools/finder path, not a guess here.
  if (asksLeft && !input.completedIds) return null;

  let ids = [...settled.placeIds];
  let label = settled.label;
  if (askedKinds.size > 0) {
    const ofKind = ids.filter((id) => {
      const key = kindKeyOf(id);
      return key !== null && askedKinds.has(key);
    });
    if (ofKind.length === 0) return null; // the finder answers the miss honestly
    ids = ofKind;
  }
  if (area !== null) {
    const inArea = ids.filter((id) => byId.get(id)?.region === area);
    if (inArea.length === 0) return null; // the finder answers the miss honestly
    ids = inArea;
    label = `${settled.label} in ${area}`;
  }
  if (asksLeft && input.completedIds) {
    const left = ids.filter((id) => !input.completedIds!.has(id));
    if (left.length === 0) return null; // nothing left — the finder says so
    ids = left;
    label = `${settled.label} — still to find`;
  }
  const count = ids.length;
  const reply =
    asksLeft && area === null
      ? `${count} of the ${settled.label} still to find — highlighted.`
      : `${label} — ${count} highlighted.`;
  return { placeIds: ids, label, reply };
}

// ---------------------------------------------------------------------------
// Conversation history for the model — recent turns only, short.
// The assistant turn carries its highlight label, so the router can
// map "those" / "that set" to the scope it already settled.
// ---------------------------------------------------------------------------

export interface ChatHistoryTurn {
  role: 'user' | 'assistant';
  content: string;
}

export function buildChatHistoryForModel(
  messages: readonly {
    role: 'user' | 'assistant';
    text: string;
    highlightLabel?: string | null;
  }[],
  maxTurns = 6,
): ChatHistoryTurn[] {
  return messages.slice(-maxTurns).map((message) => {
    const text = message.text.length > 240 ? `${message.text.slice(0, 240)}…` : message.text;
    const content =
      message.role === 'assistant' && message.highlightLabel
        ? `${text} [highlighted on the map: ${message.highlightLabel}]`
        : text;
    return { role: message.role, content };
  });
}

// ---------------------------------------------------------------------------
// On-device persistence — the chat thread survives reopening the
// sheet. Messages only; the key, proposals and hint state never
// persist (they are session actions, not conversation).
// ---------------------------------------------------------------------------

export interface PersistedChatMessage {
  role: 'user' | 'assistant';
  text: string;
  aiNote?: string;
  /** Cards as place ids + their anchor distances — rebuildable with
   *  buildAskCard, so the restored thread keeps its cards (name,
   *  area, distance, badges) instead of bare text. */
  cards: { placeId: string; distanceUnits: number | null }[];
  totalInScope: number;
  anchorLabel: string | null;
  highlight?: {
    label: string;
    placeIds: string[];
    /** The settled scope — so a restored thread still resolves
     *  "show me those" and "only the ones in Capri" the same way. */
    kind?: SettledTarget['kind'];
    setId?: string;
    layerIds?: string[];
  };
}

export interface ChatStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

export function loadChatHistory(storage: ChatStorage | null | undefined): PersistedChatMessage[] {
  if (!storage) return [];
  let raw: string | null;
  try {
    raw = storage.getItem(ASK_CHAT_STORAGE_KEY);
  } catch {
    return [];
  }
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const messages: PersistedChatMessage[] = [];
    for (const entry of parsed) {
      if (typeof entry !== 'object' || entry === null) continue;
      const record = entry as Record<string, unknown>;
      if (record['role'] !== 'user' && record['role'] !== 'assistant') continue;
      if (typeof record['text'] !== 'string' || !record['text']) continue;
      const cards = Array.isArray(record['cards'])
        ? (record['cards'] as unknown[])
            .filter(
              (card): card is { placeId: string; distanceUnits: number | null } =>
                typeof card === 'object' &&
                card !== null &&
                typeof (card as Record<string, unknown>)['placeId'] === 'string',
            )
            .map((card) => ({
              placeId: card.placeId,
              distanceUnits:
                typeof card.distanceUnits === 'number' ? card.distanceUnits : null,
            }))
        : [];
      const highlight =
        typeof record['highlight'] === 'object' && record['highlight'] !== null
          ? (() => {
              const h = record['highlight'] as Record<string, unknown>;
              if (typeof h['label'] !== 'string' || !Array.isArray(h['placeIds'])) return undefined;
              const placeIds = (h['placeIds'] as unknown[]).filter(
                (id): id is string => typeof id === 'string',
              );
              const layerIds = Array.isArray(h['layerIds'])
                ? (h['layerIds'] as unknown[]).filter(
                    (id): id is string => typeof id === 'string',
                  )
                : undefined;
              return {
                label: h['label'],
                placeIds,
                ...(typeof h['kind'] === 'string' &&
                ['set', 'kind', 'area', 'place', 'list'].includes(h['kind'])
                  ? { kind: h['kind'] as SettledTarget['kind'] }
                  : {}),
                ...(typeof h['setId'] === 'string' ? { setId: h['setId'] } : {}),
                ...(layerIds && layerIds.length > 0 ? { layerIds } : {}),
              };
            })()
          : undefined;
      messages.push({
        role: record['role'] as 'user' | 'assistant',
        text: record['text'],
        ...(typeof record['aiNote'] === 'string' ? { aiNote: record['aiNote'] } : {}),
        cards,
        totalInScope: typeof record['totalInScope'] === 'number' ? record['totalInScope'] : 0,
        anchorLabel: typeof record['anchorLabel'] === 'string' ? record['anchorLabel'] : null,
        ...(highlight ? { highlight } : {}),
      });
    }
    return messages.slice(-ASK_CHAT_MAX_MESSAGES);
  } catch {
    return [];
  }
}

export function saveChatHistory(
  storage: ChatStorage | null | undefined,
  messages: readonly PersistedChatMessage[],
): void {
  if (!storage) return;
  try {
    storage.setItem(
      ASK_CHAT_STORAGE_KEY,
      JSON.stringify(messages.slice(-ASK_CHAT_MAX_MESSAGES)),
    );
  } catch {
    // Storage full or unavailable — the chat still works in memory.
  }
}
