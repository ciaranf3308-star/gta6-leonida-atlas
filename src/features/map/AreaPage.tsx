/**
 * Area page (DESIGN §6.3, step 4) — a map-overlay surface for one area.
 *
 * Parent crumb at every level, child areas, member locations. The
 * extent is an estimate, labelled as such; when the area has no
 * positioned places the honest empty state shows instead of a
 * camera move: "No positioned places here yet — N named places, all
 * unpositioned". "Show all of Leonida" exits back to the whole map.
 * A member tap opens that place (the existing reveal-one behaviour);
 * a child-area tap isolates that child.
 */
import { useMemo, useState } from 'react';
import { X } from 'lucide-react';
import {
  areaNoExtentMessage,
  breadcrumbChain,
  COUNTY_DISPUTED_LABEL,
  directLocationIds,
  type AreaNode,
} from '../../domain/geography';
import type { GameDatabase } from '../../domain/game-db';
import { AreaBreadcrumb } from './AreaSelector';
import { grabbableInArea } from './grabbable';
import { ICON_COMPONENTS } from './place-icons';

export function AreaPage({
  node,
  nodes,
  db,
  visiblePlaceIds,
  visibleLayerIds,
  onSelectArea,
  onSelectPlace,
  onClose,
}: {
  node: AreaNode;
  nodes: ReadonlyMap<string, AreaNode>;
  db: GameDatabase;
  /** Places passing the current non-area filters (the
   * likelyAreaPlaces feed) — a pinned row shows only for these. */
  visiblePlaceIds: ReadonlySet<string>;
  /** Layer ids currently on — a likely-area row shows only when
   * its layer is on. */
  visibleLayerIds: ReadonlySet<string>;
  onSelectArea: (areaId: string | null) => void;
  onSelectPlace: (placeId: string) => void;
  onClose: () => void;
}) {
  const children = useMemo(
    () =>
      node.childrenIds
        .map((id) => nodes.get(id))
        .filter((child): child is AreaNode => child !== undefined),
    [node, nodes],
  );
  const directMembers = useMemo(
    () => directLocationIds(nodes, node.id),
    [nodes, node.id],
  );
  const namedCount = useMemo(() => {
    let count = 0;
    for (const memberId of node.locationIds) {
      if (db.locations.get(memberId)?.name) count += 1;
    }
    return count;
  }, [node, db]);
  const chain = breadcrumbChain(nodes, node.id);
  const parent = chain.length >= 2 ? chain[chain.length - 2]! : null;
  // v0.33 Lane D (step 6) — the grab list: everything grabbable in
  // this area's subtree, following the active filter. A county's
  // list is the whole county, not just a boundary.
  const grabbable = useMemo(
    () => grabbableInArea(db, node.id, visiblePlaceIds, visibleLayerIds),
    [db, node.id, visiblePlaceIds, visibleLayerIds],
  );
  const [remainingOnly, setRemainingOnly] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const shown = remainingOnly ? grabbable.filter((row) => !row.found) : grabbable;
  return (
    <section className="area-page" aria-label={`Area: ${node.name}`}>
      <header className="area-page-head">
        <AreaBreadcrumb
          nodes={nodes}
          selectedAreaId={node.id}
          onSelectArea={onSelectArea}
        />
        <button
          type="button"
          className="icon-button"
          aria-label="Close area page — show all of Leonida"
          onClick={onClose}
        >
          <X size={18} />
        </button>
      </header>
      <h2>{node.name}</h2>
      <p className="area-page-sub">
        {node.level === 'county' || node.level === 'state'
          ? node.path
          : `${node.path} · ${node.level}`}
        {parent && parent.id !== 'state:leonida'
          ? ` · in ${parent.name}`
          : ''}
      </p>
      {node.countyDisputed && (
        <p className="area-page-dispute" role="status">
          {COUNTY_DISPUTED_LABEL} —{' '}
          {node.countyDisputed.claims
            .map((claim) => {
              const county = nodes.get(`county:${claim.countyId}`);
              const countyName = (county?.name ?? claim.countyId).replace(
                ' County',
                '',
              );
              return `${claim.source} says ${countyName}`;
            })
            .join('; ')}
          .{' '}
          {node.countyDisputed.claims.map((claim) => {
            const county = nodes.get(`county:${claim.countyId}`);
            return county ? (
              <button
                key={claim.countyId}
                type="button"
                className="text-button"
                onClick={() => onSelectArea(county.id)}
              >
                {county.name}
              </button>
            ) : null;
          })}
        </p>
      )}
      <p className="area-page-extent">{node.extentNote}</p>
      {!node.bounds && (
        <p className="area-page-empty" role="status">
          {areaNoExtentMessage(namedCount)}
        </p>
      )}
      {children.length > 0 && (
        <div className="area-page-children">
          <h3>Areas in {node.name}</h3>
          <ul>
            {children.map((child) => (
              <li key={child.id}>
                <button type="button" onClick={() => onSelectArea(child.id)}>
                  <strong>{child.name}</strong>
                  <small>
                    {child.locationIds.length.toLocaleString()} place
                    {child.locationIds.length === 1 ? '' : 's'}
                  </small>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
      <div className="area-page-grabbable">
        <h3>
          Grabbable in {node.name} ({shown.length.toLocaleString()})
        </h3>
        <label className="area-page-remaining-toggle">
          <input
            type="checkbox"
            checked={remainingOnly}
            onChange={() => setRemainingOnly((current) => !current)}
          />
          Remaining only
        </label>
        {shown.length === 0 ? (
          <p className="area-page-empty" role="status">
            Nothing grabbable here with these filters.
          </p>
        ) : (
          <ul>
            {shown.map((row) => {
              const Icon = ICON_COMPONENTS[row.icon];
              const expanded = expandedId === row.item.id;
              return (
                <li
                  key={row.item.id}
                  className={`grabbable-row ${row.found ? 'is-found' : ''}`}
                >
                  <button
                    type="button"
                    className="grabbable-row-button"
                    onClick={() => {
                      if (row.placeId) onSelectPlace(row.placeId);
                      else setExpandedId(expanded ? null : row.item.id);
                    }}
                    aria-expanded={row.likelyArea ? expanded : undefined}
                    aria-label={
                      row.placeId
                        ? `Show ${row.item.name} on the map`
                        : row.likelyArea
                          ? `${row.item.name} — likely area, tap for where to look`
                          : row.item.name
                    }
                  >
                    <span
                      className="grabbable-icon"
                      style={{ color: row.color }}
                      aria-hidden="true"
                    >
                      <Icon size={16} />
                    </span>
                    <span className="grabbable-row-main">
                      <strong>
                        {row.found ? '✓ ' : ''}
                        {row.item.name}
                      </strong>
                      <small>
                        {row.typeLabel}
                        {row.tier ? ` (${row.tier})` : ''}
                        {row.likelyArea ? ' · likely area' : ''}
                      </small>
                    </span>
                  </button>
                  {row.likelyArea && expanded && (
                    <p className="grabbable-hint">
                      {row.hint ?? 'No spot published for this card yet.'}
                      {row.gapReason ? (
                        <> Unmapped — {row.gapReason.reason}</>
                      ) : null}
                    </p>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </div>
      {directMembers.length > 0 && (
        <div className="area-page-members">
          <h3>
            Places in {node.name} ({directMembers.length.toLocaleString()})
          </h3>
          <ul>
            {directMembers.map((memberId) => {
              const location = db.locations.get(memberId);
              const name = location?.name ?? 'Unnamed place';
              return (
                <li key={memberId}>
                  <button type="button" onClick={() => onSelectPlace(memberId)}>
                    <strong>{name}</strong>
                    {!location?.position && <small>No map position yet</small>}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
      <button type="button" className="button area-page-all" onClick={onClose}>
        Show all of Leonida
      </button>
    </section>
  );
}
