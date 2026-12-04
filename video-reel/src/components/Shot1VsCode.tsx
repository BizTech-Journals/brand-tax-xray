import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';

interface CodeToken {
  text: string;
  color: string;
}

const CODE_LINES: CodeToken[][] = [
  [
    { text: '// ', color: '#64748b' },
    { text: 'brand-tax-xray.tsx — 2am experiment @biz_tech_journals', color: '#64748b' },
  ],
  [
    { text: 'import ', color: '#e75131' },
    { text: '{ ', color: '#F4EBDD' },
    { text: 'useMemo, useRef', color: '#F5C542' },
    { text: ' } ', color: '#F4EBDD' },
    { text: 'from ', color: '#e75131' },
    { text: "'react'", color: '#589358' },
    { text: ';', color: '#F4EBDD' },
  ],
  [],
  [
    { text: 'export const ', color: '#e75131' },
    { text: 'APPLE_UNIT_ECONOMICS', color: '#F5C542' },
    { text: ' = {', color: '#F4EBDD' },
  ],
  [
    { text: '  retailPrice: ', color: '#93c5fd' },
    { text: '999', color: '#F5C542' },
    { text: ', ', color: '#F4EBDD' },
    { text: '// iPhone Pro flagship anchor', color: '#64748b' },
  ],
  [
    { text: '  cogsPct: ', color: '#93c5fd' },
    { text: '0.28', color: '#F5C542' },
    { text: ', ', color: '#F4EBDD' },
    { text: '// $280 BOM silicon + OLED + titanium', color: '#64748b' },
  ],
  [
    { text: '  opsPct: ', color: '#93c5fd' },
    { text: '0.15', color: '#F5C542' },
    { text: ', ', color: '#F4EBDD' },
    { text: '// $150 R&D, iOS, global supply chain', color: '#64748b' },
  ],
  [
    { text: '  brandTaxPct: ', color: '#93c5fd' },
    { text: '0.57', color: '#e75131' },
    { text: ', ', color: '#F4EBDD' },
    { text: '// $569 pure brand equity premium', color: '#64748b' },
  ],
  [{ text: '};', color: '#F4EBDD' }],
  [],
  [
    { text: 'export function ', color: '#e75131' },
    { text: 'computeBrandTax', color: '#F5C542' },
    { text: '(retail: ', color: '#F4EBDD' },
    { text: 'number', color: '#67e8f9' },
    { text: ', cogs: ', color: '#F4EBDD' },
    { text: 'number', color: '#67e8f9' },
    { text: ') {', color: '#F4EBDD' },
  ],
  [
    { text: '  const ', color: '#e75131' },
    { text: 'marginWedge', color: '#F4EBDD' },
    { text: ' = retail - cogs - retail * ', color: '#F4EBDD' },
    { text: '0.15', color: '#F5C542' },
    { text: ';', color: '#F4EBDD' },
  ],
  [
    { text: '  return ', color: '#e75131' },
    { text: 'Math.round((marginWedge / retail) * ', color: '#F4EBDD' },
    { text: '100', color: '#F5C542' },
    { text: ');', color: '#F4EBDD' },
  ],
  [{ text: '}', color: '#F4EBDD' }],
  [],
  [
    { text: 'export function ', color: '#e75131' },
    { text: 'buildBrandAsciiMatrix', color: '#F5C542' },
    { text: '(cols = ', color: '#F4EBDD' },
    { text: '74', color: '#F5C542' },
    { text: ', rows = ', color: '#F4EBDD' },
    { text: '55', color: '#F5C542' },
    { text: ') {', color: '#F4EBDD' },
  ],
  [
    { text: '  const ', color: '#e75131' },
    { text: 'glyphs', color: '#F4EBDD' },
    { text: ' = [', color: '#F4EBDD' },
    { text: "'$', '%', '₹', '+', '18%', '62%', '26%', '#', '@'", color: '#589358' },
    { text: '];', color: '#F4EBDD' },
  ],
  [
    { text: '  const ', color: '#e75131' },
    { text: 'cells', color: '#F4EBDD' },
    { text: ': AsciiCell[] = []; ', color: '#67e8f9' },
    { text: '// 4,070 matrix nodes', color: '#64748b' },
  ],
  [
    { text: '  for ', color: '#e75131' },
    { text: '(let r = 0; r < rows; r++) {', color: '#F4EBDD' },
  ],
  [
    { text: '    for ', color: '#e75131' },
    { text: '(let c = 0; c < cols; c++) {', color: '#F4EBDD' },
  ],
  [
    { text: '      const ', color: '#e75131' },
    { text: 'sdf', color: '#F4EBDD' },
    { text: ' = evaluateBittenAppleSDF(c / cols, r / rows);', color: '#93c5fd' },
  ],
  [
    { text: '      if ', color: '#e75131' },
    { text: '(sdf <= 0) cells.push(mapUnitLayer(c, r, glyphs));', color: '#F4EBDD' },
  ],
  [{ text: '    }', color: '#F4EBDD' }],
  [{ text: '  }', color: '#F4EBDD' }],
  [
    { text: '  return ', color: '#e75131' },
    { text: 'partitionByEconomics(cells, APPLE_UNIT_ECONOMICS);', color: '#F5C542' },
  ],
  [{ text: '}', color: '#F4EBDD' }],
  [],
  [
    { text: 'export function ', color: '#e75131' },
    { text: 'applyCursorRippleWave', color: '#F5C542' },
    { text: '(cell: AsciiCell, px: ', color: '#F4EBDD' },
    { text: 'number', color: '#67e8f9' },
    { text: ', py: ', color: '#F4EBDD' },
    { text: 'number', color: '#67e8f9' },
    { text: ') {', color: '#F4EBDD' },
  ],
  [
    { text: '  const ', color: '#e75131' },
    { text: 'dist', color: '#F4EBDD' },
    { text: ' = Math.hypot(cell.x - px, cell.y - py);', color: '#93c5fd' },
  ],
  [
    { text: '  const ', color: '#e75131' },
    { text: 'radius', color: '#F4EBDD' },
    { text: ' = 165;', color: '#F5C542' },
  ],
  [
    { text: '  if ', color: '#e75131' },
    { text: '(dist >= radius) ', color: '#F4EBDD' },
    { text: 'return ', color: '#e75131' },
    { text: '{ dx: 0, dy: 0, glow: 0 };', color: '#F4EBDD' },
  ],
  [
    { text: '  const ', color: '#e75131' },
    { text: 'force', color: '#F4EBDD' },
    { text: ' = Math.pow(1 - dist / radius, 2) * 18;', color: '#F5C542' },
  ],
  [
    { text: '  const ', color: '#e75131' },
    { text: 'angle', color: '#F4EBDD' },
    { text: ' = Math.atan2(cell.y - py, cell.x - px);', color: '#93c5fd' },
  ],
  [
    { text: '  return ', color: '#e75131' },
    { text: '{ dx: Math.cos(angle) * force, dy: Math.sin(angle) * force, glow: force };', color: '#589358' },
  ],
  [{ text: '}', color: '#F4EBDD' }],
];

export const Shot1VsCode: React.FC = () => {
  const frame = useCurrentFrame(); // 0..128

  const scrollOffset = interpolate(frame, [0, 128], [0, 520], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const cursorBlink = Math.floor(frame / 8) % 2 === 0;
  const activeLine = 10 + (Math.floor(frame / 5) % 22);
  const allLines = [...CODE_LINES, ...CODE_LINES];

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: '#0d1322',
        color: '#F4EBDD',
        fontFamily: "'JetBrains Mono', ui-monospace, monospace",
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* VS Code Title Bar */}
      <div
        style={{
          height: 34,
          background: '#111829',
          borderBottom: '1px solid rgba(255,255,255,0.08)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 16px',
        }}
      >
        <div style={{ display: 'flex', gap: 7 }}>
          <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#e75131' }} />
          <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#F5C542' }} />
          <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#589358' }} />
        </div>
        <span style={{ fontSize: 12, color: 'rgba(244,235,221,0.65)', fontWeight: 600 }}>
          brand-tax-xray.tsx — biztech-journals-xray
        </span>
        <span style={{ fontSize: 11, color: '#F5C542' }}>TS 5.8</span>
      </div>

      {/* Editor Body */}
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        {/* Explorer Sidebar */}
        <div
          style={{
            width: 190,
            background: '#0f1627',
            borderRight: '1px solid rgba(255,255,255,0.07)',
            padding: '12px 10px',
            fontSize: 11.5,
            color: 'rgba(244,235,221,0.65)',
          }}
        >
          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.08em', color: '#F5C542', marginBottom: 10 }}>
            EXPLORER
          </div>
          {[
            '▼ src',
            '  ▼ data',
            '    brandEconomics.ts',
            '  ▼ utils',
            '    asciiMatrix.ts',
            '  ★ brand-tax-xray.tsx',
            '    CheatSheet.tsx',
            '  package.json',
          ].map((item, idx) => (
            <div
              key={idx}
              style={{
                padding: '4px 6px',
                borderRadius: 4,
                background: item.includes('brand-tax-xray') ? 'rgba(245, 197, 66, 0.14)' : 'transparent',
                color: item.includes('brand-tax-xray') ? '#F5C542' : 'rgba(244,235,221,0.72)',
                fontWeight: item.includes('brand-tax-xray') ? 700 : 400,
              }}
            >
              {item}
            </div>
          ))}
        </div>

        {/* Main Code Pane */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          <div
            style={{
              height: 32,
              background: '#111829',
              borderBottom: '1px solid rgba(255,255,255,0.07)',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <div
              style={{
                height: '100%',
                padding: '0 16px',
                background: '#0d1322',
                borderTop: '2px solid #F5C542',
                display: 'flex',
                alignItems: 'center',
                fontSize: 12,
                fontWeight: 700,
                color: '#F4EBDD',
              }}
            >
              TS brand-tax-xray.tsx
            </div>
            <div style={{ padding: '0 16px', fontSize: 12, color: 'rgba(244,235,221,0.45)' }}>
              TS brandEconomics.ts
            </div>
          </div>

          <div style={{ flex: 1, position: 'relative', overflow: 'hidden', padding: '12px 0' }}>
            <div style={{ transform: `translateY(${-scrollOffset}px)` }}>
              {allLines.map((tokens, lineIdx) => {
                const isHighlighted = lineIdx === activeLine;
                return (
                  <div
                    key={lineIdx}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      height: 25,
                      padding: '0 16px',
                      background: isHighlighted ? 'rgba(245, 197, 66, 0.08)' : 'transparent',
                      fontSize: 13.5,
                      whiteSpace: 'pre',
                    }}
                  >
                    <span
                      style={{
                        width: 34,
                        textAlign: 'right',
                        marginRight: 18,
                        color: isHighlighted ? '#F5C542' : 'rgba(244,235,221,0.28)',
                        fontSize: 12,
                      }}
                    >
                      {lineIdx + 1}
                    </span>
                    <span>
                      {tokens.map((tok, tIdx) => (
                        <span key={tIdx} style={{ color: tok.color }}>
                          {tok.text}
                        </span>
                      ))}
                      {isHighlighted && cursorBlink && (
                        <span
                          style={{
                            display: 'inline-block',
                            width: 8,
                            height: 16,
                            background: '#F5C542',
                            marginLeft: 3,
                            verticalAlign: 'middle',
                          }}
                        />
                      )}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div
            style={{
              height: 88,
              background: '#090e1a',
              borderTop: '1px solid rgba(255,255,255,0.09)',
              padding: '8px 14px',
              fontSize: 11.5,
              lineHeight: 1.45,
            }}
          >
            <div style={{ color: '#F5C542', fontWeight: 700 }}>
              TERMINAL · zsh — npm run dev
            </div>
            <div style={{ color: '#589358' }}>
              ✓ VITE v6.3.5 ready in 184 ms · 4,070 ASCII matrix nodes compiled
            </div>
            <div style={{ color: '#F4EBDD' }}>
              ➜  Local: <span style={{ color: '#67e8f9', textDecoration: 'underline' }}>http://localhost:5173/</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
