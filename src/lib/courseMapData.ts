// ─────────────────────────────────────────────────────────────────────────────
// Great Trail Golf Course — Official Scorecard Data
// Source: https://greattrailgc.com/golf/course-details/
// Playing tips are placeholders — easy to update later.
// ─────────────────────────────────────────────────────────────────────────────

export type TeeColor = 'blue' | 'white' | 'gold' | 'red'

export interface HoleData {
  hole: number
  par: number
  handicap: number
  yardages: Record<TeeColor, number>
  tip: string          // Playing tip — update with real course notes
  shape: 'straight' | 'dogleg-left' | 'dogleg-right'
}

export interface NineData {
  id: string
  label: string
  shortLabel: string
  color: string        // accent color for this nine
  holes: HoleData[]
  totals: Record<TeeColor | 'par', number>
}

export const NINES: NineData[] = [
  {
    id: 'front',
    label: 'Front Nine',
    shortLabel: 'Front',
    color: '#1a3a2a',
    holes: [
      { hole:1,  par:4, handicap:3,  shape:'straight',     yardages:{ blue:393, white:384, gold:287, red:287 }, tip:'Strong opener. Drive center-left to avoid the fairway bunker on the right. Approach plays longer than it looks.' },
      { hole:2,  par:4, handicap:5,  shape:'dogleg-right', yardages:{ blue:348, white:336, gold:249, red:249 }, tip:'Slight dogleg right. Lay up short of the corner or cut the corner with a draw. Green slopes front to back.' },
      { hole:3,  par:3, handicap:8,  shape:'straight',     yardages:{ blue:154, white:126, gold:126, red:126 }, tip:'Short par 3. Club selection is key — wind can swirl here. Aim center of green and take your par.' },
      { hole:4,  par:4, handicap:9,  shape:'straight',     yardages:{ blue:289, white:278, gold:266, red:266 }, tip:'Reachable par 4. Big hitters can go for the green. Lay up to your favorite wedge distance if unsure.' },
      { hole:5,  par:4, handicap:4,  shape:'straight',     yardages:{ blue:348, white:313, gold:298, red:298 }, tip:'One of the toughest driving holes on the front. Fairway narrows — play to the fat part and set up a mid-iron in.' },
      { hole:6,  par:4, handicap:7,  shape:'dogleg-left',  yardages:{ blue:249, white:239, gold:229, red:229 }, tip:'Short par 4 with a dogleg left. Don\'t overcook the driver. A 3-wood or hybrid sets up a simple wedge approach.' },
      { hole:7,  par:4, handicap:6,  shape:'straight',     yardages:{ blue:348, white:325, gold:288, red:288 }, tip:'Solid par 4. Drive the ball right-center. The green has subtle breaks — read the putt carefully from below the hole.' },
      { hole:8,  par:5, handicap:2,  shape:'straight',     yardages:{ blue:427, white:400, gold:297, red:297 }, tip:'The long par 5 on the front. Lay up to a comfortable third-shot distance. Green is guarded — don\'t short-side yourself.' },
      { hole:9,  par:3, handicap:1,  shape:'straight',     yardages:{ blue:193, white:170, gold:126, red:126 }, tip:'Finishing par 3 on the front. The hardest handicap hole. Take enough club. A two-putt par is a great result here.' },
    ],
    totals: { blue:2749, white:2571, gold:2166, red:2166, par:35 },
  },
  {
    id: 'middle',
    label: 'Middle Nine',
    shortLabel: 'Middle',
    color: '#2e5a3a',
    holes: [
      { hole:10, par:4, handicap:4,  shape:'straight',     yardages:{ blue:319, white:290, gold:248, red:248 }, tip:'Good starting hole for the middle nine. Fairway is generous — put your drive in play and take dead aim at the flag.' },
      { hole:11, par:4, handicap:2,  shape:'dogleg-right', yardages:{ blue:359, white:344, gold:276, red:276 }, tip:'Demanding par 4. Second toughest handicap on the middle nine. Stay right of center off the tee to open the green.' },
      { hole:12, par:3, handicap:7,  shape:'straight',     yardages:{ blue:144, white:122, gold:111, red:111 }, tip:'Short but tricky par 3. The green is smaller than it looks. Aim for the center and avoid the trouble short.' },
      { hole:13, par:4, handicap:3,  shape:'dogleg-left',  yardages:{ blue:356, white:285, gold:267, red:267 }, tip:'Dogleg left par 4. Resist the urge to cut the corner — there\'s trouble on the left. Take the angle and play to the fat of the green.' },
      { hole:14, par:4, handicap:5,  shape:'straight',     yardages:{ blue:282, white:272, gold:202, red:202 }, tip:'Shorter par 4 with risk/reward off the tee. Bigger hitters can challenge the green. Layup plays as a short wedge.' },
      { hole:15, par:4, handicap:9,  shape:'straight',     yardages:{ blue:310, white:300, gold:269, red:269 }, tip:'Easiest handicap hole on the middle nine. Play smart, make your par, and carry momentum into 16.' },
      { hole:16, par:4, handicap:1,  shape:'straight',     yardages:{ blue:415, white:395, gold:288, red:288 }, tip:'The signature tough hole. Number 1 handicap. Long par 4 — hit a quality drive and give yourself a chance with your second shot.' },
      { hole:17, par:5, handicap:6,  shape:'dogleg-left',  yardages:{ blue:576, white:435, gold:344, red:344 }, tip:'Long par 5. Three-shot hole for most. Play safely to set up a comfortable third shot. Avoid the trouble on the dogleg.' },
      { hole:18, par:4, handicap:8,  shape:'straight',     yardages:{ blue:292, white:263, gold:202, red:202 }, tip:'Finishing par 4 on the middle nine. Great chance to finish strong. Play aggressive on your approach — the green accepts it.' },
    ],
    totals: { blue:3053, white:2706, gold:2207, red:2207, par:36 },
  },
  {
    id: 'back',
    label: 'Back Nine',
    shortLabel: 'Back',
    color: '#1d4d2e',
    holes: [
      { hole:19, par:4, handicap:3,  shape:'straight',     yardages:{ blue:366, white:356, gold:284, red:284 }, tip:'Strong opening hole on the back nine. Third toughest handicap. Accurate drive is key — miss left and you\'re in trouble.' },
      { hole:20, par:4, handicap:4,  shape:'straight',     yardages:{ blue:354, white:340, gold:285, red:285 }, tip:'Solid par 4. The fairway slopes left to right. Allow for that with your tee shot and attack the center of the green.' },
      { hole:21, par:4, handicap:7,  shape:'dogleg-right', yardages:{ blue:298, white:281, gold:265, red:265 }, tip:'Shorter par 4 with a slight bend. Don\'t overswing — a controlled drive to the corner sets up an easy approach.' },
      { hole:22, par:4, handicap:9,  shape:'straight',     yardages:{ blue:255, white:226, gold:205, red:205 }, tip:'Reachable par 4. Easiest handicap on the back nine. Go for it if conditions allow, but the green is tricky — don\'t make bogey.' },
      { hole:23, par:3, handicap:6,  shape:'straight',     yardages:{ blue:181, white:171, gold:162, red:162 }, tip:'The longest par 3 on the back nine. Wind is a factor. Take enough club and aim for the safe part of the green.' },
      { hole:24, par:4, handicap:8,  shape:'dogleg-left',  yardages:{ blue:339, white:328, gold:279, red:279 }, tip:'Dogleg left. Don\'t get too cute off the tee. The bend rewards a fade — position your drive right and the green opens up.' },
      { hole:25, par:4, handicap:1,  shape:'straight',     yardages:{ blue:400, white:374, gold:352, red:352 }, tip:'The hardest hole on the back nine. Number 1 handicap for a reason. Long and demanding. Accurate second shot is everything.' },
      { hole:26, par:3, handicap:5,  shape:'straight',     yardages:{ blue:157, white:150, gold:115, red:115 }, tip:'Short par 3 before the big finish. Club down and commit. Missing short leaves a tricky chip — take enough stick.' },
      { hole:27, par:5, handicap:2,  shape:'straight',     yardages:{ blue:549, white:523, gold:379, red:379 }, tip:'Epic finishing hole. The longest on the course. Three shots for almost everyone. Make your 3 and finish the round in style.' },
    ],
    totals: { blue:2899, white:2749, gold:2326, red:2326, par:35 },
  },
]

export const TEE_COLORS: { key: TeeColor; label: string; dot: string; text: string; activeText: string }[] = [
  { key: 'blue',  label: 'Blue',  dot: '#1d4ed8', text: '#1d4ed8', activeText: '#fff' },
  { key: 'white', label: 'White', dot: '#cbd5e1', text: '#475569', activeText: '#1a3a2a' },
  { key: 'gold',  label: 'Gold',  dot: '#c99a18', text: '#c99a18', activeText: '#fff' },
  { key: 'red',   label: 'Red',   dot: '#dc2626', text: '#dc2626', activeText: '#fff' },
]

export const COURSE_MAP_IMAGE =
  'https://i0.wp.com/greattrailgc.com/wp-content/uploads/2026/03/Great-Trail-Golf-Course-Course-and-Hole-Layout-scaled.jpg?fit=2560%2C1607&ssl=1'

// Par shape visuals
export const PAR_META: Record<number, { bg: string; text: string; label: string }> = {
  3: { bg: '#dbeafe', text: '#1e40af', label: 'Par 3' },
  4: { bg: '#dcfce7', text: '#15803d', label: 'Par 4' },
  5: { bg: '#fef9c3', text: '#92400e', label: 'Par 5' },
}
