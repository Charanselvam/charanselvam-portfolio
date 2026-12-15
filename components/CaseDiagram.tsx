import type { CaseStudy } from '@/lib/case-studies/types';

const COLS = 3;
const W = 780;
const NODE_W = 172;
const NODE_H = 46;
const ROW_H = 96;
const PAD_Y = 28;

/** Data-driven architecture diagram in the existing API-hub motif. */
export function CaseDiagram({ nodes, edges }: CaseStudy['diagram']) {
  const rows = Math.max(1, Math.ceil(nodes.length / COLS));
  const height = PAD_Y * 2 + (rows - 1) * ROW_H + NODE_H;

  const pos = new Map<string, { x: number; y: number }>();
  nodes.forEach((n, i) => {
    const row = Math.floor(i / COLS);
    const inRow = Math.min(COLS, nodes.length - row * COLS);
    // Serpentine: odd rows run right-to-left so consecutive nodes stay adjacent.
    const col = row % 2 === 1 ? inRow - 1 - (i % COLS) : i % COLS;
    const gap = W / (inRow + 1);
    pos.set(n.id, { x: gap * (col + 1), y: PAD_Y + row * ROW_H + NODE_H / 2 });
  });

  const label = nodes.map((n) => n.label).join(', ');

  return (
    <svg
      className="dash"
      role="img"
      aria-label={`Architecture diagram: ${label}`}
      width="100%"
      viewBox={`0 0 ${W} ${height}`}
      fill="none"
      style={{ color: 'hsl(var(--foreground) / 0.25)', minWidth: '600px' }}
    >
      {edges.map((e, i) => {
        const a = pos.get(e.from);
        const b = pos.get(e.to);
        if (!a || !b) return null;
        return (
          <path
            key={i}
            d={`M${a.x} ${a.y} L${b.x} ${b.y}`}
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray={e.dashed === false ? undefined : '5 5'}
          />
        );
      })}
      {nodes.map((n, i) => {
        const p = pos.get(n.id)!;
        const hub = i === 0;
        return (
          <g key={n.id}>
            <rect
              x={p.x - NODE_W / 2}
              y={p.y - NODE_H / 2}
              width={NODE_W}
              height={NODE_H}
              rx="10"
              fill={hub ? 'var(--amber)' : 'var(--surface)'}
              stroke={hub ? 'var(--amber)' : 'hsl(var(--foreground)/0.18)'}
              strokeWidth="1.5"
            />
            <circle
              className="blink-dot"
              cx={p.x - NODE_W / 2 + 14}
              cy={p.y}
              r="3"
              fill={hub ? 'hsl(30 8% 5%)' : 'var(--amber)'}
              style={{ '--d': `${i * 0.3}s` } as React.CSSProperties}
            />
            <text
              x={p.x + 10}
              y={p.y + 4}
              textAnchor="middle"
              style={{
                fontFamily: 'var(--font-geist-mono)',
                fontSize: '11px',
                letterSpacing: '0.04em',
                fontWeight: 600,
                fill: hub ? 'hsl(30 8% 5%)' : 'hsl(var(--foreground)/0.7)',
              } as React.CSSProperties}
            >
              {n.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
