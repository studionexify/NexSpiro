// Batch reverse-verifier: slices fixtures headlessly, parses the G-code and runs the LOCKED mathAssertions
// against it, using the slicer's declared per-move geometry. Every (target, profile) is one `it`; every
// assertion is one row in report.json / report.md (failure count, first 5 failures, feature breakdown).
import { afterAll, describe, expect, it } from 'vitest';
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { slice, slotFromConfig } from '../../src/engine/slicer';
import { box, cylinder, tee } from '../fixtures';
import type { Config } from '../../src/profiles/settings';
import {
  LINE_WIDTH_KEYS, PLANAR_THETA_MAX_DEG, PRINTER, PROFILE_BOUNDARY, PROFILE_EXTREME, PROFILES,
  cfgWith, errorRow, M, meshOf, outerWallWidth, pointsOf, REPORT_FIRST_FAILURES,
  standardRows, toRows, type Profile, type Row, type VolCtx,
} from './runner';

const HERE = fileURLToPath(new URL('.', import.meta.url));

/** Runner-declared expectations (not in the locked spec): the vase base skip and the continuity travel bound. */
const VASE_BASE_LAYERS = 3;
const VASE_MAX_JUMP_MM = 0.5;
const MOTION_Z_START = 2; // motionex recipe mask z_start (mm)
/** z_weave: weave.ts skips the first three layers (li < 3: solid base), so only layers 3.. are woven. */
const WEAVE_FIRST_LAYER = 3;
/** z_weave: Z-offset grid cell (mm) for the anti-phase check. */
const ZW_CELL = 0.5;

interface Target { id: string; run: (p: Profile) => Row[] }
interface ReportRow extends Row { target: string; profile: Profile }
type Intent = 'structural' | 'aesthetic' | 'optical' | 'acoustic' | 'morph4d';

const PART_EXCLUDED = new Set(['brim', 'skirt', 'prime tower']);
const featName = (f?: string) => (f ?? '').replace(/_/g, ' ').trim().toLowerCase();
const boundaryOv = (profile: Profile) => (profile === PROFILE_BOUNDARY ? { layer_height: 0.08 } : {});
const finish = (results: M.AssertionResult[], moves: M.GMove[], ctx: VolCtx) => toRows(results, { moves, vol: ctx });

// ---------------------------------------------------------------------------------------------------------
// 1. Core planar slicer (cube / cylinder / tee), vase, thick-bridge and variable-width edge configs
// ---------------------------------------------------------------------------------------------------------
type CoreKind = 'cube' | 'cylinder' | 'tee' | 'vase' | 'thick-bridge' | 'width-mix';
const KIND_OVERRIDES: Record<CoreKind, Record<string, unknown>> = {
  cube: {},
  cylinder: {},
  tee: {},
  // Orca's default ramps the first spiral loop's flow up from 0 (spiral_starting_flow_ratio 0) on purpose; the locked check models a plain bead,
  // so the ramps are off here. The ramp itself is covered by tests/parity-walls.test.ts (spiral vase transition flows).
  vase: { spiral_mode: true, spiral_starting_flow_ratio: 1, spiral_finishing_flow_ratio: 1 },
  'thick-bridge': { thick_bridges: true },
  'width-mix': { outer_wall_line_width: 0.3, inner_wall_line_width: 0.6 },
};

function coreGeom(kind: CoreKind, profile: Profile): { soup: Float32Array; height: number; radius?: number } {
  const tiny = profile === PROFILE_BOUNDARY;
  switch (kind) {
    case 'cube': return tiny ? { soup: box(100, 100, 0, 6, 6, 6), height: 6 } : { soup: box(100, 100, 0, 20, 20, 20), height: 20 };
    case 'cylinder':
    case 'width-mix': return tiny ? { soup: cylinder(100, 100, 3, 6), height: 6, radius: 3 } : { soup: cylinder(100, 100, 10, 20), height: 20, radius: 10 };
    case 'vase': return tiny ? { soup: cylinder(100, 100, 3, 6), height: 6, radius: 3 } : { soup: cylinder(100, 100, 15, 30), height: 30, radius: 15 };
    case 'tee':
    case 'thick-bridge': return { soup: tee(100, 100), height: 14 };
  }
}

function coreProfileOverrides(profile: Profile): Record<string, unknown> {
  if (profile === PROFILE_EXTREME) {
    const o: Record<string, unknown> = { layer_height: 0.72, sparse_infill_density: 90 }; // ~90 % of ParamSpec max (0.8 / 100)
    for (const k of LINE_WIDTH_KEYS) o[k] = 1.8; // ~90 % of line-width max (2.0)
    return o;
  }
  if (profile === PROFILE_BOUNDARY) {
    const o: Record<string, unknown> = { layer_height: 0.08, sparse_infill_density: 0 };
    for (const k of LINE_WIDTH_KEYS) o[k] = 0.1; // line_width ParamSpec min
    return o;
  }
  return {};
}

function coreRun(kind: CoreKind) {
  return (profile: Profile): Row[] => {
    const g = coreGeom(kind, profile);
    const cfg = cfgWith(PRINTER, { ...coreProfileOverrides(profile), ...KIND_OVERRIDES[kind] });
    const out = slice([meshOf(g.soup)], cfg, () => {}, {});
    const { moves, ctx, results } = standardRows(out, cfg, PLANAR_THETA_MAX_DEG);
    // Envelope scope = the part itself: brim, skirt and prime-tower beads sit outside it by design.
    const partMoves = moves.filter((m) => !PART_EXCLUDED.has(featName(m.feature)));
    results.push(M.checkEnvelope(M.reconstructPointCloud(partMoves), {
      height: g.height,
      layerHeight: Number(cfg.layer_height),
      lineWidth: outerWallWidth(cfg),
      ...(g.radius !== undefined ? { radius: g.radius, center: { x: 100, y: 100 } } : {}),
    }));
    // the span is the print itself: end G-code (lift, park) after the last bead is not part of the spiral
    const lastBead = Math.max(0, ...moves.filter((m) => m.isExtruding).map((m) => m.line));
    if (kind === 'vase') results.push(M.checkContinuity(moves.filter((m) => m.line <= lastBead), { maxJump: VASE_MAX_JUMP_MM, zMode: 'monotonic', fromLayer: VASE_BASE_LAYERS }));
    return finish(results, moves, ctx);
  };
}

// ---------------------------------------------------------------------------------------------------------
const TARGETS: Target[] = [
  ...(['cube', 'cylinder', 'tee', 'vase', 'thick-bridge', 'width-mix'] as CoreKind[]).map((k) => ({ id: `core/${k}`, run: coreRun(k) })),
];

const report: ReportRow[] = [];

function runSafely(t: Target, profile: Profile): Row[] {
  try {
    return t.run(profile);
  } catch (e) {
    // Harness / slice / parse error: recorded as a failing row, never swallowed.
    return [errorRow('slice-ran', e)];
  }
}

describe('batch reverse-verifier', () => {
  for (const t of TARGETS) {
    for (const profile of PROFILES) {
      it(`${t.id} | ${profile}`, () => {
        const rows = runSafely(t, profile);
        for (const r of rows) report.push({ target: t.id, profile, ...r });
        const bad = rows.filter((r) => !r.pass);
        if (bad.length) {
          throw new Error(bad.map((b) => `${b.assertion} (${b.failureCount}): ${b.firstFailures[0]?.message ?? 'failed'}`).join('\n'));
        }
        expect(bad).toHaveLength(0);
      }, 240_000);
    }
  }

  afterAll(() => {
    writeFileSync(`${HERE}report.json`, JSON.stringify(report.map((r) => ({
      target: r.target, profile: r.profile, assertion: r.assertion, type: r.type, pass: r.pass,
      failureCount: r.failureCount, metrics: r.metrics, firstFailures: r.firstFailures.slice(0, REPORT_FIRST_FAILURES),
      ...(r.byFeature ? { byFeature: r.byFeature } : {}), ...(r.reason ? { reason: r.reason } : {}),
    })), null, 2));
    writeFileSync(`${HERE}report.md`, toMarkdown(report));
  });
});

/** The one worst numeric metric of a failing assertion, labelled. */
function worstOf(r: ReportRow): string {
  if (r.assertion === 'volumetric-extrusion-conservation') return `worst ${(r.metrics.maxRelErrPct ?? 0).toFixed(2)} %`;
  if (r.assertion === 'z-weave-antiphase') return `worst corr ${(r.metrics.worstCorrelation ?? 0).toFixed(3)} (need <= -0.8)`;
  if (r.assertion === 'declared-geometry-map') return `max pos err ${(r.metrics.maxPosErrMm ?? 0).toFixed(4)} mm, fallback ${r.metrics.fallbackMoves ?? 0}`;
  if (r.assertion === 'nonplanar-ramp-angle') return `max ramp ${(r.metrics.maxThetaDeg ?? 0).toFixed(2)} deg`;
  if (r.assertion === 'c0-continuity') return `max gap ${(r.metrics.maxGapMm ?? 0).toFixed(3)} mm`;
  if (r.assertion === 'tech-status') return 'not run';
  return '-';
}

function toMarkdown(rows: ReportRow[]): string {
  const esc = (s: string) => s.replace(/\|/g, '/').replace(/\n/g, ' ');
  const cells = new Map<string, ReportRow[]>();
  for (const r of rows) {
    const k = `${r.target}\u0000${r.profile}`;
    cells.set(k, [...(cells.get(k) ?? []), r]);
  }
  const targets = [...new Set(rows.map((r) => r.target))];
  const grid = (t: string, p: Profile) => {
    const g = cells.get(`${t}\u0000${p}`) ?? [];
    const bad = g.filter((r) => !r.pass);
    if (!bad.length) return 'PASS';
    return 'FAIL ' + [...new Set(bad.map((r) => `[${r.type}] ${r.assertion}`))].join(', ');
  };
  const failing = rows.filter((r) => !r.pass);
  const lines: string[] = [
    '# Batch reverse-verifier summary', '',
    `Rows: ${rows.length}, (target, profile) cells: ${cells.size}, failing cells: ${[...cells.values()].filter((g) => g.some((r) => !r.pass)).length}, failing (target, assertion) pairs: ${failing.length}`, '',
    '## Pass / fail grid', '',
    '| Target | Default | Extreme Modulation | Boundary Edge-Cases |', '|---|---|---|---|',
  ];
  for (const t of targets) lines.push(`| ${t} | ${PROFILES.map((p) => esc(grid(t, p))).join(' | ')} |`);
  lines.push('', '## Failing assertions', '',
    'Type tags: VOLUME volumetric conservation, SAFETY finite/bed, RAMP non-planar angle, ENVELOPE, SIGNATURE spiro, CONTINUITY C0, WEAVE z-weave anti-phase, STATUS advanced tech not run, HARNESS declared-geometry / slice error.', '',
    '| Target | Profile | Type | Assertion | Count | Worst | Feature breakdown (count, worst %) | Example (one message) |',
    '|---|---|---|---|---|---|---|---|');
  for (const r of failing) {
    const feats = r.byFeature
      ? Object.entries(r.byFeature).map(([f, v]) => `${f}: ${v.count} (${v.worstPct.toFixed(2)} %)`).join('; ')
      : '-';
    const ex = r.reason ? `STATUS: ${r.reason}` : (r.firstFailures[0]?.message ?? '');
    lines.push(`| ${r.target} | ${r.profile} | ${r.type} | ${r.assertion} | ${r.failureCount} | ${esc(worstOf(r))} | ${esc(feats)} | ${esc(ex).slice(0, 260)} |`);
  }
  lines.push('', '`Worst` for volumetric is the locked maxRelErrPct (tolerance 2 %). Counts are exact (locked checker counts every failure; report keeps the first 5 in report.json).', '');
  return lines.join('\n');
}

