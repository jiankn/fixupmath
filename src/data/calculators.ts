// 计算器注册表：分类、页面地址、上线状态都在这里维护。
// status: live = 已上线（会被链接和收录）；planned = 规划中（只显示名字，不链接）

export interface Category {
  slug: string;
  name: string;
  description: string;
}

export interface CalculatorEntry {
  slug: string; // 页面地址，如 concrete-calculator
  name: string;
  category: string;
  summary: string;
  status: 'live' | 'planned';
  /** 相关计算器（页面底部互链），只会链接到已上线的 */
  related?: string[];
  /** 搜索关键词、同义词与材料别名，用于智能模糊匹配 */
  keywords?: string[];
}

export const CATEGORIES: Category[] = [
  {
    slug: 'concrete-masonry',
    name: 'Concrete & Masonry',
    description: 'Concrete, asphalt, rebar, brick, block, retaining wall, and paver quantities for home projects.',
  },
  {
    slug: 'landscaping',
    name: 'Landscaping & Yard',
    description: 'Gravel, mulch, topsoil, fill dirt, sand, sod, grass seed, and fertilizer for beds, paths, and lawns.',
  },
  {
    slug: 'decks-fences-framing',
    name: 'Decks, Fences & Framing',
    description: 'Decking, fences, stairs, rafters, lumber, plywood sheets, and supported-span references.',
  },
  {
    slug: 'flooring-walls',
    name: 'Flooring & Walls',
    description: 'Square footage, flooring, carpet, tile, grout, countertops, epoxy, drywall, and wallpaper.',
  },
  {
    slug: 'roofing-siding',
    name: 'Roofing & Siding',
    description: 'Roof pitch, roofing squares and materials, shingles, and siding for exterior projects.',
  },
  {
    slug: 'electrical-hvac',
    name: 'Electrical & HVAC',
    description: 'Wire size, voltage drop, conduit fill, BTU sizing, and insulation.',
  },
  {
    slug: 'pool',
    name: 'Pool',
    description: 'Pool volume, chemical doses, and salt for saltwater pools.',
  },
];

export const CALCULATORS: CalculatorEntry[] = [
  { slug: 'joist-span-calculator', name: 'Joist Span Calculator', category: 'decks-fences-framing', status: 'live', summary: 'Published deck joist spans by species, size, and spacing.', related: ['deck-calculator', 'rafter-span-chart'], keywords: ['deck joist span', 'joist spacing', 'clear span'] },
  { slug: 'grout-calculator', name: 'Grout Calculator', category: 'flooring-walls', status: 'live', summary: 'Tile grout bags using product coverage or custom dimensions.', related: ['tile-calculator', 'countertop-calculator'], keywords: ['tile grout', 'mapei', 'laticrete', 'joint fill'] },
  { slug: 'plywood-calculator', name: 'Plywood Calculator', category: 'decks-fences-framing', status: 'live', summary: 'Whole plywood sheets from area, sheet size, and waste.', related: ['board-foot-calculator', 'flooring-calculator'], keywords: ['sheet count', '4x8 sheets', 'panel area'] },
  { slug: 'retaining-wall-calculator', name: 'Retaining Wall Calculator', category: 'concrete-masonry', status: 'live', summary: 'Blocks, caps, base, and drainage rock for a segmental wall.', related: ['cinder-block-calculator', 'gravel-calculator'], keywords: ['segmental wall', 'retaining blocks', 'wall caps'] },
  { slug: 'fertilizer-calculator', name: 'Fertilizer Calculator', category: 'landscaping', status: 'live', summary: 'Fertilizer weight from area and a supplied application rate.', related: ['grass-seed-calculator', 'sod-calculator', 'square-footage-calculator'], keywords: ['nitrogen', 'npk', 'fertiliser', 'lawn feed'] },
  { slug: 'rafter-span-chart', name: 'Rafter Span Chart', category: 'decks-fences-framing', status: 'live', summary: 'Southern Pine No. 2 horizontal rafter spans from published tables.', related: ['rafter-calculator', 'joist-span-calculator'], keywords: ['rafter span table', 'roof span', 'southern pine rafters'] },
  { slug: 'epoxy-calculator', name: 'Epoxy Calculator', category: 'flooring-walls', status: 'live', summary: 'Mixed epoxy volume and resin/hardener parts by volume.', related: ['countertop-calculator', 'square-footage-calculator'], keywords: ['resin volume', 'hardener', 'epoxy pour', 'epoxy coating'] },
  { slug: 'countertop-calculator', name: 'Countertop Calculator', category: 'flooring-walls', status: 'live', summary: 'Countertop area for rectangular, L-shaped, or U-shaped tops.', related: ['epoxy-calculator', 'plywood-calculator', 'tile-calculator'], keywords: ['countertop square footage', 'worktop area', 'kitchen counter'] },
  { slug: 'concrete-calculator', name: 'Concrete Calculator', category: 'concrete-masonry', status: 'live', summary: 'Cubic yards and bags for footings, columns, round pads, and stairs.', related: ['concrete-slab-calculator', 'concrete-bag-calculator', 'gravel-calculator', 'rebar-calculator', 'fence-calculator'], keywords: ['cement', 'ready mix', 'footing', 'pour', 'yardage', 'column', 'sonotube', 'concrete stairs', 'wall'] },
  { slug: 'concrete-slab-calculator', name: 'Concrete Slab Calculator', category: 'concrete-masonry', status: 'live', summary: 'Cubic yards, bags, and ready-mix order for a slab, with thickened edges.', related: ['concrete-bag-calculator', 'concrete-calculator', 'rebar-calculator', 'gravel-calculator'], keywords: ['slab', 'patio', 'driveway', 'shed slab', 'garage floor', 'slab thickness', 'thickened edge', 'pad'] },
  { slug: 'concrete-bag-calculator', name: 'Concrete Bag Calculator', category: 'concrete-masonry', status: 'live', summary: '40, 50, 60, or 80-lb bags of concrete for a volume, slab, or post holes.', related: ['concrete-slab-calculator', 'concrete-calculator', 'fence-calculator'], keywords: ['bags of concrete', 'quikrete', 'sakrete', '80 lb bags', '60 lb bags', 'bags per yard', 'premix', 'pallet'] },
  { slug: 'rebar-calculator', name: 'Rebar Calculator', category: 'concrete-masonry', status: 'live', summary: 'Rebar length and bar count for a slab grid.', related: ['concrete-calculator', 'gravel-calculator'], keywords: ['reinforcing steel', 'grid', 'slab', 'mesh', 'concrete reinforcement', 're-bar', 'bar count'] },
  { slug: 'brick-calculator', name: 'Brick Calculator', category: 'concrete-masonry', status: 'live', summary: 'Bricks and mortar for a wall.', related: ['cinder-block-calculator', 'concrete-calculator', 'paver-calculator'], keywords: ['masonry', 'mortar', 'brick wall', 'brickwork', 'brick veneer'] },
  { slug: 'cinder-block-calculator', name: 'Cinder Block Calculator', category: 'concrete-masonry', status: 'live', summary: 'Blocks, mortar, and core fill for a block wall.', related: ['brick-calculator', 'concrete-calculator', 'rebar-calculator'], keywords: ['cmu', 'concrete block', 'masonry block', 'block wall', 'retaining wall', 'foundation wall', 'core fill', 'grout'] },
  { slug: 'asphalt-calculator', name: 'Asphalt Calculator', category: 'concrete-masonry', status: 'live', summary: 'Tons of hot mix asphalt for a driveway or patch.', related: ['gravel-calculator', 'concrete-calculator', 'cubic-yard-calculator'], keywords: ['blacktop', 'asphalt driveway', 'hot mix', 'paving', 'tons of asphalt', 'cold patch', 'millings', 'tar'] },
  { slug: 'paver-calculator', name: 'Paver Calculator', category: 'concrete-masonry', status: 'live', summary: 'Pavers, base gravel, and sand for a patio.', related: ['gravel-calculator', 'sand-calculator', 'concrete-calculator'], keywords: ['patio', 'walkway', 'cobblestone', 'paving', 'driveway', 'stepping stones', 'paver base'] },
  { slug: 'gravel-calculator', name: 'Gravel Calculator', category: 'landscaping', status: 'live', summary: 'Cubic yards and tons of gravel.', related: ['landscape-rock-calculator', 'sand-calculator', 'topsoil-calculator', 'concrete-calculator', 'paver-calculator'], keywords: ['crushed stone', 'pea gravel', 'aggregate', 'driveway gravel', 'drainage rock', 'base gravel'] },
  { slug: 'cubic-yard-calculator', name: 'Cubic Yard Calculator', category: 'landscaping', status: 'live', summary: 'Cubic yards and tons of dirt, gravel, sand, mulch, or concrete.', related: ['gravel-calculator', 'topsoil-calculator', 'mulch-calculator', 'concrete-calculator', 'sand-calculator'], keywords: ['cu yd', 'cubic yards', 'volume', 'bulk materials', 'dirt volume', 'gravel volume', 'truckload'] },
  { slug: 'landscape-rock-calculator', name: 'Landscape Rock Calculator', category: 'landscaping', status: 'live', summary: 'Yards, tons, and bags of river rock, lava rock, and other decorative stone.', related: ['gravel-calculator', 'cubic-yard-calculator', 'mulch-calculator'], keywords: ['river rock', 'decorative stone', 'boulders', 'lava rock', 'drain rock', 'pebbles', 'rip rap'] },
  { slug: 'mulch-calculator', name: 'Mulch Calculator', category: 'landscaping', status: 'live', summary: 'Cubic yards and bags of mulch.', related: ['topsoil-calculator', 'gravel-calculator', 'square-footage-calculator'], keywords: ['wood chips', 'bark', 'flower bed', 'garden mulch', 'cypress mulch', 'cedar mulch'] },
  { slug: 'topsoil-calculator', name: 'Topsoil Calculator', category: 'landscaping', status: 'live', summary: 'Topsoil for beds and lawns.', related: ['sod-calculator', 'mulch-calculator', 'dirt-calculator', 'grass-seed-calculator', 'sand-calculator'], keywords: ['loam', 'garden bed', 'raised bed', 'planting soil', 'lawn soil', 'garden soil'] },
  { slug: 'dirt-calculator', name: 'Dirt Calculator', category: 'landscaping', status: 'live', summary: 'Fill dirt in yards, tons, and truckloads, with compaction.', related: ['topsoil-calculator', 'cubic-yard-calculator', 'gravel-calculator'], keywords: ['fill dirt', 'soil', 'backfill', 'grading', 'compaction', 'dump truck', 'clay', 'fill a hole'] },
  { slug: 'sand-calculator', name: 'Sand Calculator', category: 'landscaping', status: 'live', summary: 'Cubic yards and tons of sand.', related: ['gravel-calculator', 'paver-calculator', 'concrete-calculator', 'salt-pool-calculator'], keywords: ['play sand', 'masonry sand', 'paver base', 'sandbox', 'leveling sand', 'torpedo sand'] },
  { slug: 'sod-calculator', name: 'Sod Calculator', category: 'landscaping', status: 'live', summary: 'Sod rolls and pallets.', related: ['topsoil-calculator', 'grass-seed-calculator', 'square-footage-calculator'], keywords: ['turf', 'lawn rolls', 'grass sod', 'instant lawn', 'sod pallets', 'bermuda sod', 'st augustine'] },
  { slug: 'grass-seed-calculator', name: 'Grass Seed Calculator', category: 'landscaping', status: 'live', summary: 'Pounds of seed by grass type.', related: ['topsoil-calculator', 'sod-calculator', 'square-footage-calculator'], keywords: ['overseeding', 'lawn seed', 'turfgrass', 'fescue', 'bermuda', 'kentucky bluegrass', 'ryegrass'] },
  { slug: 'deck-calculator', name: 'Deck Calculator', category: 'decks-fences-framing', status: 'live', summary: 'Deck boards, joists, and fasteners.', related: ['concrete-calculator', 'stair-calculator', 'fence-calculator', 'board-foot-calculator'], keywords: ['decking', 'patio deck', 'composite deck', 'treated lumber', 'joists', 'framing', 'deck boards', 'trex'] },
  { slug: 'fence-calculator', name: 'Fence Calculator', category: 'decks-fences-framing', status: 'live', summary: 'Posts, rails, and pickets.', related: ['concrete-calculator', 'deck-calculator', 'gravel-calculator'], keywords: ['pickets', 'posts', 'privacy fence', 'rails', 'wood fence', 'chain link', 'fence gate'] },
  { slug: 'stair-calculator', name: 'Stair Calculator', category: 'decks-fences-framing', status: 'live', summary: 'Risers, treads, and stringer length to code.', related: ['deck-calculator', 'rafter-calculator', 'board-foot-calculator'], keywords: ['steps', 'risers', 'treads', 'stringer', 'staircase', 'rise and run', 'step height'] },
  { slug: 'rafter-calculator', name: 'Rafter Calculator', category: 'decks-fences-framing', status: 'live', summary: 'Rafter length from span and pitch.', related: ['roof-pitch-calculator', 'shingle-calculator', 'stair-calculator', 'board-foot-calculator'], keywords: ['roof framing', 'truss', 'ridge board', 'pitch', 'slope', 'roof rafters', 'rafter span'] },
  { slug: 'board-foot-calculator', name: 'Board Foot Calculator', category: 'decks-fences-framing', status: 'live', summary: 'Board feet of lumber.', related: ['deck-calculator', 'rafter-calculator', 'stair-calculator'], keywords: ['lumber', 'hardwood', 'timber', '2x4', 'dimensional lumber', 'wood volume', 'bf', 'mbf'] },
  { slug: 'square-footage-calculator', name: 'Square Footage Calculator', category: 'flooring-walls', status: 'live', summary: 'Area of rooms and irregular shapes.', related: ['flooring-calculator', 'sod-calculator', 'concrete-calculator', 'mulch-calculator'], keywords: ['sq ft', 'sqft', 'square feet', 'area', 'room size', 'flooring area', 'wall area'] },
  { slug: 'flooring-calculator', name: 'Flooring Calculator', category: 'flooring-walls', status: 'live', summary: 'Flooring boxes with waste.', related: ['square-footage-calculator', 'carpet-calculator', 'tile-calculator'], keywords: ['hardwood', 'laminate', 'vinyl plank', 'lvp', 'engineered wood', 'floors', 'subfloor'] },
  { slug: 'carpet-calculator', name: 'Carpet Calculator', category: 'flooring-walls', status: 'live', summary: 'Carpet by roll width.', related: ['flooring-calculator', 'square-footage-calculator', 'tile-calculator'], keywords: ['rug', 'carpeting', 'underlayment', 'carpet pad', 'broadloom', 'carpet roll'] },
  { slug: 'tile-calculator', name: 'Tile Calculator', category: 'flooring-walls', status: 'live', summary: 'Tiles and boxes by tile size and grout joint.', related: ['flooring-calculator', 'square-footage-calculator', 'carpet-calculator'], keywords: ['ceramic', 'porcelain', 'backsplash', 'grout', 'subway tile', 'thinset', 'bathroom tile'] },
  { slug: 'drywall-calculator', name: 'Drywall Calculator', category: 'flooring-walls', status: 'live', summary: 'Drywall sheets and screws for walls and ceilings.', related: ['wallpaper-calculator', 'square-footage-calculator', 'insulation-calculator'], keywords: ['sheetrock', 'gypsum board', 'wallboard', 'plasterboard', 'drywall mud', 'drywall screws'] },
  { slug: 'wallpaper-calculator', name: 'Wallpaper Calculator', category: 'flooring-walls', status: 'live', summary: 'Wallpaper rolls with pattern repeat.', related: ['drywall-calculator', 'square-footage-calculator'], keywords: ['wallcovering', 'wallpaper rolls', 'accent wall', 'pattern repeat', 'peel and stick'] },
  { slug: 'roofing-calculator', name: 'Roofing Calculator', category: 'roofing-siding', status: 'live', summary: 'Roof area, squares, and a full material list.', related: ['roof-pitch-calculator', 'shingle-calculator', 'rafter-calculator', 'siding-calculator'], keywords: ['roof', 'roofing squares', 'roof replacement', 'roof estimate', 'underlayment', 'drip edge', 'ridge cap', 'reroof'] },
  { slug: 'roof-pitch-calculator', name: 'Roof Pitch Calculator', category: 'roofing-siding', status: 'live', summary: 'Pitch, angle, and slope from rise and run.', related: ['roofing-calculator', 'rafter-calculator', 'shingle-calculator'], keywords: ['roof slope', 'roof angle', 'pitch to degrees', 'rise over run', '4/12', '6/12', 'roof grade', 'pitch factor'] },
  { slug: 'shingle-calculator', name: 'Shingle Calculator', category: 'roofing-siding', status: 'live', summary: 'Roofing squares and bundles.', related: ['roofing-calculator', 'roof-pitch-calculator', 'siding-calculator', 'rafter-calculator'], keywords: ['asphalt shingles', 'roof squares', 'underlayment', 'ridge cap', 'roof bundles'] },
  { slug: 'siding-calculator', name: 'Siding Calculator', category: 'roofing-siding', status: 'live', summary: 'Siding squares minus openings.', related: ['shingle-calculator', 'square-footage-calculator'], keywords: ['vinyl siding', 'clapboard', 'exterior walls', 'hardie board', 'facade', 'siding squares'] },
  { slug: 'wire-size-calculator', name: 'Wire Size Calculator', category: 'electrical-hvac', status: 'live', summary: 'Wire gauge by load and distance.', related: ['voltage-drop-calculator', 'conduit-fill-calculator'], keywords: ['awg', 'wire gauge', 'electrical wire', 'ampacity', 'copper wire', 'circuit breaker', 'romex'] },
  { slug: 'voltage-drop-calculator', name: 'Voltage Drop Calculator', category: 'electrical-hvac', status: 'live', summary: 'Voltage drop over a circuit run.', related: ['wire-size-calculator', 'conduit-fill-calculator'], keywords: ['resistance', 'wire run', 'electrical distance', 'voltage loss', 'line drop', 'circuit distance'] },
  { slug: 'conduit-fill-calculator', name: 'Conduit Fill Calculator', category: 'electrical-hvac', status: 'live', summary: 'Conduit fill percentage.', related: ['wire-size-calculator', 'voltage-drop-calculator'], keywords: ['emt', 'pvc conduit', 'electrical tubing', 'wire pull', 'pipe fill', 'raceway'] },
  { slug: 'btu-calculator', name: 'BTU Calculator', category: 'electrical-hvac', status: 'live', summary: 'Heating and cooling BTUs for a room.', related: ['insulation-calculator', 'square-footage-calculator'], keywords: ['air conditioning', 'ac sizing', 'heater', 'hvac', 'cooling load', 'heating load', 'furnace', 'heat pump', 'tonnage'] },
  { slug: 'insulation-calculator', name: 'Insulation Calculator', category: 'electrical-hvac', status: 'live', summary: 'Insulation by R-value and area.', related: ['btu-calculator', 'drywall-calculator'], keywords: ['r-value', 'fiberglass batts', 'blown-in', 'attic insulation', 'wall insulation', 'mineral wool', 'foam board'] },
  { slug: 'pool-calculator', name: 'Pool Chemical Calculator', category: 'pool', status: 'live', summary: 'Chlorine, shock, alkalinity, stabilizer, and calcium doses.', related: ['pool-volume-calculator', 'salt-pool-calculator'], keywords: ['chlorine', 'pool shock', 'alkalinity', 'stabilizer', 'cyanuric acid', 'calcium hardness', 'pool chemicals', 'ph balance'] },
  { slug: 'pool-volume-calculator', name: 'Pool Volume Calculator', category: 'pool', status: 'live', summary: 'Gallons, liters, and fill time for any pool.', related: ['pool-calculator', 'salt-pool-calculator', 'sand-calculator'], keywords: ['pool gallons', 'swimming pool', 'cubic feet', 'water volume', 'liters', 'inground pool', 'above ground pool'] },
  { slug: 'salt-pool-calculator', name: 'Salt Pool Calculator', category: 'pool', status: 'live', summary: 'Pounds and bags of salt for a saltwater pool.', related: ['pool-volume-calculator', 'pool-calculator', 'sand-calculator'], keywords: ['saltwater pool', 'salinity', 'salt generator', 'pool salt bags', 'chlorine generator', 'ppm salt'] },
];

// 种子索引集：在全站索引恢复期，只让 12 个差异化/有历史验证的核心计算器 + 首页 + About 进入 sitemap 和索引。
// 其余计算器对用户完全可用（HTTP 200），但输出 noindex, follow，避免零权重阶段稀释站点级质量密度。
// 待这批种子页稳定重入索引并获得自然展示后，再分批把下一批 slug 加入此列表即可放开收录。
export const INDEX_SEED_SLUGS = [
  'carpet-calculator',
  'wallpaper-calculator',
  'stair-calculator',
  'rafter-calculator',
  'rafter-span-chart',
  'joist-span-calculator',
  'conduit-fill-calculator',
  'voltage-drop-calculator',
  'btu-calculator',
  'square-footage-calculator',
  'retaining-wall-calculator',
  'salt-pool-calculator',
] as const;

const INDEX_SEED_SET: ReadonlySet<string> = new Set(INDEX_SEED_SLUGS);
export const INDEXABLE_STATIC_PATHS: ReadonlySet<string> = new Set(['/', '/about/']);

export const isIndexableCalculator = (slug: string) => INDEX_SEED_SET.has(slug);

export const isIndexablePath = (pathname: string) => {
  const normalized = pathname.endsWith('/') ? pathname : `${pathname}/`;
  if (INDEXABLE_STATIC_PATHS.has(normalized)) return true;
  const slug = normalized.replace(/^\/|\/$/g, '');
  return !slug.includes('/') && INDEX_SEED_SET.has(slug);
};

export const seedCalculators = () =>
  INDEX_SEED_SLUGS.map((slug) => CALCULATORS.find((c) => c.slug === slug)).filter(
    (c): c is CalculatorEntry => !!c && c.status === 'live',
  );

export const live = () => CALCULATORS.filter((c) => c.status === 'live');
export const byCategory = (slug: string) => CALCULATORS.filter((c) => c.category === slug);
export const categoryOf = (calcSlug: string) => {
  const c = CALCULATORS.find((x) => x.slug === calcSlug);
  return CATEGORIES.find((x) => x.slug === c?.category);
};
// 至少有一个已上线计算器的分类才生成分类页，避免空页面被收录
export const liveCategories = () => CATEGORIES.filter((cat) => byCategory(cat.slug).some((c) => c.status === 'live'));
