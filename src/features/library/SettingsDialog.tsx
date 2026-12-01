import { useState } from 'react';
import { atlasRepository } from '../../db/repository';
import { saveLocal, usePersistenceStore, useUserStore } from '../../stores/atlas';
import { Modal } from '../../app/Modal';
import type { Place } from '../../domain/types';
import type { GameDatabase } from '../../domain/game-db';
import IndexPanel from '../categorise/IndexPanel';
import { MatcherPanel } from '../ask/MatcherPanel';
import {
  ASK_CIARAN_FOR_KEY,
  DEFAULT_ASK_MODEL,
  getAskApiKey,
  getAskModel,
  setAskApiKey,
  setAskModel,
} from '../ask/openai';

export default function SettingsDialog({
  onClose,
  onOpenBackup,
  onOpenAbout,
  places,
  offline,
  db,
}: {
  onClose: () => void;
  /** The panel footer used to carry these on every page — they live
   * here now, in the one dedicated settings area. All optional: the
   * dialog also works standalone (tests, deep links). */
  onOpenBackup?: () => void;
  onOpenAbout?: () => void;
  /** All catalogue places — the index panel counts the unnamed ones. */
  places: Place[];
  offline: boolean;
  /** The gameplay database — the card-suggestions section reads it.
   * Optional: without it the section renders its loading state. */
  db?: GameDatabase | null;
}) {
  const preferences = useUserStore((s) => s.preferences);
  const ready = usePersistenceStore((s) => s.ready);
  const [storageMessage, setStorageMessage] = useState('');
  const [askApiKey, setAskApiKeyState] = useState(() => getAskApiKey());
  const [askModel, setAskModelState] = useState(() => getAskModel());
  return (
    <Modal title="ViceWire settings" onClose={onClose}>
      <div className="settings-list">
        {(
          [
            {
              key: 'showLabels',
              title: 'Map labels',
              description: 'Show place names when zoomed in.',
            },
            {
              key: 'clusterMarkers',
              title: 'Group nearby markers',
              description: 'Cluster points to keep dense areas readable.',
            },
            {
              key: 'reducedMotion',
              title: 'Reduce motion',
              description: 'Use immediate map movements and quiet transitions.',
            },
          ] as const
        ).map((option) => (
          <label className="setting-row" key={option.key}>
            <span>
              {option.title}
              <small>{option.description}</small>
            </span>
            <input
              type="checkbox"
              disabled={!ready}
              checked={preferences[option.key]}
              onChange={(e) => {
                const checked = e.currentTarget.checked;
                void saveLocal(() =>
                  atlasRepository.savePreferences({
                    ...useUserStore.getState().preferences,
                    [option.key]: checked,
                  }),
                );
              }}
            />
          </label>
        ))}
      </div>
      <section className="detail-section">
        <h3>Back up my ViceWire</h3>
        <p className="help-text">
          Everything here lives only on this phone. Export one file to keep it — a wipe,
          a new phone, or cleared browser data loses it all. Your OpenAI key is never in
          the file.
        </p>
        <button
          className="button primary"
          type="button"
          disabled={!ready || !onOpenBackup}
          onClick={() => {
            if (onOpenBackup) {
              onClose();
              onOpenBackup();
            }
          }}
        >
          Back up my ViceWire
        </button>
      </section>
      <section className="detail-section">
        <h3>Ask Nylah (AI)</h3>
        <p className="help-text">
          Answers only from this map. Your key stays on this device — never backed up,
          never shown in full, sent to OpenAI only when you ask. Without a key, Ask still
          lists matching places. Anyone with this device could read it — don&apos;t reuse a
          key that protects anything else.
        </p>
        <label className="ask-setting-row" htmlFor="ask-api-key">
          <span>
            OpenAI API key
            <small>Stored only in this browser.</small>
          </span>
          <input
            id="ask-api-key"
            type="password"
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            placeholder="sk-…"
            value={askApiKey}
            onChange={(e) => {
              setAskApiKeyState(e.target.value);
              setAskApiKey(e.target.value);
            }}
          />
        </label>
        <p className="help-text">{ASK_CIARAN_FOR_KEY}</p>
        <label className="ask-setting-row" htmlFor="ask-model">
          <span>
            Model
            <small>Default: {DEFAULT_ASK_MODEL}</small>
          </span>
          <input
            id="ask-model"
            type="text"
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            placeholder={DEFAULT_ASK_MODEL}
            value={askModel}
            onChange={(e) => {
              setAskModelState(e.target.value);
              setAskModel(e.target.value);
            }}
          />
        </label>
        {askApiKey && (
          <button
            className="button"
            type="button"
            onClick={() => {
              setAskApiKeyState('');
              setAskApiKey('');
            }}
          >
            Remove API key
          </button>
        )}
      </section>
      {/* v0.33 D-1: "Sort the unnamed places" lives here now — buried
        in Settings, never advertised (v0.32 open decision 1). v0.32
        step 5 took it out of the primary experience and no lane ever
        re-mounted it, so the typing route §A9.3 depends on was
        unreachable in the app; this is its decided home. It uses the
        same key as Ask above, so its "add your key" action focuses
        that field instead of opening Settings again. */}
      <IndexPanel
        places={places}
        offline={offline}
        onOpenSettings={() => {
          const keyField = document.getElementById('ask-api-key');
          keyField?.scrollIntoView({ block: 'center' });
          keyField?.focus();
        }}
      />
      {/* v0.34.0: "Card suggestions" lives here now — the matcher
        review list used to sit on top of Collections, a wall of
        confirmations above the cards he came to browse. It is a quiet
        section here: open it or ignore it, it never dominates a flow. */}
      <section className="detail-section">
        <MatcherPanel db={db ?? null} />
      </section>
      {/* v0.33 D-4 (focus cut): the "County art" section lived here —
        one AI-painted dusk landscape per county, generated on the
        user's key. Pure decoration: it served no finding, collecting,
        tracking or verifying, and its display surface is gone (the
        county cards it painted for were removed in v0.32 step 5, so
        the generated art rendered nowhere in the app). The generator
        module (features/art/ai-images.ts) went with it. */}
      <section className="detail-section">
        <h3>Storage on this device</h3>
        <p className="help-text">
          Backups protect your work if browser data is cleared — without one, the AI index
          is lost with it.
        </p>
        <button
          className="button"
          disabled={!ready}
          onClick={async () => {
            const persisted = await atlasRepository.requestPersistence();
            setStorageMessage(
              persisted
                ? 'Persistent storage is enabled.'
                : 'Persistent storage not granted — local saves still work. Keep an exported backup.',
            );
          }}
        >
          Protect local storage
        </button>
        {storageMessage && (
          <p role="status" className="help-text">
            {storageMessage}
          </p>
        )}
      </section>
      <section className="detail-section">
        <h3>Keyboard</h3>
        <p className="help-text">
          / to search · Escape to close the selected place or cancel placement · arrow keys to pan
          the focused map · + / − to zoom. Use the marker coordinate form to place a point without a
          mouse.
        </p>
      </section>
      {(onOpenBackup || onOpenAbout) && (
        <section className="detail-section">
          <h3>More</h3>
          <div className="button-row settings-more">
            {onOpenBackup && (
              <button className="button" type="button" onClick={() => { onClose(); onOpenBackup(); }}>
                Backup
              </button>
            )}
            {onOpenAbout && (
              <button className="button" type="button" onClick={() => { onClose(); onOpenAbout(); }}>
                About
              </button>
            )}
          </div>
        </section>
      )}
    </Modal>
  );
}
