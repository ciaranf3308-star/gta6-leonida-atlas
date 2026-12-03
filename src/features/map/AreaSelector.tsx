/**
 * Area breadcrumb (DESIGN §6.3, step 4) — the current-area
 * breadcrumb, state first: Leonida › Vice-Dale › Vice City ›
 * Downtown. One tap on any crumb returns to that parent. It lives
 * in the area page header now (v0.34.4: the top-of-map area
 * selector bar is gone — the pill was a dead label at the top
 * level and the search duplicated Ask; area search survives as one
 * row in the filter drawer, and map taps still open area pages).
 * The breadcrumb never touches gameplay layers and never reveals
 * a gameplay record — it only moves the area context.
 */
import { breadcrumbChain, type AreaNode } from '../../domain/geography';

export function AreaBreadcrumb({
  nodes,
  selectedAreaId,
  onSelectArea,
}: {
  nodes: ReadonlyMap<string, AreaNode>;
  selectedAreaId: string | null;
  onSelectArea: (areaId: string | null) => void;
}) {
  const chain = selectedAreaId
    ? breadcrumbChain(nodes, selectedAreaId)
    : (() => {
        const state = nodes.get('state:leonida');
        return state ? [state] : [];
      })();
  if (chain.length === 0) return null;
  return (
    <nav className="area-breadcrumb" aria-label="Current area">
      {chain.map((crumb, index) => {
        const isLast = index === chain.length - 1;
        const isState = crumb.id === 'state:leonida';
        return (
          <span key={crumb.id} className="area-crumb-wrap">
            {index > 0 && (
              <span className="area-crumb-sep" aria-hidden="true">
                ›
              </span>
            )}
            {isLast ? (
              <span className="area-crumb is-current" aria-current="location">
                {crumb.name}
              </span>
            ) : (
              <button
                type="button"
                className="area-crumb"
                onClick={() => onSelectArea(isState ? null : crumb.id)}
                aria-label={`Go to ${crumb.name}`}
              >
                {crumb.name}
              </button>
            )}
          </span>
        );
      })}
    </nav>
  );
}
