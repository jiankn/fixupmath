import { describe, expect, it } from 'vitest';
import { defaultValues, type CalculatorDef, type Values } from '../lib/calc-types';
import {
  INDEX_SEED_SLUGS,
  isIndexableCalculator,
  isIndexablePath,
  seedCalculators,
} from '../data/calculators';
import { EMBEDS } from '../data/embeds';
import { carpetRollSvg, wallpaperRollSvg } from '../lib/figures';
import { jamRatio } from '../lib/electrical';
import carpet from './carpet';
import wallpaper from './wallpaper';
import stair from './stair';
import rafter from './rafter';
import conduitFill from './conduit-fill';

const run = (def: CalculatorDef, patch: Values = {}) => def.compute({ ...defaultValues(def), ...patch });
const row = (def: CalculatorDef, block: string, label: string, patch: Values = {}) =>
  run(def, patch).blocks.find((b) => b.title === block)?.rows.find((r) => r.label.startsWith(label));

describe('种子页索引策略与嵌入覆盖', () => {
  it('12 个核心种子页全部在线、可索引、可嵌入', () => {
    expect(INDEX_SEED_SLUGS).toHaveLength(12);
    expect(seedCalculators()).toHaveLength(12);
    for (const slug of INDEX_SEED_SLUGS) {
      expect(isIndexableCalculator(slug)).toBe(true);
      expect(isIndexablePath(`/${slug}/`)).toBe(true);
      expect(EMBEDS.some((e) => e.slug === slug)).toBe(true);
    }
  });

  it('仅首页、About 和 12 个种子页进入索引集合，薄页与非种子页均排除', () => {
    expect(isIndexablePath('/')).toBe(true);
    expect(isIndexablePath('/about/')).toBe(true);
    expect(isIndexablePath('/contact/')).toBe(false);
    expect(isIndexablePath('/privacy-policy/')).toBe(false);
    expect(isIndexablePath('/terms/')).toBe(false);
    expect(isIndexablePath('/concrete-masonry/')).toBe(false);
    expect(isIndexablePath('/concrete-calculator/')).toBe(false);
    expect(isIndexablePath('/embed/carpet-calculator/')).toBe(false);
  });
});

describe('旗舰种子页信息增益升级', () => {
  it('地毯：10×10 ft 用 12 ft 卷输出卷材裁切 SVG、计费面积 126 ft² 与 1.5 ft 余料', () => {
    const patch = { length: { value: 10, unit: 'ft' }, width: { value: 10, unit: 'ft' } };
    const r = run(carpet, patch);
    expect(r.figure).toContain('<svg');
    expect(r.figure).toContain('Offcut 1.5 ft');
    expect(row(carpet, 'Single-piece cut from a 12 ft roll', 'Billed roll area', patch)?.value).toBe('126 ft² (14 yd²)');
    expect(row(carpet, 'Single-piece cut from a 12 ft roll', 'Remnant strip width', patch)?.value).toBe('1.5 ft');
  });

  it('地毯：两向均超卷宽时输出拼缝示意图', () => {
    const svg = carpetRollSvg(14, 14, 12);
    expect(svg).toContain('Seam line');
    expect(svg).toContain('Seam required');
  });

  it('壁纸：输出单卷裁切图并标出可用条数与卷尾余料', () => {
    const r = run(wallpaper, { height: { value: 9, unit: 'ft' }, repeat: { value: 21, unit: 'in' }, match: 'straight' });
    expect(r.figure).toContain('<svg');
    expect(r.figure).toContain('#3');
    expect(wallpaperRollSvg(396, 112, 126, 3, 0)).toContain('Roll tail left');
  });

  it('楼梯：输出 IRC R311.7 五项合规检查与角尺标线', () => {
    const ok = run(stair);
    expect(row(stair, 'IRC R311.7 code check', 'Max riser')?.value).toContain('Pass');
    expect(row(stair, 'IRC R311.7 code check', 'Min tread')?.value).toContain('Pass');
    expect(row(stair, 'Framing square marks', 'Blade (run)')?.value).toBe('10 in');
    expect(ok.blocks.some((b) => b.title === 'IRC R311.7 code check')).toBe(true);

    expect(row(stair, 'IRC R311.7 code check', 'Min tread', { tread: { value: 9, unit: 'in' } })?.value).toContain('Out of code');
  });

  it('椽子：输出水平跨距、座切角与角尺标线', () => {
    expect(row(rafter, 'Framing square & cuts', 'Seat cut angle')?.value).toBe('63.4°');
    expect(row(rafter, 'Framing square & cuts', 'Framing square marks')?.value).toBe('6 in × 12 in');
    expect(row(rafter, 'Framing square & cuts', 'Horizontal run')?.value).toBe('11 ft 11 ¼ in');
  });

  it('线管：3 根同径导线时显示 NEC Ch. 9 Note 2 卡线比并在 2.8–3.2 区间报警', () => {
    // 1/2 in EMT (0.304) + 6 AWG THHN (0.0507) → 1.05 * sqrt(0.304 / 0.0507) = 2.57 (低风险)
    // 1 in EMT (0.864) + 4 AWG THHN (0.0824) → 1.05 * sqrt(0.864 / 0.0824) = 3.40 (低风险)
    // 3/4 in EMT (0.533) + 4 AWG THHN (0.0824) → 1.05 * sqrt(0.533 / 0.0824) = 2.67
    // 1 in EMT (0.864) + 3 AWG THHN (0.0973) → 1.05 * sqrt(0.864 / 0.0973) = 3.13 (落在 2.8–3.2 卡线风险区!)
    const risk = jamRatio('emt', '1', '3');
    expect(risk?.ratio).toBeCloseTo(3.13, 2);
    expect(risk?.risk).toBe(true);

    const res = run(conduitFill, { type: 'emt', size: '1', gauge1: '3', count1: 3, count2: 0 });
    const jamRow = res.blocks.find((b) => b.title === 'Sizing')?.rows.find((r) => r.label.startsWith('3-wire jam ratio'));
    expect(jamRow?.value).toContain('Jam risk');
    expect(row(conduitFill, 'Sizing', 'NEC fill rule')?.value).toBe('40%');
  });
});
