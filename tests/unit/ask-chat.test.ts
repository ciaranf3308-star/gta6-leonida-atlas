import { describe, expect, it } from 'vitest';
import {
  ASK_CHAT_DEADLINE_MS,
  ASK_CHAT_MAX_MESSAGES,
  ASK_CHAT_STORAGE_KEY,
  ASK_TOOLS_GRACE_MS,
  buildChatHistoryForModel,
  kindKeysInQuestion,
  loadChatHistory,
  resolveFollowUp,
  saveChatHistory,
  type ChatStorage,
  type PersistedChatMessage,
  type SettledTarget,
} from '../../src/features/ask/chat';
import type { Place } from '../../src/domain/types';

function place(overrides: Partial<Place> & { id: string }): Place {
  return {
    title: overrides.id,
    description: '',
    category: 'personal',
    position: { x: 0, y: 0 },
    layerId: 'gyms',
    tags: [],
    region: 'Capri',
    source: { title: 'test', url: 'https://example.com' },
    evidence: 'approximate',
    ...overrides,
  };
}

const delightsPlaces = (count: number, region = 'Port Gellhorn'): Place[] =>
  Array.from({ length: count }, (_, i) =>
    place({
      id: `card-delights-${i}`,
      title: `Delights card ${i}`,
      layerId: 'cards:delights-dancers',
      region,
    }),
  );

const delightsSettled = (places: Place[]): SettledTarget => ({
  kind: 'set',
  label: 'Delights Dancers cards',
  placeIds: places.map((p) => p.id),
  setId: 'delights-dancers',
  layerIds: ['cards:delights-dancers', 'loot-collectibles'],
});

describe('Ask chat — one shared deadline (v0.33.4)', () => {
  it('the single deadline is far under the old ~60 s double timeout', () => {
    expect(ASK_CHAT_DEADLINE_MS).toBeLessThanOrEqual(20_000);
    expect(ASK_TOOLS_GRACE_MS).toBeLessThan(ASK_CHAT_DEADLINE_MS);
  });
});

describe('Ask chat — follow-ups resolve locally against the settled target', () => {
  it('"show me those" re-highlights the settled set — nothing else', () => {
    const places = delightsPlaces(18);
    const result = resolveFollowUp({
      question: 'show me those',
      settled: delightsSettled(places),
      places,
      completedIds: new Set(),
    });
    expect(result).not.toBeNull();
    expect(result!.placeIds).toHaveLength(18);
    expect(result!.label).toContain('Delights Dancers');
    expect(result!.reply).toContain('18 highlighted');
  });

  it('"highlight them" re-highlights the settled set', () => {
    const places = delightsPlaces(18);
    const result = resolveFollowUp({
      question: 'highlight them on the map',
      settled: delightsSettled(places),
      places,
      completedIds: new Set(),
    });
    expect(result?.placeIds).toHaveLength(18);
  });

  it('"only the ones in Capri" narrows the settled set to that area', () => {
    const capri = delightsPlaces(5, 'Capri');
    const gellhorn = delightsPlaces(13, 'Port Gellhorn').map((p, i) => ({
      ...p,
      id: `card-delights-g-${i}`,
    }));
    const places = [...capri, ...gellhorn];
    const result = resolveFollowUp({
      question: 'only the ones in Capri',
      settled: delightsSettled(places),
      places,
      completedIds: new Set(),
    });
    expect(result?.placeIds).toEqual(capri.map((p) => p.id));
    expect(result?.label).toContain('Capri');
  });

  it('"what is left?" filters out the found cards', () => {
    const places = delightsPlaces(18);
    const found = new Set(['card-delights-0', 'card-delights-1']);
    const result = resolveFollowUp({
      question: "what's left?",
      settled: delightsSettled(places),
      places,
      completedIds: found,
    });
    expect(result?.placeIds).toHaveLength(16);
    expect(result?.placeIds).not.toContain('card-delights-0');
    expect(result?.reply).toContain('still to find');
  });

  it('a "left" question with no found set is NOT a follow-up — the tools path must answer it', () => {
    const places = delightsPlaces(18);
    const result = resolveFollowUp({
      question: "what's left?",
      settled: delightsSettled(places),
      places,
    });
    expect(result).toBeNull();
  });

  it('a question naming a DIFFERENT set is a fresh ask, never a follow-up', () => {
    const places = delightsPlaces(18);
    const result = resolveFollowUp({
      question: 'what about Jack of Hearts?',
      settled: delightsSettled(places),
      places,
      completedIds: new Set(),
    });
    expect(result).toBeNull();
  });

  it('"show me the magazines" after Delights is a fresh ask — magazines are not Delights pins', () => {
    const places = delightsPlaces(18);
    const result = resolveFollowUp({
      question: 'show me the magazines',
      settled: delightsSettled(places),
      places,
      completedIds: new Set(),
    });
    expect(result).toBeNull();
  });

  it('"show me the watches" after Delights is a fresh ask — watches are not cards', () => {
    const places = delightsPlaces(18);
    const result = resolveFollowUp({
      question: 'what about the watches?',
      settled: delightsSettled(places),
      places,
      completedIds: new Set(),
    });
    expect(result).toBeNull();
  });

  it('"show me a card near Capri" after gyms is a fresh ask — a gym hosting a card is a gym, not a card', () => {
    // Dynamix Gym hosts a trading card (the db item's locationId
    // is the gym), so itemKindOf calls the gym a card — the layer
    // must win, or the follow-up re-highlights the gym instead of
    // asking for cards.
    const places = [
      place({ id: 'gym:grand-majestic', title: 'Grand Majestic Gym', region: 'Tequesta, Vice City' }),
      place({ id: 'gym:dynamix', title: 'Dynamix Fitness', region: 'Vice City' }),
    ];
    const settled: SettledTarget = {
      kind: 'kind',
      label: 'Gyms',
      placeIds: places.map((p) => p.id),
    };
    const result = resolveFollowUp({
      question: 'Show me a card near Capri',
      settled,
      places,
      itemKindOf: (id) => (id === 'gym:dynamix' ? 'trading-card' : null),
    });
    expect(result).toBeNull();
  });

  it('a loot-collectibles place is still typed by its item — the mixed layer lets the item decide', () => {
    const places = [
      place({ id: 'loot:mag-1', title: 'Magazine 1', layerId: 'loot-collectibles', region: 'Capri' }),
      place({ id: 'loot:card-1', title: 'Card 1', layerId: 'loot-collectibles', region: 'Capri' }),
    ];
    const settled: SettledTarget = {
      kind: 'kind',
      label: 'Loot',
      placeIds: places.map((p) => p.id),
    };
    const result = resolveFollowUp({
      question: 'only the magazines',
      settled,
      places,
      itemKindOf: (id) => (id === 'loot:mag-1' ? 'magazine' : 'trading-card'),
    });
    expect(result?.placeIds).toEqual(['loot:mag-1']);
  });

  it('a real question about an area is a fresh ask, not a refinement', () => {
    const places = delightsPlaces(18);
    const result = resolveFollowUp({
      question: "what's in Capri?",
      settled: delightsSettled(places),
      places,
      completedIds: new Set(),
    });
    expect(result).toBeNull();
  });

  it('a bare area word refines the settled set', () => {
    const capri = delightsPlaces(5, 'Capri');
    const gellhorn = delightsPlaces(13, 'Port Gellhorn').map((p, i) => ({
      ...p,
      id: `card-delights-g-${i}`,
    }));
    const places = [...capri, ...gellhorn];
    const result = resolveFollowUp({
      question: 'in Capri',
      settled: delightsSettled(places),
      places,
      completedIds: new Set(),
    });
    expect(result?.placeIds).toEqual(capri.map((p) => p.id));
  });

  it('a real question that merely mentions the settled kind is a fresh ask — "Where can I train?" after gyms', () => {
    // The (c) probe caught this: "Where can I train?" after a gyms
    // answer re-showed the settled gyms locally, so the
    // dead-connection timing check never ran a model call at all. A
    // leading question word means it is a real question — the
    // finder/tools answer it from the live data instead of
    // re-showing the last answer.
    const gyms = [
      place({ id: 'gym-capri', title: 'Gym Capri', layerId: 'gyms', region: 'Capri' }),
      place({ id: 'gym-vc', title: 'Gym Vice City', layerId: 'gyms', region: 'Vice City' }),
    ];
    const result = resolveFollowUp({
      question: 'Where can I train?',
      settled: {
        kind: 'kind',
        label: 'gyms',
        placeIds: gyms.map((g) => g.id),
        layerIds: ['gyms'],
      },
      places: gyms,
      completedIds: new Set(),
    });
    expect(result).toBeNull();
  });

  it('"gyms in Capri" after a gyms answer narrows the settled gyms to Capri', () => {
    const gyms = [
      place({ id: 'gym-capri', title: 'Gym Capri', layerId: 'gyms', region: 'Capri' }),
      place({ id: 'gym-vc', title: 'Gym Vice City', layerId: 'gyms', region: 'Vice City' }),
    ];
    const result = resolveFollowUp({
      question: 'gyms in Capri',
      settled: {
        kind: 'kind',
        label: 'gyms',
        placeIds: gyms.map((g) => g.id),
        layerIds: ['gyms'],
      },
      places: gyms,
      completedIds: new Set(),
    });
    expect(result?.placeIds).toEqual(['gym-capri']);
  });

  it('"only the cards" after an area list narrows to the card pins — no other kinds', () => {
    const places = [
      place({ id: 'card-1', title: 'Card', layerId: 'cards:delights-dancers', region: 'Port Gellhorn' }),
      place({ id: 'shop-1', title: 'Shop', layerId: 'shops-food', region: 'Port Gellhorn' }),
      place({ id: 'gym-1', title: 'Gym', layerId: 'gyms', region: 'Port Gellhorn' }),
    ];
    const result = resolveFollowUp({
      question: 'only the cards',
      settled: {
        kind: 'area',
        label: 'Port Gellhorn',
        placeIds: places.map((p) => p.id),
      },
      places,
      completedIds: new Set(),
    });
    expect(result?.placeIds).toEqual(['card-1']);
  });

  it('an area filter with no match is NOT a follow-up — the finder answers the miss honestly', () => {
    const places = delightsPlaces(18, 'Port Gellhorn');
    const result = resolveFollowUp({
      question: 'only the ones in Ambrosia',
      settled: delightsSettled(places),
      places,
      completedIds: new Set(),
    });
    expect(result).toBeNull();
  });

  it('with no settled target, nothing resolves as a follow-up', () => {
    const places = delightsPlaces(18);
    expect(
      resolveFollowUp({
        question: 'show me those',
        settled: null,
        places,
        completedIds: new Set(),
      }),
    ).toBeNull();
  });

  it('a watches answer keeps watches and cards apart inside loot-collectibles', () => {
    const places = [
      place({ id: 'watch-1', title: 'Watch', layerId: 'loot-collectibles', region: 'Capri' }),
      place({ id: 'mag-1', title: 'Magazine', layerId: 'loot-collectibles', region: 'Capri' }),
    ];
    const itemKindOf = (id: string) =>
      id === 'watch-1' ? 'watch' : id === 'mag-1' ? 'magazine' : null;
    const result = resolveFollowUp({
      question: 'only the magazines',
      settled: {
        kind: 'kind',
        label: 'watches',
        // The watches answer settled on the watch only — the
        // magazine was never in the target.
        placeIds: ['watch-1'],
        layerIds: ['loot-collectibles'],
      },
      places,
      completedIds: new Set(),
      itemKindOf,
    });
    // Magazines are not in the settled watches target — fresh ask.
    expect(result).toBeNull();
  });
});

describe('Ask chat — kind words in a question', () => {
  it('detects card, gym and magazine words; "workout" is equipment, not gyms', () => {
    expect(kindKeysInQuestion('show me the cards')).toContain('cards');
    expect(kindKeysInQuestion('where is the nearest gym?')).toContain('gyms');
    expect(kindKeysInQuestion('magazines in Capri')).toContain('magazine');
    expect(kindKeysInQuestion('workout equipment in Capri')).toContain('equipment');
    expect(kindKeysInQuestion('workout equipment in Capri')).not.toContain('gyms');
    expect(kindKeysInQuestion('show me those')).toHaveLength(0);
  });
});

describe('Ask chat — history for the model', () => {
  it('keeps recent turns, short, with the highlight label on assistant turns', () => {
    const history = buildChatHistoryForModel(
      [
        { role: 'user', text: "what's left in Delights?" },
        {
          role: 'assistant',
          text: '17 of 18 Delights Dancers cards left to find.',
          highlightLabel: '17 Delights Dancers cards',
        },
        { role: 'user', text: 'show me those' },
      ],
      6,
    );
    expect(history).toHaveLength(3);
    expect(history[1]!.content).toContain('[highlighted on the map: 17 Delights Dancers cards]');
    expect(history[2]!.content).toBe('show me those');
  });

  it('caps the turns and truncates long text', () => {
    const messages = Array.from({ length: 10 }, (_, i) => ({
      role: (i % 2 === 0 ? 'user' : 'assistant') as 'user' | 'assistant',
      text: `turn ${i} ${'x'.repeat(300)}`,
    }));
    const history = buildChatHistoryForModel(messages, 4);
    expect(history).toHaveLength(4);
    expect(history[0]!.content.length).toBeLessThanOrEqual(241);
  });
});

describe('Ask chat — on-device persistence', () => {
  function memoryStorage(initial?: string): ChatStorage & { store: Record<string, string> } {
    const store: Record<string, string> = initial ? { [ASK_CHAT_STORAGE_KEY]: initial } : {};
    return {
      store,
      getItem: (key: string) => store[key] ?? null,
      setItem: (key: string, value: string) => {
        store[key] = value;
      },
    };
  }

  const saved: PersistedChatMessage[] = [
    {
      role: 'user',
      text: "what's left in Delights?",
      cards: [],
      totalInScope: 0,
      anchorLabel: null,
    },
    {
      role: 'assistant',
      text: '17 of 18 Delights Dancers cards left to find.',
      aiNote: 'Nearest is Vicki, in Port Gellhorn.',
      cards: [
        { placeId: 'card-1', distanceUnits: 1200 },
        { placeId: 'card-2', distanceUnits: null },
      ],
      totalInScope: 17,
      anchorLabel: 'Near Port Gellhorn',
      highlight: { label: '17 Delights Dancers cards', placeIds: ['card-1', 'card-2'] },
    },
  ];

  it('round-trips messages through storage', () => {
    const storage = memoryStorage();
    saveChatHistory(storage, saved);
    expect(loadChatHistory(storage)).toEqual(saved);
  });

  it('drops corrupt or garbage history instead of crashing', () => {
    expect(loadChatHistory(memoryStorage('not json{{'))).toEqual([]);
    expect(loadChatHistory(memoryStorage('{"role":"user"}'))).toEqual([]);
    expect(loadChatHistory(memoryStorage(JSON.stringify([{ role: 'user' }])))).toEqual([]);
    expect(
      loadChatHistory(
        memoryStorage(
          JSON.stringify([
            { role: 'user', text: 'hi', cards: [{ placeId: 'a', distanceUnits: null }] },
          ]),
        ),
      ),
    ).toEqual([
      {
        role: 'user',
        text: 'hi',
        cards: [{ placeId: 'a', distanceUnits: null }],
        totalInScope: 0,
        anchorLabel: null,
      },
    ]);
  });

  it('caps stored history at the max', () => {
    const storage = memoryStorage();
    const many: PersistedChatMessage[] = Array.from({ length: 40 }, (_, i) => ({
      role: 'user' as const,
      text: `q${i}`,
      cards: [],
      totalInScope: 0,
      anchorLabel: null,
    }));
    saveChatHistory(storage, many);
    const loaded = loadChatHistory(storage);
    expect(loaded).toHaveLength(ASK_CHAT_MAX_MESSAGES);
    expect(loaded[0]!.text).toBe(`q${40 - ASK_CHAT_MAX_MESSAGES}`);
  });

  it('a failing storage never throws', () => {
    const broken: ChatStorage = {
      getItem: () => {
        throw new Error('denied');
      },
      setItem: () => {
        throw new Error('denied');
      },
    };
    expect(loadChatHistory(broken)).toEqual([]);
    expect(() => saveChatHistory(broken, saved)).not.toThrow();
    expect(loadChatHistory(null)).toEqual([]);
  });
});
