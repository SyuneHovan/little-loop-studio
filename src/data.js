/* ============================================================
   Site data. Sample toys live here; toys you add on the
   "Add toy" page are saved in your browser and merged in.
   Pattern text format (same as the Add toy page):
     ## Part name (make 2)     -> a new part
     R1: 6 sc in MR (6)        -> a round (tap to check off)
     R8-15: sc around (42)     -> expands to R8, R9 ... R15
     Row 1: ...                -> a row (flat pieces)
     anything else             -> a note
   ============================================================ */
const SITE = {
  name: 'Little Loop Studio',
  tagline: 'Cozy amigurumi patterns, one round at a time',
  adminCode: 'loops', // change this! (simple gate, not real security)
};

const CATEGORIES = [
  { id: 'animals', name: 'Animals', color: '#E4ECDF', ink: '#4D6B50', icon: 'paw' },
  { id: 'fantasy', name: 'Fantasy creatures', color: '#ECE3F1', ink: '#6A4C7A', icon: 'sparkle' },
  { id: 'food', name: 'Food', color: '#F6E2D8', ink: '#9C4E31', icon: 'berry' },
  { id: 'plants', name: 'Plants & mushrooms', color: '#E9EFD9', ink: '#55702F', icon: 'mushroom' },
  { id: 'small', name: 'Small items & keychains', color: '#F5ECCB', ink: '#7A5A1E', icon: 'key' },
  { id: 'seasonal', name: 'Seasonal', color: '#F3E0D2', ink: '#8C4A2A', icon: 'leaf' },
  { id: 'wearables', name: 'Clothing & wearables', color: '#E6E7EC', ink: '#4B4D5C', icon: 'leaf' },
];

const TYPES = ['bunny', 'bear', 'cat', 'frog', 'mushroom', 'fantasy', 'food'];
const DIFFICULTIES = ['easy', 'medium', 'hard'];
const YARNS = ['Fingering', 'Sport', 'DK', 'Worsted', 'Chunky'];
const SIZES = [
  { id: 'mini', name: 'Mini (under 8 cm)', max: 7.99 },
  { id: 'small', name: 'Small (8–14 cm)', max: 14.99 },
  { id: 'medium', name: 'Medium (15–20 cm)', max: 20.99 },
  { id: 'large', name: 'Large (21 cm +)', max: Infinity },
];

const ABBR = {
  'MR': 'magic ring (adjustable starting loop)',
  'sc': 'single crochet (UK: double crochet)',
  'hdc': 'half double crochet (UK: half treble)',
  'dc': 'double crochet (UK: treble)',
  'inc': 'increase: 2 sc in the same stitch',
  'dec': 'decrease: sc 2 together (invisible decrease recommended)',
  'BLO': 'back loop only',
  'FLO': 'front loop only',
  'sl st': 'slip stitch',
  'ch': 'chain',
  'st': 'stitch(es)',
  'FO': 'fasten off',
  'R': 'round',
  'x': 'repeat the part in brackets this many times',
  '( )': 'number of stitches at the end of the round',
};

const SAMPLE_TOYS = [
  {
    id: 'flat-layered-tree',
    name: 'Flat Layered Tree',
    date: '2026-12-22',
    variantOf: 'mini-garland-cone-tree',
    variantNote: 'Flat, worked in rows from the top down, with the scallops crocheted as you go.',
    types: [],
    categories: ['seasonal', 'small'],
    difficulty: 'medium',
    sizeCm: 8,
    size: 'about 8 cm tall, 8 cm wide (without the loop)',
    hook: '3 mm',
    yarn: 'Sport',
    time: '2–3 hours',
    colors: [{ name: 'Green', hex: '#8DA47A' }, { name: 'Brown', hex: '#7E4E2C' }],
    tags: ['christmas', 'tree', 'ornament', 'scallops', 'flat', 'layered', 'no sew'],
    blurb: 'A flat tree worked in rows from the top down. The scallop tiers are crocheted as you go, so there is nothing to sew on later.',
    photos: [
      { src: '@img/flat-layered-tree-1.jpg', alt: 'Hands crocheting a sage green tree panel, with two tiers of scallops hanging over the rows below', caption: 'Photo by luvdolly, used with permission' },
    ],
    abbr: [
      ['sc', 'single crochet'], ['hdc', 'half double crochet'], ['dc', 'double crochet'], ['inc', '2 hdc in one stitch'],
      ['sl st', 'slip stitch'], ['ch', 'chain'], ['RS', 'right side (pretty side)'], ['WS', 'wrong side'], ['FLO', 'front loop only'],
      ['( )', 'stitch count at the end of the row'],
    ],
    materials: [
      'Sport cotton in green, about 25 m (for 2 panels)',
      'Sport cotton in brown, about 3 m',
      '3 mm crochet hook',
      'A little stuffing',
      'Tapestry needle',
      'Stitch marker',
      'Optional: pearl beads and a small star',
    ],
    pattern: `## Front panel
Green. Ch 1 and turn at the start of every row. It does not count as a stitch.
Odd rows are RS, and even rows are WS. Put a marker on the RS of Row 1.
**How the trick works**
1. Work a few rows of hdc.
2. Make the scallops in the front loops only, on the RS. They hang down.
3. Turn. Keep going in the loops that are left over, behind the scallops.
4. The new rows grow downward under the scallops, so the scallops cover the top of the next tier. You never cut the yarn between tiers.
**Tier 1**
Row 1 (RS): ch 2, 3 sc in 2nd ch from hook (3)
Row 2: inc, hdc 1, inc (5)
Row 3: inc, hdc 3, inc (7)
Row 4: inc, hdc 5, inc (9)
Row 5 (RS, scallops), FLO: sc 1, [skip 1, 5 dc in next, skip 1, sc in next] x2. You now have 2 scallops.
**Tier 2**
Row 6 (WS): work into the leftover loops of Row 4, behind the scallops. Inc, hdc 7, inc (11)
Row 7: inc, hdc 9, inc (13)
Row 8: hdc across (13)
Row 9 (RS, scallops), FLO: sc 1, [skip 1, 5 dc in next, skip 1, sc in next] x3. You now have 3 scallops.
**Tier 3**
Row 10 (WS): work into the leftover loops of Row 8. Inc, hdc 11, inc (15)
Row 11: inc, hdc 13, inc (17)
Row 12: hdc across (17)
Row 13 (RS, scallops), FLO: sc 1, [skip 1, 5 dc in next, skip 1, sc in next] x4. You now have 4 scallops.
**Tier 4**
Row 14 (WS): work into the leftover loops of Row 12. Inc, hdc 15, inc (19)
Row 15: inc, hdc 17, inc (21)
Row 16: hdc across (21)
Row 17 (RS, scallops), FLO: sc 1, [skip 1, 5 dc in next, skip 1, sc in next] x5. You now have 5 scallops.
Fasten off.
## Back panel
Green, plain.
Work the same rows as the front, but skip all the scallop rows (5, 9, 13 and 17). Work every row into both loops.
That gives you Rows 1–4, 6–8, 10–12 and 14–16.
Only want a flat ornament? Skip the back panel and the stuffing. Just make the front.
## Trunk (make 2)
Brown. Make one on each panel.
Turn the panel to the WS. Use the leftover loops of Row 16 (on the back panel, use the top of Row 16).
Row 1: skip 8 loops, join brown in the next one, sc 5. Leave the last 8 loops empty. (5)
Row 2-3: sc across (5)
Fasten off.
## Hanging loop
Green or any color.
Row 1: ch 15 (15)
Fold it in half and sew both ends to the tip.`,
    assembly: [
      'Put the panels together with the WS inside. Match the rows.',
      'Join green at the bottom of one side. Fold the scallops out of the way so they stay free.',
      'Sc through both panels up one side, put 3 sc at the tip, then go down the other side. Make about 1 sc for each sc row and 2 sc for each hdc row.',
      'Join the trunk in the same way, with brown.',
      'Before you close the last part, stuff very lightly. The tree should stay flat.',
      'Sew the hanging loop to the tip. Sew or glue the star to the tip, and sew 1 pearl onto each scallop.',
    ],
    tricky: [
      { q: 'Which loop is the front loop (scallop rows)?', a: 'The RS is facing you, so it\'s the loop closest to you.' },
      { q: 'Finding the leftover loops (Rows 6, 10, 14)', a: 'After the scallop row, turn. Fold the scallops down, away from you. A line of single loops is left in the row underneath. Work into those, starting at the end where your hook is.' },
      { q: 'The scallops don\'t fit', a: 'Count the row before the scallops. It must be 9, 13, 17 or 21. Each scallop uses 4 stitches, plus 1 at the start.' },
      { q: 'Too wide?', a: 'Use 3 tiers. Stop after Row 13, then make the trunk on the leftover loops of Row 12 (skip 6, sc 5, skip 6).' },
      { q: 'Taller tree like the photo?', a: 'Use dc instead of hdc in all the green rows. It will be about 11 cm tall.' },
      { q: 'Safety', a: 'Beads and stars can come off. Keep the tree away from babies, small children and pets.' },
    ],
  },
  {
    id: 'mini-garland-cone-tree',
    name: 'Mini Garland Cone Tree',
    variantNote: 'Scallops crocheted straight onto the cone, tier by tier, with gold beads and a bell.',
    date: '2026-12-21',
    types: [],
    categories: ['seasonal', 'small'],
    difficulty: 'easy',
    sizeCm: 6,
    size: 'about 6 cm tall without the bell',
    hook: '3 mm',
    yarn: 'Sport',
    time: '1–2 hours',
    gauge: '5 sc × 5 rounds = about 2 cm',
    colors: [
      { name: 'Beige', hex: '#D9C3A0' }, { name: 'Cream', hex: '#F3EBDD' }, { name: 'Dark red', hex: '#8E2A2E' }, { name: 'Gold', hex: '#D4A93A' },
    ],
    tags: ['christmas', 'tree', 'ornament', 'garland', 'bell', 'beads', '3d', 'mini'],
    blurb: 'A tiny 3D cone tree with four tiers of scallops, gold beads and a jingle bell on top. Make a few in beige, cream and dark red and string them into a garland.',
    photos: [
      { src: '@img/mini-garland-cone-tree-1.jpg', alt: 'Beige crocheted mini cone tree with four scallop tiers, gold beads and a jingle bell, hanging on a garland', caption: 'Photo by Tatjana Lapina, used with permission' },
      { src: '@img/mini-garland-cone-tree-2.jpg', alt: 'A garland of mini cone trees in beige, cream and dark red with jingle bells, and hands crocheting a red tree', caption: 'Photo by Tatjana Lapina, used with permission' },
      { src: '@img/mini-garland-cone-tree-3.jpg', alt: 'Crochet chart of the cone tree showing the four tiers of scallops and the trunk', caption: 'Photo by Tatjana Lapina, used with permission' },
    ],
    art: { kind: 'cone', body: '#C9AD80', gold: '#D4A93A', loop: '#B89B6E' },
    photoViews: [0, 2],
    abbr: [
      ['sc', 'single crochet'], ['hdc', 'half double crochet'], ['dc', 'double crochet'], ['inc', '2 sc in one stitch'],
      ['dec', 'invisible decrease'], ['MR', 'magic ring'], ['sl st', 'slip stitch'], ['ch', 'chain'], ['BLO', 'back loop only'],
      ['( )', 'stitch count at the end of the round'],
    ],
    materials: [
      'Sport cotton in beige, cream or dark red, about 15 m for each tree',
      'A little beige yarn for the loop',
      '3 mm crochet hook',
      '18 gold beads (3 mm)',
      '1 gold jingle bell (8–10 mm)',
      'A little stuffing',
      'Tapestry needle, beading needle and sewing thread',
      'Stitch marker',
    ],
    pattern: `## Cone and trunk
Beige, cream or dark red. Work in a spiral. Do not join the rounds. Move the marker up every round. The outside is the pretty side.
**Tier 1**
R1: 6 sc in MR (6)
R2: [sc 1, inc] x3 (9)
R3: [sc 2, inc] x3 (12)
**Tier 2**
R4, BLO: sc around (12)
R5: [sc 2, inc] x4 (16)
R6: sc around (16)
**Tier 3**
R7, BLO: sc around (16)
R8: [sc 3, inc] x4 (20)
R9: sc around (20)
**Tier 4**
R10, BLO: sc around (20)
R11: [sc 4, inc] x4 (24)
R12: sc around (24)
**Flat base**
R13, BLO: [sc 2, dec] x6 (18)
R14: [sc 1, dec] x6 (12)
Stop here. Put the working loop on a marker. Make the scallops (next section), sew on the beads, then stuff.
R15: [sc 1, dec] x4 (8)
**Trunk (same color)**
R16, BLO: sc around (8)
R17-18: sc around (8)
Add a little stuffing.
R19: dec x4 (4)
Fasten off, close the hole and hide the tail.
## Scallops
Same color as the tree. Hold the tree upside down, with the tip pointing at you. Work into the empty front loops on the outside. Use a new piece of yarn for each line.
Join with a sl st in any empty loop.
[Skip 1, (hdc, 3 dc, hdc) all in next loop, skip 1, sl st in next loop]. Repeat around.
The last sl st goes in the same loop as the first one. Fasten off and hide the ends inside.
Each scallop uses 4 loops:
- Tier 1, on R3: 12 loops, 3 scallops
- Tier 2, on R6: 16 loops, 4 scallops
- Tier 3, on R9: 20 loops, 5 scallops
- Tier 4, on R12: 24 loops, 6 scallops
## Hanging loop
Beige.
Row 1: ch 30 (about 12 cm) (30)
Fold it in half and sew both ends firmly to the tip.`,
    assembly: [
      'Order: cone, base, scallops, beads, stuff, trunk, then the bell and loop.',
      'Beads: sew 1 gold bead near the edge of each scallop (18 in total).',
      'Hanging loop: fold it in half and sew both ends firmly to the tip.',
      'Sew the bell to the tip, in front of the loop.',
      'For a garland, make several trees in beige, cream and dark red and hang them from a crocheted chain or cord.',
    ],
    tricky: [
      { q: 'Size check', a: '5 sc and 5 rounds should measure about 2 cm.' },
      { q: 'The first rounds are tiny', a: 'Crochet R1–R3 slowly. Turn the pretty side out after R3 with the end of the hook.' },
      { q: 'Finding the empty loops', a: 'They look like a line of small bars around the cone. Every BLO round leaves one line. Ignore the lines above the trunk. Only 4 lines get scallops.' },
      { q: 'Scallops pointing up', a: 'The tree was held the wrong way. The tip must point at you.' },
      { q: 'The last scallop does not fit', a: 'Count the loops in that line. The number must be the one in the list (12, 16, 20 or 24). If you are 1 loop off, skip 1 more or 1 less where it won\'t show.' },
      { q: 'The base is not flat', a: 'Stuff less in the bottom and press it flat with your fingers.' },
      { q: 'Standing on a table', a: 'The trunk is narrow, so these trees are made to hang. To make one stand, skip the trunk: after the (12) round, stuff, dec x6 (6), and close the hole.' },
      { q: 'Safety', a: 'Beads and bells can come off. Keep the trees away from babies, small children and pets.' },
    ],
  },
  {
    id: 'snowy-christmas-tree-ornament',
    name: 'Snowy Christmas Tree Ornament',
    date: '2026-12-21',
    types: [],
    categories: ['seasonal', 'small'],
    difficulty: 'medium',
    sizeCm: 8,
    size: 'about 8 cm tall, 7.5 cm wide (without the loop)',
    hook: '3 mm',
    yarn: 'Sport',
    time: '2–3 hours',
    gauge: '5 sc × 5 rows = about 2 cm',
    colors: [{ name: 'Green', hex: '#4F7A55' }, { name: 'White', hex: '#F7F5F0' }, { name: 'Gold', hex: '#D4A93A' }],
    tags: ['christmas', 'tree', 'ornament', 'winter', 'snow', 'scallops', 'gift', 'holiday'],
    blurb: 'A puffy little Christmas tree to hang on your tree or gift: three tiers with snowy white scallops over green ones, white snow dots and tiny gold beads.',
    photos: [
      { src: '@img/snowy-christmas-tree-ornament-1.jpg', alt: 'Green crocheted Christmas tree ornament with white scallops on three tiers, white and gold dots and a white hanging loop, on a cream knit blanket', caption: "Photo used with the maker's permission" },
      { src: '@img/snowy-christmas-tree-ornament-2.jpg', alt: 'Close-up of the white scallops over the green ones and the white and gold dots', caption: "Photo used with the maker's permission" },
    ],
    art: { kind: 'tree', body: '#4F7A55', white: '#F7F5F0', gold: '#D4A93A' },
    photoViews: [0, 2],
    abbr: [
      ['sc', 'single crochet'], ['hdc', 'half double crochet'], ['inc', '2 sc in one stitch'], ['dec', 'sc 2 together'],
      ['sl st', 'slip stitch'], ['ch', 'chain'], ['BLO', 'back loop only'], ['FLO', 'front loop only'],
      ['RS', 'right side (the pretty side)'], ['WS', 'wrong side'], ['G', 'green'], ['W', 'white'], ['( )', 'stitch count at the end of the row'],
    ],
    materials: [
      'Sport cotton in green (G), about 20 m',
      'Sport cotton in white (W), about 8 m',
      '3 mm crochet hook',
      'A little stuffing',
      'Tapestry needle',
      'White embroidery thread',
      'About 20 small gold seed beads (or gold thread)',
      'Beading needle',
    ],
    pattern: `## Panel (make 2)
Green. Worked flat from the tip down. Ch 1 and turn at the start of every row (it does not count as a stitch).
Odd rows are RS. Even rows are WS. Put a marker on the RS of Row 1.
Work through both loops unless the row says BLO or FLO.
**Tier 1**
Row 1 (RS): ch 2, 3 sc in 2nd ch from hook (3)
Row 2: inc, sc 1, inc (5)
Row 3: inc, sc 3, inc (7)
Row 4: inc, sc 5, inc (9)
Row 5: sc across (9)
Row 6, FLO: sc across (9)
**Tier 2**
Row 7, BLO: dec, sc 5, dec (7)
Row 8: inc, sc 5, inc (9)
Row 9: inc, sc 7, inc (11)
Row 10: inc, sc 9, inc (13)
Row 11, BLO: sc across (13)
**Tier 3**
Row 12, FLO: dec, sc 9, dec (11)
Row 13: inc, sc 9, inc (13)
Row 14: inc, sc 11, inc (15)
Row 15: inc, sc 13, inc (17)
Row 16, FLO: sc across (17)
Fasten off.
**Trunk**
Row 17 (RS), BLO: skip 6 stitches, join green in the next stitch, sc 5. Leave the last 6 stitches empty. (5)
Row 18: sc across (5)
Row 19: sc across (5)
Fasten off.
You now have empty loops on the RS in 6 lines: on top of Rows 5, 6, 10, 11, 15 and 16.
## Scallops (on both panels)
Green and white. RS facing you. Hold the panel upside down, with the tip pointing at you, so the scallops will hang down when the tree is upright.
Work only into the empty loops. Use a new piece of yarn for each line.
**Green scallops: do these first, on Rows 6, 11 and 16**
Join green with a sl st in the first loop.
[Skip 1, 5 hdc in next loop, skip 1, sl st in next loop]. Repeat to the end. Fasten off.
- Row 6 (9 loops): 2 scallops
- Row 11 (13 loops): 3 scallops
- Row 16 (17 loops): 4 scallops
**White scallops: do these second, on Rows 5, 10 and 15**
Join white with a sl st in the first loop.
[Skip 1, (sc, 3 hdc, sc) all in next loop, skip 1, sl st in next loop]. Repeat to the end. Fasten off.
- Row 5: 2 scallops
- Row 10: 3 scallops
- Row 15: 4 scallops
The white scallops lie on top of the green ones, and a thin green edge shows below. Hide the ends on the WS.
## Dots (on both panels, before joining)
White embroidery thread and gold beads. Mix them freely, not in straight lines.
- White: French knots with embroidery thread
- Gold: seed beads, or French knots in gold thread
How many on each side, per panel.
- Tier 1: 3 white, 3 gold
- Tier 2: 4 white, 3 gold
- Tier 3: 4 white, 4 gold
## Hanging loop
White.
Row 1: ch 30 (about 12 cm). Fasten off with long tails. (30)
Fold it in half. Sew both ends firmly to the tip and hide the tails inside the tree.
## Mini tree variation (optional)
Even smaller: a 2-tier mini tree of about 6 cm.
1. Work Rows 1–11 of the panel. Fasten off.
2. Trunk Row 12 (WS), FLO: skip 5 stitches, join, sc 3. Leave the last 5 empty. (3)
3. Trunk Row 13: sc across (3). Fasten off.
4. Work green scallops on Rows 6 and 11, and white scallops on Rows 5 and 10.
5. Join as in the assembly, with 11 sc on each long side, 5 on each bottom edge, 2 on each trunk side and (inc, sc 1, inc) on the trunk bottom.`,
    assembly: [
      'Order: panels, green scallops, white scallops, dots, join and stuff, then the hanging loop.',
      'Put the panels together with the WS inside and the scallops outside. Match the rows and pin.',
      'Join green at the bottom right corner of Tier 3. Fold the scallops out of the way and work through both panels: right side, 1 sc in each row up to the tip (16); tip, 3 sc in the same place; left side, 1 sc in each row down (16), then 1 more sc in the corner; bottom left, sc 6 using only the inside loops of Row 16 on both panels; trunk side, sc 3; trunk bottom, inc, sc 3, inc (7); other trunk side, sc 3.',
      'Stop and stuff. Fill the trunk first, then the tree. Use only a little, so it stays flat and puffy.',
      'Bottom right: sc 6 in the inside loops, 1 more sc in the corner. Sl st into the first sc. You have about 62 stitches in total. A few more or less is fine.',
      'Fasten off and hide the end inside.',
      'Make the hanging loop and sew both ends firmly to the tip.',
    ],
    tricky: [
      { q: 'Size check', a: '5 sc and 5 rows should measure about 2 cm. If yours are bigger, the tree will be bigger. DK yarn gives a tree of about 9–10 cm.' },
      { q: 'When to use BLO and FLO', a: 'The empty loop must always stay on the RS, because the scallops go there. On an RS row, work BLO. On a WS row, work FLO. "Front loop" means the loop closest to you as you work.' },
      { q: 'Finding the empty loops', a: 'They look like a line of small bars across the RS. If they are hard to see, run a thin contrasting thread through each line before you start the scallops.' },
      { q: 'Scallops pointing up', a: 'The panel was held the wrong way. Turn it so the tip points at you, then work the scallops away from you.' },
      { q: 'Scallops curling', a: 'Mist them with water, press them flat with your fingers and let them dry. Work the 5 stitches loosely.' },
      { q: 'Bottom edge (Row 16)', a: 'Each stitch here has two jobs. The outside loop holds the green scallop, and the inside loop is for joining. Always make the scallops first.' },
      { q: 'French knots pulling through', a: 'Come up in one hole and go down in the next one, not the same hole. Wrap the thread 2 times around the needle.' },
      { q: 'Stuffing showing through', a: 'Your stitches are too loose for the yarn. Crochet tighter, or use green stuffing or scraps of green yarn inside.' },
    ],
  },
  {
    id: 'purple-moth-bag-charm',
    name: 'Purple Moth Bag Charm',
    date: '2026-11-22',
    types: ['moth'],
    categories: ['small', 'animals'],
    difficulty: 'medium',
    sizeCm: 10,
    size: 'about 10 cm (4 in) wingspan',
    hook: '2 mm',
    yarn: 'Fingering',
    time: '3–4 hours',
    colors: [
      { name: 'Purple', hex: '#7F6A9E' }, { name: 'Sage green', hex: '#8DA47A' }, { name: 'Cream', hex: '#F1E9D8' },
      { name: 'Rust', hex: '#B5622E' }, { name: 'Tan', hex: '#C9A27A' },
    ],
    tags: ['moth', 'bag charm', 'keychain', 'tapestry crochet', 'wings', 'beads', 'gift'],
    blurb: 'A little purple moth to clip on your bag or keys, with colorwork forewings, striped hindwings, tiny eyespots, a striped body and beaded antennae.',
    photos: [
      { src: '@img/purple-moth-bag-charm-1.jpg', alt: 'Crocheted purple moth bag charm on a wooden bench, with sage green and cream wing stripes, rust eyespots, beaded antennae and a brass clasp', caption: "Photo used with the maker's permission" },
      { src: '@img/purple-moth-bag-charm-2.jpg', alt: 'Close-up of the moth wings showing the green fringe stripes, cream dots and eyespots', caption: "Photo used with the maker's permission" },
    ],
    art: { kind: 'moth', body: '#7F6A9E', green: '#8DA47A', cream: '#F1E9D8', rust: '#B5622E', tan: '#C9A27A' },
    photoViews: [0, 2],
    abbr: [
      ['sc', 'single crochet'], ['inc', '2 sc in one stitch'], ['dec', 'invisible decrease'], ['MR', 'magic ring'],
      ['sl st', 'slip stitch'], ['ch', 'chain'], ['R', 'round'],
      ['P', 'purple'], ['G', 'sage green'], ['C', 'cream'], ['R (color)', 'rust'], ['( )', 'stitch count at the end of the row or round'],
    ],
    materials: [
      'Fingering cotton in purple (P), about 25 m',
      'Fingering cotton in sage green (G), about 8 m',
      'Fingering cotton in cream (C), about 6 m',
      'Fingering cotton in rust (R), about 2 m',
      'Fingering cotton in tan, about 3 m (antennae)',
      '2 mm crochet hook',
      'A little stuffing',
      '4 wooden beads, 6–8 mm, with a hole of at least 3 mm',
      'Lobster clasp with key ring',
      'About 5 cm of small chain and 2 jump rings',
      'Small pliers and a tapestry needle',
      'Optional: fabric stiffener or spray starch for the wings',
    ],
    pattern: `## Forewing (make 2)
Purple. Worked flat in rows from the body edge out to the tip. Ch 1 and turn at the start of every row (it does not count as a stitch).
All increases are on the same side (the slanted edge). The other side stays straight. That straight edge is the top of the wing.
From Row 9 on, carry the unused color inside your stitches (tapestry crochet). See Tricky parts.
Row 1 (P): ch 5, sc in 2nd ch from hook and across (4)
Row 2: inc, sc 3 (5)
Row 3: sc 4, inc (6)
Row 4: inc, sc 5 (7)
Row 5: sc 6, inc (8)
Row 6: inc, sc 7 (9)
Row 7: sc across (9)
Row 8: inc, sc 8 (10)
Row 9 (dots): sc 1 P, [sc 1 C, sc 1 P] x4, sc 1 P (10)
Row 10 (P): inc, sc 9 (11)
Row 11 (green band): sc 1 P, sc 9 G, sc 1 P (11)
Row 12 (fringe): sc 1 P, [sc 1 G, sc 1 P] x5 (11)
Row 13 (fringe): same as Row 12. The green stitches sit right on top of the green ones below, making short stripes. (11)
Row 14 (P): sc across. Cut the green and cream. (11)
Border (P): do not turn. Ch 2 (this makes the pointed tip). Sc evenly down the straight edge (about 1 sc per row). Work 3 sc in the corner, sc across the base, and 3 sc in the next corner. Sc up the slanted edge, then sc across the top of Row 14 back to the tip. Sl st into the first ch. Fasten off and leave a long tail for sewing.
Make the second wing the same way, then turn it over. It becomes the mirror wing. Tapestry crochet looks almost the same on both sides.
Color chart for the top rows (P = purple, G = green, C = cream):
\`\`\`
Row 14:  P P P P P P P P P P P
Row 13:  P G P G P G P G P G P
Row 12:  P G P G P G P G P G P
Row 11:  P G G G G G G G G G P
Row 10:  P P P P P P P P P P P
Row 9:   P C P C P C P C P P
\`\`\`
## Hindwing (make 2)
Cream, sage green and purple. Worked flat in rows from the body edge out. Ch 1 and turn at the start of every row. Change color at the end of the row before (see Tricky parts).
Row 1 (C): ch 5, sc in 2nd ch from hook and across (4)
Row 2 (C): inc, sc 2, inc (6)
Row 3 (G): sc across (6)
Row 4 (G): inc, sc 4, inc (8)
Row 5 (P): sc across (8)
Row 6 (P): inc, sc 6, inc (10)
Row 7-10 (P): sc across (10)
Row 11 (P): dec, sc 6, dec (8)
Row 12 (P): dec, sc 4, dec (6)
Border (P): ch 1, then sc evenly all around. Work 2 sc in each of the 2 top corners so the end is round, and 3 sc in each base corner. Sl st into the first sc. Fasten off and leave a long tail. The hindwings are the same on both sides, so you don't need to mirror them.
## Eyespot (make 4)
Cream and rust.
R1 (C): 6 sc in MR. Change to rust in the last stitch. (6)
R2 (R): inc around (12)
Sl st into the first stitch. Fasten off with a long rust tail.
Sew one in the middle of each wing: on the forewings around Rows 4–7, near the straight top edge, and on the hindwings around Rows 7–9.
## Body
Purple, cream and sage green. Worked in a spiral from the head down. Change color in the last stitch of the round before. Keep the color jogs on the underside of the body.
Head, in purple.
R1: 6 sc in MR (6)
R2: inc x6 (12)
R3: [sc, inc] x6 (18)
R4-6: sc around (18)
R7: [sc, dec] x6 (12)
Stuff the head firmly.
Collar and thorax, in cream.
R8 (C): sc around (12)
R9 (C): [sc 3, inc] x3 (15)
Striped tail.
R10 (P): sc around (15)
R11 (G): sc around (15)
R12 (G): sc around (15)
R13 (C): sc around (15)
R14 (P): [sc 3, dec] x3 (12)
R15 (G): sc around (12)
R16 (C): sc around (12)
Stuff the body. Keep it a little lighter than the head so the wings can lie flat against it.
R17 (P): [sc 2, dec] x3 (9)
R18 (P): sc around (9)
R19 (P): [sc, dec] x3 (6)
Close the hole and hide the tail.
Head detail (optional, like the photo): with green, make 3–4 long straight stitches over the top of the head in a fan. Add 2 rust stitches crossing them in a V.
## Antennae (make 2)
Tan. A slip-stitch cord is firm, so it holds its shape.
Row 1: ch 16. Sl st into the back bump of the 2nd ch from the hook and into each ch across (15)
Fasten off and leave a tail at one end.
Push 2 wooden beads onto each cord, close to the base. If the hole is tight, thread the tail through a needle, pass the needle through the bead, then pull the cord after it. A tiny dot of glue keeps the beads in place.
Sew the antennae to the top front of the head about 3 stitches apart, pointing out in a V.`,
    assembly: [
      'Lay the moth out flat before sewing. Order: forewings, hindwings, eyespots, body, antennae, sew together, then the hardware.',
      'Forewings: sew the base (Row 1 edge) of each forewing to the sides of the collar and thorax (body R8–R11). The straight top edge goes toward the head. Tilt the wings slightly up and out.',
      'Hindwings: tuck each hindwing under its forewing. Sew the cream base to the body sides at R11–R15, tilted down and out. The forewing should overlap the top of the hindwing a little.',
      'Optional: dab a little fabric stiffener or spray starch on the wings. Pin them flat and let them dry so they stay crisp.',
      'With purple, sew a small loop of 6 ch to the back of the thorax (around R8–R9, under the forewings). Or sew a jump ring there directly.',
      'Open a jump ring with pliers by twisting it sideways, not pulling it apart. Hook it through the loop and the end link of the chain, then close it.',
      'Use the second jump ring to join the other end of the chain to the lobster clasp and key ring.',
    ],
    tricky: [
      { q: 'Tapestry crochet (Forewing Rows 9–13)', a: 'Hold the color you\'re not using along the top of the row and crochet over it, so it hides inside the stitches. To change color, start the last sc of the old color. Pull up a loop, then finish the stitch (yarn over, pull through 2) with the new color. Keep the carried yarn loose so the wing doesn\'t pucker. Cut the cream after Row 9 and the green after Row 13.' },
      { q: 'Keeping the fringe stripes lined up (Rows 12–13)', a: 'Row 12 has an odd number of stitches and starts and ends with purple, so it reads the same from both ends. When you turn and work Row 13, each green stitch lands right on top of a green one. If your stripes look zigzagged, count Row 12 again. It should be 11 stitches.' },
      { q: 'Which edge gets the increase (Forewing)', a: 'All increases are on one side: at the start of even rows and the end of odd rows. Put a stitch marker on that edge after Row 2 so you always know which side is the slanted one.' },
      { q: 'Wings curling', a: 'Fine cotton in sc curls a bit. Even out the border, then pin each wing flat, mist it with water or starch and let it dry fully before sewing.' },
      { q: 'Color changes in the round (Body)', a: 'You\'ll see a small step where each new color starts. Line them up and turn that line to the underside, where the wings cover it.' },
      { q: 'Tiny eyespots', a: 'Pull the magic ring very tight before you start R2. Sew with the rust tail, going through the outer loops only so the stitches don\'t show.' },
    ],
  },
  {
    id: 'crossover-wrap-vest',
    name: 'Crossover Wrap Vest',
    kind: 'clothing',
    date: '2026-11-19',
    types: [],
    categories: ['wearables'],
    difficulty: 'medium',
    sizes: [
      { id: 'S', label: 'S', fits: 'Bust 81–86 cm (32–34 in)', chest: 'Finished chest 84 cm (33 in)' },
      { id: 'M', label: 'M', fits: 'Bust 89–97 cm (35–38 in)', chest: 'Finished chest 94 cm (37 in)' },
      { id: 'L', label: 'L', fits: 'Bust 99–107 cm (39–42 in)', chest: 'Finished chest 104 cm (41 in)' },
    ],
    defaultSize: 1,
    sizeNote: 'Length from shoulder to hem is about 37 cm (14.5 in) in all sizes. The fit is close, with about 0–3 cm of ease.',
    hook: '4 mm (US G-6)',
    yarn: 'DK',
    time: '15–20 hours',
    gauge: '18 hdc3 × 14 rows = 10 cm in the body stitch; 20 sts × 18 rows = 10 cm in griddle stitch (sc, dc)',
    colors: [{ name: 'Charcoal heather', hex: '#4B4D5C' }],
    tags: ['vest', 'wrap vest', 'crossover top', 'cropped vest', 'griddle stitch', 'knit look', 'sleeveless top', 'layering'],
    blurb: 'A cropped, cosy vest whose two front panels cross over the chest and wrap around to button at the back. Textured bands frame the smooth, knit-look body and rise into a little stand-up collar.',
    credit: 'Inspired by a knitted crossover wrap vest by Robin Reich. This crochet version is a new pattern.',
    creditUrl: 'https://thetwistedyarn.com',
    untested: 'New pattern: it hasn\'t been test-made yet. Please check your gauge before you start.',
    photos: [
      { src: '@img/crossover-wrap-vest-1.jpg', alt: 'Front of the original knitted crossover wrap vest in charcoal on a dress form, with the stand-up collar and crossed front bands', caption: 'Original knitted design and photo by Robin Reich (thetwistedyarn.com), used with permission' },
      { src: '@img/crossover-wrap-vest-2.jpg', alt: 'Side view of the original knitted vest showing the textured bands crossing over the chest', caption: 'Original knitted design and photo by Robin Reich (thetwistedyarn.com), used with permission' },
      { src: '@img/crossover-wrap-vest-3.jpg', alt: 'Back of the original knitted vest with the waist strap fastened by two wooden buttons', caption: 'Original knitted design and photo by Robin Reich (thetwistedyarn.com), used with permission' },
    ],
    art: { kind: 'vest', body: '#4B4D5C' },
    abbr: [
      ['ch', 'chain'], ['sc', 'single crochet'], ['hdc', 'half double crochet'], ['dc', 'double crochet'],
      ['hdc3', 'hdc worked in the 3rd loop (the horizontal bar just below the top V, on the side facing away from you)'],
      ['hdc2tog', 'half double crochet 2 together, worked through the 3rd loops'],
      ['sl st', 'slip stitch'], ['sk', 'skip'], ['st(s)', 'stitch(es)'], ['sp', 'space'], ['R', 'round'],
    ],
    materials: [
      'DK wool or wool-alpaca blend in Charcoal heather, about 275 (325, 375) g / 620 (730, 845) m',
      '4 mm (US G-6) crochet hook',
      '2 wooden buttons, 18 mm',
      'Tapestry needle',
      'Stitch markers',
      'Rust-proof pins and a blocking mat or towel',
    ],
    pattern: `## Back
Charcoal heather.
Row 1: ch 78 (86, 96), hdc in 3rd ch from hook and in each ch across (76, 84, 94)
Row 2-15: ch 1, turn, hdc3 across (76, 84, 94)
Armhole shaping starts here.
Row 16: turn, sl st in first 3 sts, ch 1, hdc3 in next st and in each st across to last 3 sts, leave the last 3 sts unworked (70, 78, 88)
Row 17: ch 1, turn, hdc2tog, hdc3 across to last 2 sts, hdc2tog (68, 76, 86)
Row 18: ch 1, turn, hdc2tog, hdc3 across to last 2 sts, hdc2tog (66, 74, 84)
Row 19-44: ch 1, turn, hdc3 across (66, 74, 84)
Fasten off. Place markers 19 (22, 26) sts in from each end of Row 44. These outer sts are the shoulders, and the 28 (30, 32) sts in the middle are the back neck.
## Right front
Charcoal heather.
This is the under panel. Row 1 ends at the front edge, so the odd rows end at the front edge and the even rows begin at it.
Row 1: ch 69 (72, 76), hdc in 3rd ch from hook and in each ch across (67, 70, 74)
Row 2: ch 1, turn, hdc2tog, hdc3 across (66, 69, 73)
Row 3: ch 1, turn, hdc3 across to last 2 sts, hdc2tog (65, 68, 72)
Row 4-15: repeat Row 2 and Row 3 in turn, 6 times each (53, 56, 60)
Armhole shaping starts here, at the side edge.
Row 16: ch 1, turn, hdc2tog, hdc3 across to last 3 sts, leave the last 3 sts unworked (49, 52, 56)
Row 17: ch 1, turn, hdc2tog, hdc3 across to last 2 sts, hdc2tog (47, 50, 54)
Row 18: ch 1, turn, hdc2tog, hdc3 across to last 2 sts, hdc2tog (45, 48, 52)
Row 19-44: repeat Row 3 and Row 2 in turn, 13 times each (19, 22, 26)
Fasten off. The last row is the shoulder.
## Left front
Charcoal heather.
This is the over panel. Row 1 ends at the side edge, so the odd rows begin at the front edge and the even rows end at it.
Row 1: ch 69 (72, 76), hdc in 3rd ch from hook and in each ch across (67, 70, 74)
Row 2: ch 1, turn, hdc3 across to last 2 sts, hdc2tog (66, 69, 73)
Row 3: ch 1, turn, hdc2tog, hdc3 across (65, 68, 72)
Row 4-15: repeat Row 2 and Row 3 in turn, 6 times each (53, 56, 60)
Armhole shaping starts here, at the side edge.
Row 16: turn, sl st in first 3 sts, ch 1, hdc3 in next st and in each st across to last 2 sts, hdc2tog (49, 52, 56)
Row 17: ch 1, turn, hdc2tog, hdc3 across to last 2 sts, hdc2tog (47, 50, 54)
Row 18: ch 1, turn, hdc2tog, hdc3 across to last 2 sts, hdc2tog (45, 48, 52)
Row 19-44: repeat Row 3 and Row 2 in turn, 13 times each (19, 22, 26)
Fasten off. The last row is the shoulder.
## Hem band (make 2)
Charcoal heather.
One band goes on the back hem. The other goes on the Right Front hem and reaches across to the left side seam.
Row 1: ch 13, sc in 2nd ch from hook, dc in next ch, [sc, dc] x5 (12)
Row 2-76 (2-84, 2-94): ch 1, turn, [sc, dc] x6 (12)
Fasten off, leaving a long tail for sewing.
## Waist strap
Charcoal heather.
This strap is sewn to the Left Front hem, then wraps around the right side and buttons at the back. Start at the buttonhole end.
Row 1: ch 13, sc in 2nd ch from hook, dc in next ch, [sc, dc] x5 (12)
Row 2-3: ch 1, turn, [sc, dc] x6 (12)
Row 4: ch 1, turn, sc, dc, ch 2, sk 2 sts, [sc, dc] x2, ch 2, sk 2 sts, sc, dc (12)
Row 5: ch 1, turn, [sc, dc] x6, working 1 st in each st and in each ch (12)
Row 6-124 (6-136, 6-150): ch 1, turn, [sc, dc] x6 (12)
Fasten off, leaving a long tail for sewing.
## Front band and collar
Charcoal heather.
Row 1: ch 11, sc in 2nd ch from hook, dc in next ch, [sc, dc] x4 (10)
Row 2-168 (2-170, 2-172): ch 1, turn, [sc, dc] x5 (10)
Fasten off, leaving a long tail for sewing. Place a marker on Row 84 (85, 86). This is the center back of the collar.
## Armhole edging (make 2)
Charcoal heather.
Work these after the vest is sewn together. Join the yarn at the underarm side seam.
R1: ch 1, sc evenly around the armhole, 45 sts along each piece (3 sc along the 3 skipped sts, 1 sc in each row end of Rows 16-18, then 3 sc in every 2 row ends up to the shoulder), sl st to first sc (90)
R2: ch 1, [sc, dc] x45, sl st to first sc (90)
R3: ch 1, [dc, sc] x45, sl st to first dc (90)
R4: ch 1, [sc, dc] x45, sl st to first sc (90)
Fasten off and weave in the ends.`,
    assembly: [
      'Weave in all ends except the sewing tails. Pin each piece to its measurements, mist with water and let it dry. The back should measure 42 (47, 52) cm wide and 31 cm tall.',
      'Sew the shoulders: lay the last row of each front on the matching shoulder sts of the back (19 (22, 26) sts) and whipstitch. Leave the middle 28 (30, 32) back sts open as the back neck.',
      'Sew one Hem band along the foundation edge of the back, 1 band row to 1 back st, so the band runs from side edge to side edge.',
      'Sew the second Hem band along the foundation edge of the Right Front, starting at the side edge, 1 band row to 1 st. The last 9 (14, 20) band rows extend past the front tip.',
      'Sew the last 67 (70, 74) rows of the Waist strap along the foundation edge of the Left Front, 1 strap row to 1 st. The non-buttonhole end of the strap should line up with the side edge, and the buttonhole end stays free past the front tip.',
      'Sew the right side seam: the back and its hem band to the Right Front and its hem band.',
      'Lay the Right Front flat, then cross the Left Front over it. Bring the free end of the Right Front hem band across to the left side, under the Left Front. Sew the left side seam through all layers: the back and its hem band, the Left Front and the strap end, and the end of the Right Front hem band tucked between them.',
      'Pin the Front band and collar along the neckline. Match its center marker to the center of the back neck, then pin evenly down the diagonal edge of each front to the top of the hem band or strap. Sew in place along one long edge, then tack each short end to the top of the band below it.',
      'Work the Armhole edging around each armhole.',
      'Try the vest on and wrap the strap around your right side and across your back. Mark the buttonhole positions on the back hem band, about 3.5 cm to the left of center (as worn), and sew on the 2 buttons.',
      'Weave in all remaining ends and lightly steam the seams flat.',
    ],
    tricky: [
      { q: 'Check your gauge first', a: 'Crochet a swatch before you start: 18 hdc3 × 14 rows should measure 10 cm. If you have more stitches than the gauge, go up a hook size; if you have fewer, go down.' },
      { q: 'Finding the 3rd loop', a: 'Turn your work so you can see the back of the row. Below the top V of each hdc there is a horizontal bar, and that bar is the 3rd loop. Working into it pushes the V forward and gives the knit-look ridges. Always work into the same side so every row looks alike.' },
      { q: 'Hdc2tog in the 3rd loop', a: 'Yarn over, insert the hook in the 3rd loop of the next st and pull up a loop. Yarn over, insert in the 3rd loop of the following st and pull up a loop. Yarn over and pull through all 5 loops. Count your sts after each decrease row.' },
      { q: 'Keeping the diagonal on the right edge', a: 'Put a marker on the front edge after Row 1 and move it up every few rows. Every row has one decrease at the marked edge. If a row\'s decrease lands at the side edge instead, rip back that row.' },
      { q: 'Left and Right Fronts are mirror images', a: 'They are written separately on purpose. Do not make two of the same front, or the ridged side will face inward on one of them. Hold the finished fronts side by side before sewing: the diagonals should slant toward each other.' },
      { q: 'Griddle stitch rhythm', a: 'The bands alternate sc and dc. Because each row has an even number of sts, every sc lands on a dc and every dc lands on an sc without any extra counting, which builds the seed-stitch bumps. If two sc end up stacked, you missed a st.' },
      { q: 'Sewing the band to the diagonal', a: 'The diagonal edge is a mix of row ends and decreases, so it stretches. Pin the band at the center back, both shoulders and both lower ends first, then fill in the pins evenly between them before sewing. The band should lie flat without rippling.' },
      { q: 'Making the collar stand up', a: 'Sew the band with small, firm stitches along the back neck and do not stretch it there. The extra band length at the back neck makes it rise into a little stand collar.' },
      { q: 'Making it longer', a: 'Add rows to Rows 2–15 of the back and both fronts, and add the same number of rows to the Front band and collar for every 2 rows you add.' },
      { q: 'Choosing yarn', a: 'Choose a soft yarn with a little halo, such as wool-alpaca, to get the same heathered look.' },
    ],
  },
  {
    id: 'pink-sitting-dragon',
    name: 'Pink Sitting Dragon',
    date: '2026-11-19',
    types: ['fantasy'],
    categories: ['fantasy'],
    difficulty: 'hard',
    sizeCm: 15,
    size: 'about 15 cm (6 in) sitting',
    hook: '3.0 mm',
    yarn: 'DK',
    time: '8–10 hours',
    colors: [
      { name: 'Pink', hex: '#E79AB5' }, { name: 'Cream', hex: '#F4EADB' }, { name: 'Yellow', hex: '#E8B53A' },
    ],
    tags: ['dragon', 'pink', 'wings', 'tail', 'spikes', 'tapestry crochet', 'sitting'],
    blurb: 'A sweet pink dragon sitting on its haunches, with cream horns and spikes, striped pink-and-cream wings, golden almond eyes and a curled tail.',
    photos: [
      { src: '@img/pink-sitting-dragon-1.jpg', alt: 'Pink Sitting Dragon amigurumi held in a hand: a pink crochet dragon with cream horns, striped pink and cream wings, yellow eyes and a curled tail' },
      { src: '@img/pink-sitting-dragon-2.jpg', alt: 'Close-up of the dragon head with cream horns, embroidered yellow almond eyes and a small cream spike on the forehead' },
      { src: '@img/pink-sitting-dragon-3.jpg', alt: 'Close-up of a wing with pink ribs and cream panels, and the round back thigh with toes' },
    ],
    materials: [
      'DK or light worsted yarn in pink, about 120 m',
      'DK or light worsted yarn in cream, about 35 m',
      'Yellow yarn, a little for the eyes',
      '3 mm crochet hook',
      'Fiberfill stuffing',
      '1 pipe cleaner for the tail',
      'Tapestry needle',
    ],
    pattern: `## Head
Pink.
R1: 6 sc in MR (6)
R2: inc around (12)
R3: [sc, inc] x6 (18)
R4: [sc 2, inc] x6 (24)
R5: [sc 3, inc] x6 (30)
R6: [sc 4, inc] x6 (36)
R7-13: sc around (36)
R14: [sc 4, dec] x6 (30)
R15: [sc 3, dec] x6 (24)
R16: [sc 2, dec] x6 (18)
Start stuffing firmly.
R17: [sc, dec] x6 (12)
R18: dec x6 (6)
Close the hole and leave a tail to sew.
## Snout
Pink.
R1: 6 sc in MR (6)
R2: [sc, inc] x3 (9)
R3: [sc 2, inc] x3 (12)
R4: [sc 3, inc] x3 (15)
R5-6: sc around (15)
Fasten off with a long tail. Sew to the lower front of the head between R9 and R15, stuffing as you go.
Eyes: with yellow, embroider slanted almond eyes just above the snout sides, 6-7 stitches apart. Add 2 small pink stitches for nostrils.
## Horn (make 2)
Cream.
R1: 4 sc in MR (4)
R2: [sc, inc] x2 (6)
R3: [sc 2, inc] x2 (8)
R4: sc around (8)
Fasten off. Do not stuff, or stuff lightly. Sew on top of the head at R5-7, angled slightly back.
## Body and neck
Pink. Start at the bottom.
R1: 6 sc in MR (6)
R2: inc around (12)
R3: [sc, inc] x6 (18)
R4: [sc 2, inc] x6 (24)
R5: [sc 3, inc] x6 (30)
R6: [sc 4, inc] x6 (36)
R7: [sc 5, inc] x6 (42)
R8-15: sc around (42)
R16: [sc 5, dec] x6 (36)
R17-19: sc around (36)
R20: [sc 4, dec] x6 (30)
R21-22: sc around (30)
R23: [sc 3, dec] x6 (24)
R24-25: sc around (24)
Stuff the body firmly and keep the bottom flat so it sits.
R26: [sc 2, dec] x6 (18)
R27-34: sc around (18)
Stuff the neck firmly. Fasten off with a long tail and sew the head on, tilted slightly down and to one side.
## Back leg (make 2)
Pink. This is the big round thigh.
R1: 6 sc in MR (6)
R2: inc around (12)
R3: [sc, inc] x6 (18)
R4: [sc 2, inc] x6 (24)
R5-9: sc around (24)
R10: [sc 2, dec] x6 (18)
R11: [sc, dec] x6 (12)
Stuff lightly.
R12: dec x6 (6)
Close the hole. Flatten a little and sew to the lower sides of the body (R4-12) so the knees point forward.
## Back foot (make 2)
Pink.
R1: 6 sc in MR (6)
R2: [sc, inc] x3 (9)
R3-6: sc around (9)
Stuff lightly, flatten, and sew under the front of each thigh, pointing forward.
## Front leg (make 2)
Pink.
R1: 6 sc in MR (6)
R2: [sc, inc] x3 (9)
R3-4: sc around (9)
R5: [sc, dec] x3 (6)
R6-10: sc around (6)
Stuff only the paw. Sew the open end to the chest at about R17-19, with the paws resting on the thighs.
## Toe (make 12)
Pink.
R1: 4 sc in MR (4)
R2: sc around (4)
Fasten off. Sew 3 toes on the front of each back foot and 3 on each front paw.
## Tail
Pink. Start at the tip.
R1: 4 sc in MR (4)
R2: sc around (4)
R3: [sc, inc] x2 (6)
R4-7: sc around (6)
R8: [sc 2, inc] x2 (8)
R9-12: sc around (8)
R13: [sc 3, inc] x2 (10)
R14-17: sc around (10)
R18: [sc 4, inc] x2 (12)
R19-22: sc around (12)
Fold the end of a pipe cleaner over so it can't poke out. Put it inside and stuff lightly around it. Sew the tail to the lower back, then curl it around to the front beside a back leg.
## Spike (make 9)
Cream.
R1: 4 sc in MR (4)
R2: [sc, inc] x2 (6)
Fasten off. Do not stuff. Sew 7 down the middle of the back of the head, neck and back. Sew 1 near the tail tip and 1 small one on the forehead.
## Wing (make 2)
Worked flat in rows. P = pink, C = cream. In rows 3-12, carry the unused color inside the stitches (tapestry crochet) so the pink ribs stay straight.
Row 1: ch 20 in pink, sc in 2nd ch from hook and across (19)
Row 2: ch 1, turn, sc across (19)
Row 3-12: ch 1, turn, sc 1 P, sc 5 C, sc 1 P, sc 5 C, sc 1 P, sc 5 C, sc 1 P (19)
Row 13: points. Ch 1, turn. With pink, sl st 1. Then repeat 3 times: [with cream, sl st 1, hdc 1, (dc, ch 2, dc) in next st, hdc 1, sl st 1; with pink, sl st 1]. You now have 3 points.
Fasten off and weave in the ends.
Pinch the short pink edge of Row 1-2 nearest the body into a narrow base. Sew it to the upper back (around R20-24), with the pink arm edge on top and the points facing down and out.`,
    assembly: [
      'Sew the snout to the lower front of the head between R9 and R15, stuffing as you go. Embroider the yellow almond eyes and the 2 pink nostril stitches.',
      'Sew the horns on top of the head at R5–R7, angled slightly back.',
      'Sew the head onto the neck, tilted slightly down and to one side.',
      'Sew the back legs to the lower sides of the body (R4–R12) so the knees point forward, then sew a back foot under the front of each thigh.',
      'Sew the front legs to the chest at about R17–R19, with the paws resting on the thighs.',
      'Sew 3 toes on the front of each back foot and 3 on each front paw.',
      'Sew the tail to the lower back and curl it around to the front beside a back leg.',
      'Sew 7 spikes down the middle of the head, neck and back, 1 near the tail tip and 1 small one on the forehead.',
      'Sew the wings to the upper back (around R20–R24), pink arm edge on top and points facing down and out.',
    ],
    tricky: [
      { q: 'Straight wing ribs (tapestry crochet)', a: 'In rows 3–12, carry the color you are not using inside your stitches. That keeps the pink ribs in straight lines and hides the floats.' },
      { q: 'Making it sit', a: 'Stuff the body firmly but keep the bottom flat, so the dragon sits steadily on its own.' },
      { q: 'Pipe cleaner in the tail', a: 'Fold the end of the pipe cleaner over before you put it in, so it can\'t poke through the stitches. Stuff lightly around it so the tail can still curl.' },
      { q: 'Almond eyes', a: 'Embroider the eyes slanted, just above the sides of the snout and 6–7 stitches apart. Mark both ends with pins first so they match.' },
    ],
  },
  {
    id: 'mushroom-bunny',
    name: 'Mushroom Bunny',
    date: '2026-11-10',
    types: ['bunny', 'mushroom'],
    categories: ['animals', 'plants'],
    difficulty: 'medium',
    sizeCm: 18,
    size: 'about 18 cm (7 in) tall without the cap',
    hook: '3.5 mm (US E/4)',
    yarn: 'DK',
    time: '8–10 hours',
    colors: [
      { name: 'Cream', hex: '#F1E9D8' }, { name: 'Sage green', hex: '#8DA47A' }, { name: 'Brown', hex: '#7E4E2C' },
      { name: 'Dark green', hex: '#4F7044' }, { name: 'Light green', hex: '#9DBB83' }, { name: 'Light tan', hex: '#CDB08A' },
    ],
    tags: ['mushroom', 'cottagecore', 'forest', 'bag', 'embroidery', 'lop ears', 'leaves', 'ruffle'],
    blurb: 'A cream bunny with a green mushroom cap and a wavy cream ruffle underneath, long ears with leaf embroidery, a little round tail, a forehead leaf and a brown cross-body bag.',
    photos: [
      { src: '@img/mushroom-bunny-1.jpg', alt: 'Mushroom Bunny amigurumi: a cream crochet bunny with a sage-green mushroom cap, leaf-embroidered long ears and a brown cross-body bag' },
      { src: '@img/mushroom-bunny-2.jpg', alt: 'Close-up of the Mushroom Bunny face, showing the cream ruffle under the cap and the small brown leaf on the forehead' },
      { src: '@img/mushroom-bunny-3.jpg', alt: 'Close-up of the body with green leaf embroidery and the brown bag' },
    ],
    art: { kind: 'bunny', body: '#F3EBD8', ear: '#EFE4CF', cap: '#8FAE7E', spots: '#F7F0E0', leaves: '#5E8A5A', bag: '#8A6243' },
    materials: [
      'DK cotton yarn in cream (main color), about 100 g',
      'DK cotton yarn in sage green (cap), about 25 g',
      'DK cotton yarn in brown (bag and forehead leaf), about 15 g',
      'Dark green and light green yarn, small amounts for the leaf embroidery',
      'Light tan yarn, a small amount for the bag embroidery',
      '3.5 mm crochet hook',
      '10 mm black safety eyes (1 pair)',
      'Fiberfill stuffing',
      'Tapestry needle, stitch marker, pins and scissors',
    ],
    pattern: `## Head
Cream yarn. Work in a spiral and don't join rounds. Move your stitch marker up every round.
R1: 6 sc in MR (6)
R2: inc x6 (12)
R3: (sc, inc) x6 (18)
R4: (2 sc, inc) x6 (24)
R5: (3 sc, inc) x6 (30)
R6: (4 sc, inc) x6 (36)
R7: (5 sc, inc) x6 (42)
R8-17: sc around (42)
Eyes now: put the safety eyes between R12 and R13, 7 stitches apart. Snap the backs on firmly.
R18: (5 sc, dec) x6 (36)
R19: (4 sc, dec) x6 (30)
R20: (3 sc, dec) x6 (24)
R21: (2 sc, dec) x6 (18)
Stuff the head firmly.
R22: (sc, dec) x6 (12)
R23: dec x6 (6)
Fasten off, close the hole and weave in the end.
## Legs (make 2)
Cream yarn. The body starts at the legs: both legs are joined together, then you crochet the body up from there.
R1: 6 sc in MR (6)
R2: inc x6 (12)
R3: (sc, inc) x6 (18)
R4: BLO sc around, this makes a flat foot (18)
R5-8: sc around (18)
Leg 1: fasten off. Leg 2: don't cut the yarn.
## Body
Cream yarn, continuing from leg 2.
R1: from leg 2, ch 2 and attach to any stitch on leg 1. Sc 18 around leg 1, sc 2 along the chain, sc 18 around leg 2, sc 2 along the other side of the chain (40)
Put your marker here: this is the new start of the round.
R2-7: sc around (40)
R8: (8 sc, dec) x4 (36)
R9-10: sc around (36)
R11: (4 sc, dec) x6 (30)
R12-13: sc around (30)
R14: (3 sc, dec) x6 (24)
R15: sc around (24)
R16: (2 sc, dec) x6 (18)
Stuff the legs and body firmly. Fasten off and leave a long tail for sewing on the head.
## Arms (make 2)
Cream yarn.
R1: 6 sc in MR (6)
R2: (sc, inc) x3 (9)
R3: (2 sc, inc) x3 (12)
R4-10: sc around (12)
Stuff only the bottom half lightly.
R11: flatten the opening and sc 6 through both layers to close it (6)
Fasten off and leave a tail for sewing.
## Ears (make 2)
Cream yarn. The ears start at the bottom tip and are wider at the bottom, like in the photo.
R1: 6 sc in MR (6)
R2: (sc, inc) x3 (9)
R3: (2 sc, inc) x3 (12)
R4: (3 sc, inc) x3 (15)
R5-18: sc around (15)
R19: (3 sc, dec) x3 (12)
R20-26: sc around (12)
Don't stuff. Flatten the ear, then sc 6 through both layers to close the top.
Fasten off and leave a tail for sewing.
## Tail
Cream yarn.
R1: 6 sc in MR (6)
R2: inc x6 (12)
R3-4: sc around (12)
Stuff a little.
R5: dec x6 (6)
Fasten off and leave a tail for sewing.
## Mushroom cap
Green dome, in sage green.
R1: 6 sc in MR (6)
R2: inc x6 (12)
R3: (sc, inc) x6 (18)
R4: (2 sc, inc) x6 (24)
R5: (3 sc, inc) x6 (30)
R6: (4 sc, inc) x6 (36)
R7: (5 sc, inc) x6 (42)
R8: (6 sc, inc) x6 (48)
R9: (7 sc, inc) x6 (54)
R10: (8 sc, inc) x6 (60)
R11: sc around (60)
R12: (9 sc, inc) x6 (66)
R13: sc around (66)
R14: (10 sc, inc) x6 (72)
R15-17: sc around (72)
Cream underside: change to cream.
R18: BLO sc around, this makes a neat folded edge (72)
R19: (10 sc, dec) x6 (66)
R20: (9 sc, dec) x6 (60)
R21: (8 sc, dec) x6 (54)
R22: (7 sc, dec) x6 (48)
R23: (6 sc, dec) x6 (42)
Fasten off and leave a long tail. The hole in the middle is where the head goes.
## Wavy ruffle
Cream yarn, a separate piece worked in rows.
Row 1: ch 73. Sc in the 2nd ch from the hook and in each ch across (72)
Row 2: ch 2 (doesn't count as a stitch), 2 hdc in each stitch across (144)
Fasten off. Sew the two short ends together to make a ring.
Sew the straight edge (row 1) around the cap underside on R19, so that the wavy edge peeks out just below the green rim.
## Forehead leaf
Brown yarn.
Row 1: ch 6. Starting in the 2nd ch from the hook: sl st, sc, hdc, dc. In the last ch: hdc, ch 2, sl st in the 2nd ch from the hook for the pointy tip, hdc. Along the other side of the chain: dc, hdc, sc, sl st.
Fasten off. Stitch a vein down the middle with dark brown or tan yarn.
## Bag pouch
Brown yarn.
R1: ch 9. Sc in the 2nd ch from the hook, sc 6, 3 sc in the last ch. Turn and work along the other side of the chain: sc 6, 2 sc in the first ch (18)
R2-7: sc around (18)
Fasten off. Don't stuff. Flatten it into a little pouch.
## Bag flap and strap
Brown yarn.
Row 1: ch 8. Sc in the 2nd ch from the hook and across (7)
Row 2-5: ch 1, turn, sc across (7)
Row 6: ch 1, turn, dec, 3 sc, dec (5)
Row 7: ch 1, turn, dec, sc, dec (3)
Sc around the whole flap edge for a neat finish. Fasten off.
Sew the straight top of the flap to the back top edge of the pouch, then fold it over the front.
Strap: ch about 60, then sl st into the back bump of each chain back down. Sew one end to each side of the pouch.
Embroidery: with light tan yarn, stitch a few leaf-vein lines on the flap and a small sprout shape on the front of the pouch.
## Leaf embroidery
Use dark green for the stems and leaves and light green for the leaf centers. Split the yarn into 2 thinner strands if it looks too bulky.
Stems: back stitch or stem stitch in a gentle curve.
Leaves: a lazy daisy stitch, or 3 to 4 satin stitches side by side in a leaf shape. Add one light green straight stitch in the middle as a vein.
Ears (before sewing them on): one vine down the front of each ear, with 5 leaves alternating left and right.
Body (before attaching the arms and bag): one vine from one shoulder down across the belly to the opposite hip, with about 8 leaves. Run it the opposite way to the bag strap so that both show.`,
    assembly: [
      'Embroider the leaf vines on both ears and the body first. This is much easier while the pieces are loose.',
      'Head to body: pin the head onto the open neck of the body (R16). Make sure the eyes face forward, then sew all the way around. Add a little more stuffing in the neck before closing it up, so the head doesn\'t wobble.',
      'Ears: sew the flat top of each ear to the side of the head at R9–R10, right where the cap rim will cover the seam. Let them hang down beside the body.',
      'Cap: pull the cap over the top of the head so it covers down to about R8–R9 and the ear tops. Push a little stuffing into the brim so it stays puffy. Pin it level, then sew around the cream opening.',
      'Forehead leaf: sew it in the center of the forehead, just below the ruffle and above the eyes, pointing up.',
      'Arms: sew them to the sides of the body at R14–R15, angled slightly forward.',
      'Tail: sew it to the center back at about body R4–R5.',
      'Bag: place the strap over one shoulder so the bag rests on the opposite hip. Add a stitch at the shoulder so it stays in place.',
    ],
    tricky: [
      { q: 'Magic ring', a: 'Wrap the yarn around 2 fingers, insert the hook, pull up a loop, ch 1, then work the sc into the ring. Pull the tail to close it tight.' },
      { q: 'Invisible decrease', a: 'Insert the hook into the front loop of the next stitch and the front loop of the one after it (3 loops on the hook), yarn over and pull through 2 loops, then yarn over and pull through both. It\'s much neater than a normal sc2tog.' },
      { q: 'Joining the legs', a: 'Count your stitches carefully. You should have exactly 40 after body R1. If there\'s a small hole between the legs, close it with your yarn tail.' },
      { q: 'BLO rounds (foot sole, cap edge)', a: 'Only crochet into the back loop. The unused front loops make a ridge, and that ridge is what gives the sharp edge.' },
      { q: 'Safety eyes', a: 'Always put them in before you close the head. Check where they sit from the front before snapping on the backs, because they\'re very hard to remove afterwards.' },
      { q: 'Lining up the cap', a: 'Use 4 pins at the front, back and both sides first, then sew. That keeps the cap from sitting crooked.' },
      { q: 'Lazy daisy leaf', a: 'Come up at the base of the leaf, go back down into the same hole and leave a loop. Come up at the leaf tip inside the loop, then go down just outside it to hold the loop in place.' },
      { q: 'Color change', a: 'On the last stitch before the new color, pull the new color through the final 2 loops.' },
      { q: 'Hook size', a: '3.5 mm is a little big for amigurumi with DK yarn. Crochet tightly so the stuffing doesn\'t show. If you still see gaps, go down to a 3 mm hook.' },
    ],
  },
  {
    id: 'sleepy-honey-bear',
    name: 'Sleepy Honey Bear',
    date: '2026-10-22',
    types: ['bear'],
    categories: ['animals'],
    difficulty: 'easy',
    sizeCm: 14,
    size: '14 cm (5.5 in) tall',
    hook: '3.5 mm (US E/4)',
    yarn: 'Worsted',
    time: '3–4 hours',
    colors: [
      { name: 'Honey brown', hex: '#B98552' }, { name: 'Oatmeal', hex: '#E9D8BC' }, { name: 'Amber', hex: '#D9A441' }, { name: 'Dark brown', hex: '#4A3428' },
    ],
    tags: ['honey', 'sleepy', 'beginner', 'gift', 'baby', 'teddy'],
    blurb: 'A drowsy little teddy hugging his honey pot. Embroidered sleepy eyes make him safe for babies and a great first amigurumi.',
    art: { kind: 'bear', body: '#B98552', belly: '#E9D8BC', sleepy: true, pot: '#D9A441', yarn: '#D9A441', handle: '#8FAE7E', bg: ['#F1E3CC', '#EDE6DA', '#F6E2D8'] },
    photoViews: [0, 1, 2],
    materials: [
      'Worsted yarn in honey brown, about 40 g',
      'Worsted yarn in oatmeal, about 10 g',
      'Worsted yarn in amber, about 10 g',
      'Dark brown yarn for embroidery',
      '3.5 mm crochet hook',
      'Fiberfill stuffing',
      'Stitch marker and tapestry needle',
    ],
    pattern: `## Head
Honey brown yarn.
R1: 6 sc in MR (6)
R2: inc x 6 (12)
R3: (sc, inc) x 6 (18)
R4: (2 sc, inc) x 6 (24)
R5: (3 sc, inc) x 6 (30)
R6: (4 sc, inc) x 6 (36)
R7-12: sc around (36)
R13: (4 sc, dec) x 6 (30)
R14: (3 sc, dec) x 6 (24)
R15: (2 sc, dec) x 6 (18)
Stuff firmly.
R16: (sc, dec) x 6 (12)
R17: dec x 6 (6)
FO and close.
## Ears (make 2)
Honey brown yarn.
R1: 6 sc in MR (6)
R2: inc x 6 (12)
R3-4: sc around (12)
Do not stuff. Flatten and FO, leaving a tail.
## Muzzle
Oatmeal yarn.
R1: 6 sc in MR (6)
R2: inc x 6 (12)
R3: (sc, inc) x 6 (18)
R4: sc around (18)
FO, leaving a tail. Embroider the nose with dark brown before sewing.
## Body
Honey brown yarn.
R1: 6 sc in MR (6)
R2: inc x 6 (12)
R3: (sc, inc) x 6 (18)
R4: (2 sc, inc) x 6 (24)
R5-10: sc around (24)
R11: (2 sc, dec) x 6 (18)
R12: sc around (18)
Stuff and FO with a long tail.
## Arms and legs (make 4)
R1: 6 sc in MR (6)
R2: (sc, inc) x 3 (9)
R3-6: sc around (9)
Stuff lightly, flatten and FO.
## Honey pot
Amber yarn.
R1: 6 sc in MR (6)
R2: inc x 6 (12)
R3: (sc, inc) x 6 (18)
R4: BLO sc around (18)
R5-8: sc around (18)
R9: BLO sl st around (18)
Stuff lightly. Embroider honey drips with oatmeal yarn.`,
    assembly: [
      'Sew the muzzle to the lower half of the face and stuff it lightly before closing.',
      'Embroider sleepy eyes as two small curves, 4 stitches above the muzzle.',
      'Sew the ears to the top of the head between R4 and R6.',
      'Sew the head onto the body.',
      'Attach the legs to the bottom of the body and the arms at the sides.',
      'Sew the honey pot between the arms, then tack the paws onto the pot.',
    ],
    tricky: [
      { q: 'Even sleepy eyes', a: 'Mark both ends of each eye with pins first. Use a long backstitch in a gentle curve and check from the front before tying off.' },
      { q: 'Sewing the head on straight', a: 'Pin the head at four points (front, back, sides) before sewing, and look at the bear from the front once more before you stitch.' },
    ],
  },
  {
    id: 'pumpkin-patch-dragon',
    name: 'Pumpkin Patch Dragon',
    date: '2026-10-05',
    types: ['fantasy'],
    categories: ['fantasy', 'seasonal'],
    difficulty: 'hard',
    sizeCm: 24,
    size: '24 cm (9.5 in) tall',
    hook: '3.0 mm (US C/2–D/3)',
    yarn: 'DK',
    time: '10–12 hours',
    colors: [
      { name: 'Pumpkin orange', hex: '#D98A4E' }, { name: 'Cream', hex: '#F3EBD8' }, { name: 'Sage green', hex: '#8FAE7E' }, { name: 'Chestnut brown', hex: '#8A6243' },
    ],
    tags: ['autumn', 'fall', 'halloween', 'wings', 'tail', 'dragon', 'pumpkin'],
    blurb: 'A friendly autumn dragon with sage-green wings, a striped cream belly and a tiny pumpkin stem on his head. Lots of parts, lots of love.',
    art: { kind: 'dragon', body: '#D98A4E', belly: '#F3EBD8', wing: '#8FAE7E', horn: '#E9D8BC', leafHat: true, yarn: '#D98A4E', handle: '#8A6243', bg: ['#F3E0D2', '#EDE4D3', '#E4ECDF'] },
    photoViews: [0, 1, 2],
    materials: [
      'DK yarn in pumpkin orange, about 80 g',
      'DK yarn in cream, about 20 g',
      'DK yarn in sage green, about 25 g',
      'DK yarn in chestnut brown and oatmeal, scraps',
      '3.0 mm crochet hook',
      '12 mm safety eyes',
      'Fiberfill stuffing',
      'Pipe cleaners (optional, for poseable wings)',
      'Stitch markers, pins and tapestry needle',
    ],
    pattern: `## Head
Pumpkin orange yarn.
R1: 6 sc in MR (6)
R2: inc x 6 (12)
R3: (sc, inc) x 6 (18)
R4: (2 sc, inc) x 6 (24)
R5: (3 sc, inc) x 6 (30)
R6: (4 sc, inc) x 6 (36)
R7: (5 sc, inc) x 6 (42)
R8: (6 sc, inc) x 6 (48)
R9-17: sc around (48)
Place safety eyes between R13 and R14, 9 stitches apart.
R18: (6 sc, dec) x 6 (42)
R19: (5 sc, dec) x 6 (36)
R20: (4 sc, dec) x 6 (30)
R21: (3 sc, dec) x 6 (24)
Stuff firmly.
R22: (2 sc, dec) x 6 (18)
R23: (sc, dec) x 6 (12)
R24: dec x 6 (6)
## Snout
Pumpkin orange yarn.
R1: ch 7, sc in 2nd ch from hook, 4 sc, 3 sc in last ch, 4 sc on the other side, 2 sc in last ch (14)
R2: inc, 4 sc, 3 inc, 4 sc, 2 inc (20)
R3-5: sc around (20)
FO, leaving a tail. Embroider two nostrils.
## Horns (make 2)
Oatmeal yarn.
R1: 4 sc in MR (4)
R2: (sc, inc) x 2 (6)
R3: (2 sc, inc) x 2 (8)
R4-5: sc around (8)
## Body
Pumpkin orange yarn.
R1: 6 sc in MR (6)
R2: inc x 6 (12)
R3: (sc, inc) x 6 (18)
R4: (2 sc, inc) x 6 (24)
R5: (3 sc, inc) x 6 (30)
R6: (4 sc, inc) x 6 (36)
R7-14: sc around (36)
R15: (4 sc, dec) x 6 (30)
R16-17: sc around (30)
R18: (3 sc, dec) x 6 (24)
Stuff firmly and FO with a long tail.
## Belly patch
Cream yarn, worked flat.
R1: 6 sc in MR, do not join (6)
R2: ch 1, turn, inc x 6 (12)
R3: ch 1, turn, (sc, inc) x 6 (18)
R4: ch 1, turn, (2 sc, inc) x 6 (24)
Embroider 3 brown stripes across before sewing on.
## Wings (make 2)
Sage green yarn, worked in rows.
Row 1: ch 3, 2 sc in 2nd ch from hook, sc (3)
Row 2: ch 1, turn, inc, sc, inc (5)
Row 3: ch 1, turn, inc, 3 sc, inc (7)
Row 4: ch 1, turn, inc, 5 sc, inc (9)
Row 5: ch 1, turn, (sl st, ch 2, dc, ch 2, sl st) x 3 to make scallops
Make a second identical layer and sc both layers together, slipping a pipe cleaner between them if you like.
## Tail
Pumpkin orange yarn.
R1: 4 sc in MR (4)
R2: (sc, inc) x 2 (6)
R3: (2 sc, inc) x 2 (8)
R4: (3 sc, inc) x 2 (10)
R5: (4 sc, inc) x 2 (12)
R6: (5 sc, inc) x 2 (14)
R7: (6 sc, inc) x 2 (16)
R8: (7 sc, inc) x 2 (18)
R9-12: sc around (18)
Stuff as you go. FO with a long tail.
## Spikes (make 3)
Sage green yarn.
R1: 3 sc in MR (3)
R2: (sc, inc) x 1, sc (4)
R3: (sc, inc) x 2 (6)
## Arms and legs (make 4)
R1: 6 sc in MR (6)
R2: inc x 6 (12)
R3-4: sc around (12)
R5: (sc, dec) x 4 (8)
R6-8: sc around (8)`,
    assembly: [
      'Stuff and sew the snout to the lower half of the face, just below the eyes.',
      'Sew the horns to the top of the head between R5 and R7, about 12 stitches apart.',
      'Sew the three spikes in a line down the middle of the head, between the horns.',
      'Sew the belly patch to the front of the body.',
      'Attach the head to the body, then the wings to the back, 3 rounds below the neck.',
      'Sew the tail to the lower back so the dragon can lean on it.',
      'Attach arms and legs. Add a little brown stem and leaf to the top of the head.',
    ],
    tricky: [
      { q: 'Starting the oval snout', a: 'Work around both sides of the foundation chain. Put a marker in the first stitch, the 3-sc corners are what make it oval.' },
      { q: 'Scalloped wing edges', a: 'Each scallop is sl st, ch 2, dc, ch 2, sl st in the same stitch. Block the wings flat with a little steam before sewing.' },
      { q: 'Making him stand', a: 'Stuff the legs firmly and sew them a little forward. The tail acts as a third leg, so sew it low and flat against the floor.' },
    ],
  },
  {
    id: 'moon-cat',
    name: 'Moon Cat',
    date: '2026-09-30',
    types: ['cat'],
    categories: ['animals', 'fantasy'],
    difficulty: 'medium',
    sizeCm: 16,
    size: '16 cm (6.3 in) tall',
    hook: '3.0 mm (US C/2–D/3)',
    yarn: 'DK',
    time: '5–6 hours',
    colors: [
      { name: 'Mist grey', hex: '#A9A6A8' }, { name: 'Butter yellow', hex: '#EBCB72' }, { name: 'Blush pink', hex: '#E8B4B4' },
    ],
    tags: ['moon', 'night', 'celestial', 'whiskers', 'tail', 'stars'],
    blurb: 'A soft grey kitty with a crescent moon on her tummy and a little star by her ear. Perfect for bedtime cuddles.',
    art: { kind: 'cat', body: '#A9A6A8', moon: '#EBCB72', star: true, yarn: '#EBCB72', handle: '#A8566A', bg: ['#E6E3EA', '#EFE4D2', '#E4ECDF'] },
    photoViews: [0, 1, 2],
    materials: [
      'DK yarn in mist grey, about 50 g',
      'DK yarn in butter yellow, about 5 g',
      'Blush pink yarn for the nose and inner ears',
      '3.0 mm crochet hook',
      '10 mm safety eyes',
      'Fiberfill stuffing',
      'Black embroidery floss for whiskers',
    ],
    pattern: `## Head
Mist grey yarn.
R1: 6 sc in MR (6)
R2: inc x 6 (12)
R3: (sc, inc) x 6 (18)
R4: (2 sc, inc) x 6 (24)
R5: (3 sc, inc) x 6 (30)
R6: (4 sc, inc) x 6 (36)
R7: (5 sc, inc) x 6 (42)
R8-14: sc around (42)
Place safety eyes between R10 and R11, 8 stitches apart.
R15: (5 sc, dec) x 6 (36)
R16: (4 sc, dec) x 6 (30)
R17: (3 sc, dec) x 6 (24)
R18: (2 sc, dec) x 6 (18)
Stuff firmly.
R19: (sc, dec) x 6 (12)
R20: dec x 6 (6)
## Ears (make 2)
Mist grey yarn.
R1: 4 sc in MR (4)
R2: (sc, inc) x 2 (6)
R3: (sc, inc) x 3 (9)
R4: (2 sc, inc) x 3 (12)
R5: sc around (12)
Flatten and FO. Embroider a pink triangle inside.
## Body
Mist grey yarn.
R1: 6 sc in MR (6)
R2: inc x 6 (12)
R3: (sc, inc) x 6 (18)
R4: (2 sc, inc) x 6 (24)
R5: (3 sc, inc) x 6 (30)
R6-12: sc around (30)
R13: (3 sc, dec) x 6 (24)
R14: (2 sc, dec) x 6 (18)
Stuff and FO with a long tail.
## Tail
Mist grey yarn.
R1: 6 sc in MR (6)
R2-20: sc around (6)
Stuff only the first few rounds. FO.
## Crescent moon
Butter yellow yarn, worked in rows.
Row 1: ch 10, sc in 2nd ch, hdc, 2 dc, hdc, 2 sc, sl st (8)
FO and curl the piece into a crescent while sewing it on.
## Paws (make 4)
R1: 6 sc in MR (6)
R2: (sc, inc) x 3 (9)
R3-5: sc around (9)`,
    assembly: [
      'Sew the ears to the top of the head between R4 and R7.',
      'Embroider a pink nose between the eyes and three whiskers on each side.',
      'Sew the head to the body.',
      'Sew the crescent moon to the tummy and embroider a little yellow star near one ear.',
      'Attach the paws and curl the tail around one side.',
    ],
    tricky: [
      { q: 'Pointy ears', a: 'Starting with 4 sc instead of 6 gives a sharper tip. Pull the magic ring very tight.' },
      { q: 'Whiskers that stay put', a: 'Use one strand of floss and knot it inside the head. A drop of fabric glue on the knot helps.' },
    ],
  },
  {
    id: 'little-frog-prince',
    name: 'Little Frog Prince',
    date: '2026-08-18',
    types: ['frog'],
    categories: ['animals', 'fantasy'],
    difficulty: 'easy',
    sizeCm: 10,
    size: '10 cm (4 in) tall',
    hook: '3.5 mm (US E/4)',
    yarn: 'Worsted',
    time: '2–3 hours',
    colors: [
      { name: 'Moss green', hex: '#7FA36B' }, { name: 'Light sage', hex: '#CFE0BE' }, { name: 'Gold', hex: '#D9B04A' },
    ],
    tags: ['pond', 'crown', 'prince', 'beginner', 'quick', 'fairy tale'],
    blurb: 'A round little frog with a big smile and a golden crown. A quick, beginner-friendly make that works up in an evening.',
    art: { kind: 'frog', body: '#7FA36B', belly: '#CFE0BE', crown: '#D9B04A', yarn: '#7FA36B', handle: '#D9B04A', bg: ['#E4ECDF', '#F1E8D2', '#EFE4D2'] },
    photoViews: [0, 1, 2],
    materials: [
      'Worsted yarn in moss green, about 30 g',
      'Worsted yarn in light sage, about 5 g',
      'Worsted yarn in gold, about 5 g',
      '3.5 mm crochet hook',
      '8 mm safety eyes and white felt',
      'Fiberfill stuffing',
    ],
    pattern: `## Head and body (one piece)
Moss green yarn.
R1: 6 sc in MR (6)
R2: inc x 6 (12)
R3: (sc, inc) x 6 (18)
R4: (2 sc, inc) x 6 (24)
R5: (3 sc, inc) x 6 (30)
R6: (4 sc, inc) x 6 (36)
R7-13: sc around (36)
R14: (4 sc, dec) x 6 (30)
R15: (3 sc, dec) x 6 (24)
Stuff firmly.
R16: (2 sc, dec) x 6 (18)
R17: (sc, dec) x 6 (12)
R18: dec x 6 (6)
## Eye bumps (make 2)
R1: 6 sc in MR (6)
R2: inc x 6 (12)
R3-4: sc around (12)
Push the safety eye through a small white felt circle and then through R3.
## Belly
Light sage yarn.
R1: 6 sc in MR (6)
R2: inc x 6 (12)
R3: (sc, inc) x 6 (18)
## Crown
Gold yarn.
Row 1: ch 13, sl st to the first ch to make a ring (13)
R2: sc around (13)
R3: (sl st, ch 3, sl st in the same st, sl st) x 6 for the points`,
    assembly: [
      'Sew the eye bumps to the top of the head, 2 stitches apart.',
      'Embroider a wide smile across the front with dark brown yarn.',
      'Sew the belly circle to the lower front.',
      'Tack the crown between the eye bumps.',
    ],
    tricky: [
      { q: 'Crown standing up', a: 'Starch the crown lightly or work it with a hook one size smaller so the points stay stiff.' },
    ],
  },
  {
    id: 'strawberry-keychain',
    name: 'Strawberry Keychain',
    date: '2026-07-05',
    types: ['food'],
    categories: ['food', 'small', 'seasonal'],
    difficulty: 'easy',
    sizeCm: 6,
    size: '6 cm (2.4 in) tall',
    hook: '2.5 mm (US B/1–C/2)',
    yarn: 'Fingering',
    time: '1 hour',
    colors: [
      { name: 'Berry red', hex: '#D9634F' }, { name: 'Leaf green', hex: '#5E8A5A' }, { name: 'Seed yellow', hex: '#F2DC8A' },
    ],
    tags: ['keychain', 'fruit', 'summer', 'gift', 'quick', 'market', 'bag charm'],
    blurb: 'A tiny smiling strawberry for your keys or bag. Makes a lovely quick gift and uses up yarn scraps.',
    art: { kind: 'strawberry', body: '#D9634F', leaf: '#5E8A5A', seed: '#F2DC8A', yarn: '#D9634F', handle: '#5E8A5A', bg: ['#F6E2D8', '#E4ECDF', '#F5ECCB'] },
    photoViews: [0, 1, 2],
    materials: [
      'Fingering or sport cotton in berry red, about 5 g',
      'Fingering cotton in leaf green, a scrap',
      'Yellow embroidery floss for the seeds',
      '2.5 mm crochet hook',
      '5 mm safety eyes (or embroider them)',
      'A small amount of stuffing',
      'Keyring with a jump ring',
    ],
    pattern: `## Berry
Berry red yarn.
R1: 6 sc in MR (6)
R2: (sc, inc) x 3 (9)
R3: (2 sc, inc) x 3 (12)
R4: (3 sc, inc) x 3 (15)
R5: (4 sc, inc) x 3 (18)
R6: (5 sc, inc) x 3 (21)
R7-9: sc around (21)
Place eyes between R7 and R8, 4 stitches apart. Embroider seeds.
R10: (5 sc, dec) x 3 (18)
R11: (4 sc, dec) x 3 (15)
Stuff.
R12: (3 sc, dec) x 3 (12)
R13: dec x 6 (6)
## Leaves
Leaf green yarn.
R1: 5 sc in MR (5)
R2: (ch 4, sl st in 2nd ch from hook, sc, hdc, sl st in the next MR st) x 5 for five leaves
## Keychain loop
Leaf green yarn.
Row 1: ch 8, sl st into the first ch to form a loop (8)`,
    assembly: [
      'Sew the leaves to the top of the berry, covering the closing hole.',
      'Sew the chain loop through the center of the leaves.',
      'Open the jump ring, slip it through the loop, and close it onto the keyring.',
    ],
    tricky: [
      { q: 'Tiny stitches', a: 'With fingering yarn and a small hook, a stitch marker in every round helps a lot. Good light helps too!' },
      { q: 'Making it sturdy', a: 'Sew the loop through the leaves and into the berry a few times, so it holds up to daily use on keys.' },
    ],
  },
];
