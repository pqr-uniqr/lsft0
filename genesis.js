// @ts-nocheck genesis.js - the editors of GENESIS.txt (and of
// IDENTITY.txt, at L3): the primary's page, driven by a keyboard with
// vim's bindings, in two dresses at three layers of the substrate.
//
// every file has layers of representations down the substrate: the plain
// path is the interface, the primary representation; /_/path is L1, the
// user-facing application over HTTP for navigating and editing the
// mycelium; /_/_/path is L2, the agent-facing protocol that exposes the
// file system over HTTP; from /_/_/_/path (L3) down the layers are open: a
// scratch space for expressions that may become primary, and a closet of
// improvised alternative representations. two are here:
//
//   L3  http://vostok.local:8880/_/_/_/vvill/GENESIS.txt    conscious()
//       the editor in Pete's editor's dress, not the harness's: the Ctrl
//       Custom theme's purple page and orange ink (the other sentence
//       blue, > lines ctrl's green), his red cursor and selection and
//       yellow matches, and the Ac437 Nix8810 M16 font at his size,
//       leading and tracking, served from /_fonts. one scheme in either
//       device mode.
//   L4  http://vostok.local:8880/_/_/_/_/vvill/GENESIS.txt  surface()
//       the surface expression (genesis.reader.js, the primary) as a vim
//       editor, the two merged: its white page and black and red
//       sentences, the gutter numbers bold and full, the loop headers in
//       the body's style, the frame's monospace at its size, light or
//       dark as the device or the pin says, or one of the schemes the
//       reader and this page share (genesis.scheme.js: ctrl, the L3's
//       dress, and navy), and its organs: the bar that names the loop
//       and the layer in view (genesis.bar.js), that layer boxed, and
//       the flash readers (genesis.flash.js), reading the model
//       (genesis.model.js) live from the buffer; with the L3's pane, 56
//       columns and centered, its ruler, red, and in exonormal mode the
//       caret's crosshair, two hairlines across the view. the bar tracks the
//       caret when it is in view, else the page's center as the reader
//       does; its taps switch the scheme; Tab and Shift+Tab step the
//       layers from the cursor's, the layer's first line set in the
//       middle of the view; the player, open, has the keys; a
//       re-render stops a flash. the file has a B side,
//       rejects.GENESIS.txt, kept by the same page: ⌘↩ in visual mode
//       cuts the selection and appends it there, a block of its own, and
//       Backspace in normal mode shows it over the page, read fresh, in
//       a plain textbox (Escape or Backspace closes it); the B side's
//       own page has Backspace back to the file (writing first).
//       Space leaves normal mode for EXONORMAL mode, where the file is
//       a matrix of characters: the cursor, an arrow pointing its way,
//       moves by w a s d at a set speed (Shift faster, Ctrl slower),
//       coasts when the key is let go, and jumps on Space in its
//       direction by its speed; the view lets it roam the middle 70% of
//       the height and scrolls when it pushes past (a jump to a mark or
//       a stop lands it in the middle); j and k scroll the page itself
//       at a speed (Shift faster, Ctrl slower), coasting too, the cursor
//       carried to the middle of the view, line and column; the crosshair
//       is its. n is back
//       to normal mode. marks live here:
//       Shift and a digit 1 to 9 marks the coil under the cursor (the
//       same again there clears it), a bar in its color down the right margin
//       with the digit; the digit alone goes to the mark; Tab and
//       Shift+Tab step the layers and the marks together. a mark names
//       its coil by loop, layer and place, kept per file.
//
// mycelium already threads the underscores: a request at L3 reads its
// genes from /_/_/_/_/.node and /_/_/_/_/vvill/.node (the substrate of the
// substrate), one at L4 from /_/_/_/_/_/.node and /_/_/_/_/_/vvill/.node,
// and the interface file is still /vvill/GENESIS.txt. so each expression
// is two gene lines there, scoped to GENESIS.txt alone (these layers are
// for precisely scoped genes, and one shaped to this file would err on
// another), and this module: one engine, one page, two dresses.
//
// the page is the primary's (VvilL.js's frame and KERNEL render the same
// blocks, sentences numbered in the gutter), with a buffer and a cursor of
// its own: every blank line drawn so the cursor can rest on it, a caret, a
// hidden textbox holding the keyboard, a status line. the kernel is
// stringified into the page, so a block re-renders as it is typed, by the
// one renderer. links are left as written, so the columns match the
// file's.
//
// what vim does here: motions (h j k l w b e W B E ge 0 ^ $ | gg G { }
// ( ) f F t T ; , % n N * #, counts), operators d c y and gq (the reflow,
// at textwidth 55, the Lore's wrap; sigil lines and numbers kept whole)
// over motions and the text objects iw aw iW aW is as (sentences as the
// gutter counts them) ip ap (a block) i" a" i' a' i( a( ib i[ a[ i{ a{ iB
// i< a<; x X s S C D Y J p P r ~ u ^R and . ; v V with d c y J ~ u U p r gq
// : and o; i a I A o O, insert's ^W ^U, text breaking at the width as it
// is typed (never a line already past it); z z/t/b, ^D ^U ^F ^B ^E ^Y,
// PageDown and PageUp eight lines (times a count), every scroll a glide; a ruler
// after the last column of the width; - and = size the text, finer than
// the browser's zoom (five percent a step, times a count, kept per page
// in localStorage and set before the first paint; the browser's zoom is
// still its own); / ? searching as the pattern is typed, every match lit until :noh, n N (smartcase), :s/pat/rep/g over
// ranges (% N,M . $ '<,'>),
// :N, :w (and ⌘S, and ,w), :w! and :wq! (over a file changed on disk), :q
// :q! :wq :x ZZ ZQ (q leaves for the interface
// path),
// :e :e!, :set tw=N, :help. the unnamed register also goes to the
// clipboard; a paste (⌘V) in normal mode puts. a click places the
// cursor; a drag still selects.
//
// :w posts the whole file to the layer's own /vvill/.save (the 📮 gene:
// /_/_/_/vvill/.save at L3, one underscore more at L4), which
// writes it only if the file still holds what the page loaded (else 409,
// and :e! re-reads). the editors on the same file are safe against each
// other this way. LAN only, like the primary's.

const log = require('./log.js').init(__filename, '⌨️', '32', 1);
const V = require('./atmosphere').register('VvilL.js');
const M = require('./atmosphere').register('genesis.model.js');
const B = require('./atmosphere').register('genesis.bar.js');
const F = require('./atmosphere').register('genesis.flash.js');
const S = require('./atmosphere').register('genesis.scheme.js');
const TW = 55; // the Lore's hard wrap
const FILE = '/vvill/GENESIS.txt', BSIDE = '/vvill/rejects.GENESIS.txt'; // the file this editor is for, and its B side
const FILES = [FILE, BSIDE, '/vvill/IDENTITY.txt'], other = (p) => p === FILE ? BSIDE : FILE;

// the path's segments: substrate underscores as they are, the directories
// linked at the interface, the file last
const crumb = (cpath, ipath) => {
  const segs = cpath.split('/').filter(Boolean), n = segs.length;
  let acc = '';
  const parts = segs.map((s, i) => {
    if (s === '_') return '_';
    acc += '/' + s;
    return i === n - 1 ? V.kernel().esc(s) : `<a href="${acc}">${V.kernel().esc(s)}</a>`;
  });
  return `<p class="vvill-crumb">/${parts.join('/')}</p>`;
};

// 📄 GENESIS.txt as vim, in a dress: the frame's styles, a stylesheet,
// whether the loop headers stand as the primary's view has them, whether
// the reader's organs come along (the bar, the flash readers and the
// schemes, on the model, read live), whether the file has a B side, and
// whether the caret has its mark (the crosshair), and whether the right
// margin takes marks (the surface's).
// off the LAN, the blocks, read only.
const page = (xface, subgenes, petri, dress) => {
  const { cpath, ipath } = petri.pathology;
  const raw = xface.file.toString('utf8');
  let styles = {};
  try { styles = JSON.parse(subgenes['🎨'] || '{}'); }
  catch (e) { log.line(`🎨 unparseable subgene: ${subgenes['🎨']}`); }
  const K = V.kernel({ links: false });
  const f = K.blocksOf(raw);
  const local = petri.pathology.spore.isLocal();
  const esc = K.esc;
  const html = dress.loops ? loops(K.blocksHtml(f)) : K.blocksHtml(f);
  const body = `<div id="vwrap"><div class="vvill-conscious vim" id="conscious" data-path="${esc(ipath)}"${dress.bside ? ' data-bside="' + esc(other(ipath)) + '" data-side="' + (ipath === FILE ? 'a' : 'b') + '"' : ''} data-save="${esc(cpath.replace(/\/[^/]*$/, '') + '/.save')}" data-tw="${TW}">${html}</div>`
    + `<div id="vline"></div><div id="ruler"></div><div id="vhl"></div><div id="caret" class="normal"></div><div id="vsel"></div>${dress.cross ? '<div id="xh"></div><div id="xv"></div>' : ''}${dress.marks ? '<div id="vmarks"></div>' : ''}<textarea id="vin" spellcheck="false" autocomplete="off" autocapitalize="off" autocorrect="off"></textarea></div>`
    + `<div class="vim-stat"><span id="vmode"></span><span id="vpos"></span></div>`
    + (dress.bside ? `<div id="vside" class="vim-side" hidden><div class="where"></div><textarea readonly spellcheck="false"></textarea></div>` : '');
  const script = local ? `<script type="application/json" id="text">${JSON.stringify(raw).replace(/</g, '\\u003c')}</script>`
    + `<script>const K = (${V.KERNEL})({ links: false });\n${dress.loops ? LOOPS_JS : ''}${VIM_JS}</script>`
    + (dress.bar ? `<script>const model = (${M.MODEL});\n${GLUE_JS}</script><script>${S.SCHEME_JS}</script><script>${B.BAR_JS}</script><script>${F.FLASH_JS}</script>` : '') : '';
  return V.frame(crumb(cpath, ipath) + body + script, { title: 'vim ' + ipath.split('/').pop(), styles: { ...dress.styles, ...styles }, noZoom: local, head: `<style>${dress.css}${dress.bar ? B.BAR_CSS + F.FLASH_CSS + S.SCHEME_CSS : ''}</style>${dress.bar ? S.SCHEME_HEAD : ''}${local ? ZOOM_HEAD : ''}` });
};

// 📄 L3: GENESIS.txt as vim, in Pete's editor's dress
// the kept text size, set before the first paint (the engine reads the same key)
const ZOOM_HEAD = '<script>try { const z = localStorage.getItem("vim.zoom:" + location.pathname); if (z) document.documentElement.style.setProperty("--vz", z); } catch (e) {}</script>';
function conscious(xface, subgenes, petri) { return page(xface, subgenes, petri, { styles: DRESS, css: VIM_CSS }); }

// 📄 L4: the surface expression as vim, the reader's organs along
function surface(xface, subgenes, petri) { return page(xface, subgenes, petri, { styles: {}, css: SURFACE_CSS, loops: true, bar: true, bside: true, cross: true, marks: true }); }

// 📮 save: the whole file, written only if it still holds what the page
// loaded (else 409 with the text on disk, and the page says :e!).
async function save(body, petri) {
  const json = (status, o) => ({ status, headers: { 'Content-Type': 'application/json; charset=utf-8' }, body: JSON.stringify(o) });
  if (!petri.pathology.spore.isLocal()) return json(403, { ok: false, reason: 'not local' });
  let q; try { q = JSON.parse(body); } catch (e) { return json(400, { ok: false, reason: 'not json' }); }
  const { path, was, now, append, force } = q;
  if (!FILES.includes(path)) return json(400, { ok: false, reason: 'not ' + FILES.join(' or ') });
  const there = await petri.zone.if(path);
  if (typeof append === 'string') { // a block onto the end of a side (the side made if it is not there)
    const raw = there ? await petri.zone.rd8(path) : '', block = append.replace(/^\n+|\n+$/g, '') + '\n';
    if (!block.trim()) return json(400, { ok: false, reason: 'nothing to append' });
    await petri.zone.wr(path, raw + (raw === '' || raw.endsWith('\n\n') ? '' : raw.endsWith('\n') ? '\n' : '\n\n') + block);
    const lines = block.split('\n').length - 1; log.line(`⌨️ ${path} +${lines} lines appended`); return json(200, { ok: true, lines }); }
  if (!there) return json(404, { ok: false, reason: 'no such file' });
  const raw = await petri.zone.rd8(path);
  if (!force && (typeof was !== 'string' || raw !== was)) return json(409, { ok: false, reason: 'the file changed on disk since the page loaded', text: raw });
  if (typeof now !== 'string') return json(400, { ok: false, reason: 'no text' });
  if (now !== raw) await petri.zone.wr(path, now);
  log.line(`⌨️ ${path} ${now === raw ? 'unchanged' : 'written, ' + now.split('\n').length + ' lines'}${force && raw !== was ? ', forced over a changed file' : ''}`);
  return json(200, { ok: true });
}

// the L3's dress, Pete's editor's: the Ctrl Custom theme's page and
// ink (the other sentence blue; ctrl's syntax in its own colors, the >
// lines its green), the cursor, selection and match colors of his
// settings, and the Ac437 Nix8810 M16 font, served from /_fonts, at his
// 13px, 0.82 leading and 0.5px tracking, the pane 56 columns wide and
// centered: the palette of the ctrl scheme (genesis.scheme.js), which
// the L1 and the L4 wear by choice and this layer always. one scheme in
// either device mode: the frame's dark rules are outranked by
// :root[data-theme] and the ids. the overlays (the current line, the
// ruler, the selection, the matches) paint behind the text as an
// editor's do; the caret blends in difference, a red block with its
// glyph inverted.
const { FONT, DRESS, INK } = S, C = S.CTRL, NV = S.NAVY;
const VIM_CSS = /* css */ `
  ${S.FACES}
  :root, :root[data-theme] { color-scheme: dark; }
  :root a, :root[data-theme] a { color: ${C.link}; }
  :root .vvill-bar, :root[data-theme] .vvill-bar { border-color: ${C.rule}; }
  .vvill-bar a { font-weight: normal; }
  .vvill-bar { font-size: 13px; letter-spacing: 0.5px; }
  main { font-size: calc(13px * var(--vz, 1)); letter-spacing: calc(0.5px * var(--vz, 1)); max-width: calc(56ch + 28px); }
  #conscious { font-family: ${FONT}; font-size: inherit; line-height: 0.82; letter-spacing: inherit; }
  #conscious, #conscious * { font-weight: normal; }
  #conscious .blk { margin: 0; }
  #conscious .l { min-height: 0.82em; }
  #conscious .g { font-size: 1em; line-height: inherit; }
  #conscious .hdr1, #conscious .hdr2, #conscious .hdr3, #conscious .cp { font-size: 1em; }
  #conscious .bslash { color: #000; background: rgba(255, 255, 255, 0.28); }
  ${Object.entries(INK).map(([c, v]) => `#conscious .${c} { color: ${v}; }`).join('\n  ')}
  #vwrap { position: relative; isolation: isolate; outline: none; }
  #vline, #ruler, #vsel div, #vhl div { position: absolute; pointer-events: none; z-index: -1; }
  #vline { left: -16px; right: -16px; background: ${C.band}; }
  #ruler { top: 0; bottom: 0; width: 0; border-left: 1px solid #ff0000; }
  #vsel div { background: ${C.sel}; }
  #vhl div { background: ${C.match}; }
  #caret { position: absolute; pointer-events: none; background: ${C.caret}; mix-blend-mode: difference; }
  #caret.insert { mix-blend-mode: normal; }
  #caret.exo { mix-blend-mode: normal; clip-path: polygon(0 10%, 100% 50%, 0 90%); }
  #vin { position: absolute; width: 1px; opacity: 0; border: 0; padding: 0; margin: 0; resize: none; outline: 0; font: inherit; overflow: hidden; }
  .vim-stat { position: fixed; left: 0; right: 0; bottom: 0; display: flex; justify-content: space-between; gap: 1em; padding: 4px 16px;
    border-top: 1px solid ${C.rule}; background: ${C.bg}; color: ${C.stat}; font-family: ${FONT}; font-size: 13px; line-height: 20px; letter-spacing: 0.5px; white-space: pre; overflow: hidden; }
  .vim-stat #vpos { color: ${C.pos}; flex: none; }
`;

// the loop headers as the primary's view (genesis.views.js) has them: in
// the body's style, classed loop and carrying their number, the one way
// that view differs from the kernel's page. the same function on both
// sides: here over the page's first rendering, there over the kernel's
// block renderer, which the editor re-renders a block by.
function loops(html) { return html.replace(/<span class="l hdr hdr1"># Loop (\d+):/g, '<span class="l loop" data-loop="$1"># Loop $1:'); }
const LOOPS_JS = `${loops.toString()}\n{ const bh = K.blockHtml; K.blockHtml = (b, i) => loops(bh(b, i)); }\n`;

// the L4's ground for the reader's organs: window.genesis with the model
// read live from the editor's buffer (rebuilt when it changed), the probe
// the bar tracks by (the caret, when it is in view, else the page's
// center as the reader has it), the bar's taps
// taken for the scheme (the next one, said on the status line), the bar's moves (nextLoop,
// nextLayer) carried out as the editor's own motions: the next loop or
// layer after the cursor's line, the cursor set on its first line, the
// line set in the middle of the view; and the step the editor's Tab and
// Shift+Tab take, n layers on or back from the cursor's in the order of
// the file, loops crossed and the ends joined (from outside any layer,
// the first after or the last before the line)
const GLUE_JS = /* js */ `(() => {
  const vim = window.vim, bar = document.querySelector('.vvill-bar'), caret = document.getElementById('caret');
  let was = null, doc = null;
  const g = window.genesis = {
    get doc() { const t = vim.text; if (t !== was) { was = t; doc = model(t); } return doc; },
    probe: () => { const c = caret.getBoundingClientRect(), under = bar.getBoundingClientRect().bottom;
      return c.top >= under && c.bottom <= innerHeight - 36 ? (c.top + c.bottom) / 2 : innerHeight / 2; },
    go: (bs) => { const l = vim.line, b = bs.find(b => b.line > l) || bs[0];
      if (vim.mode === 'exo') vim.send('n'); else if (vim.mode !== 'normal') vim.send('<Esc>'); vim.send(':' + (b.line + 1) + '<CR>zz'); },
    tap: () => g.scheme.next(), say: (m) => vim.say(m),
    step: (n) => { const doc = g.doc, ys = doc.loops.flatMap(l => l.layers), L = ys.length; if (!L) return null;
      const l = vim.line, p = doc.atLine(l);
      let i = p && p.layer !== undefined ? ys.findIndex(y => y.loop === p.loop && y.n === p.layer) : -1;
      if (i < 0) { const k = ys.filter(y => y.line < l).length; i = n > 0 ? k - 1 : k; }
      return ys[(((i + n) % L) + L) % L].line; },
  };
})();`;

// the L4's dress, the surface's: the frame's white page and black ink,
// the sentences black and red, the gutter numbers bold and full, the
// frame's monospace at its size on main too, so the pane's width is in
// its columns (the crumb kept in the body's serif), dark as the device
// or the pin says, the overlays following; the L3's pane, 56 columns
// and centered, and its ruler, red. the current line a grey band; the
// selection a pale red both the black and the red sentences read
// through; the matches underlined red; the caret a red block with its
// glyph inverted (cyan, in difference: cyan over the white page), an
// insert bar red; the crosshair two red hairlines, half seen, fixed in
// the view and moved with the caret, under the text. under the ctrl
// and navy schemes (genesis.scheme.js) the overlays take the scheme's
// own: ctrl the L3's, navy a deeper blue band, a wine selection, a
// white caret inverting what it covers, the matches underlined white.
const MONO = 'ui-monospace, Menlo, Consolas, monospace';
const SIZE = 'min(1rem, calc((100vw - 32px) / 34))';
const SURFACE_DARK = [
  ['#vline', 'background: #1a1a1a;'], ['#vsel div', 'background: #700000;'], ['#caret', 'background: #ff0000;'],
  ['.vim-stat', 'background: #000; color: #fff; border-color: #fff;'], ['.vim-stat #vpos', 'color: #aaa;'], ['.vim-side', 'background: #000; color: #fff;']];
const surfaceDark = (pre) => SURFACE_DARK.map(([s, d]) => `${pre} ${s} { ${d} }`).join('\n  ');
const schemed = (name, rules) => rules.map(([s, d]) => s.split(', ').map(x => `:root[data-scheme="${name}"] ${x}`).join(', ') + ` { ${d} }`).join('\n  ');
const SURFACE_CSS = /* css */ `
  main { font-family: ${MONO}; font-size: calc(${SIZE} * var(--vz, 1)); max-width: 56ch; }
  #conscious { font-size: inherit; }
  .vvill-crumb { font-family: serif; font-size: 1rem; }
  #conscious .blk { margin: 0; }
  #conscious .g { opacity: 1; font-weight: bold; }
  #vwrap { position: relative; isolation: isolate; outline: none; }
  #vline, #ruler, #vsel div, #vhl div { position: absolute; pointer-events: none; z-index: -1; }
  #vline { left: -16px; right: -16px; background: #f0f0f0; }
  #ruler { top: 0; bottom: 0; width: 0; border-left: 1px solid #ff0000; }
  #vsel div { background: #ffc4c4; }
  #vhl div { border-bottom: 2px solid #ff0000; box-sizing: border-box; }
  #caret { position: absolute; pointer-events: none; background: #00ffff; mix-blend-mode: difference; }
  #caret.insert { background: #ff0000; mix-blend-mode: normal; }
  #caret.exo { background: #ff0000; mix-blend-mode: normal; clip-path: polygon(0 10%, 100% 50%, 0 90%); }
  #xh, #xv { position: fixed; pointer-events: none; z-index: -1; background: rgba(255, 0, 0, 0.5); }
  #xh { left: 0; right: 0; height: 1px; } #xv { top: 0; bottom: 0; width: 1px; }
  #vmarks div { position: absolute; width: 0; border-left: 3px solid currentColor; pointer-events: none; }
  #vmarks span { position: absolute; left: 6px; top: 0; font-size: 0.7em; line-height: 1; }
  #vin { position: absolute; width: 1px; opacity: 0; border: 0; padding: 0; margin: 0; resize: none; outline: 0; font: inherit; overflow: hidden; }
  .vim-stat { position: fixed; left: 0; right: 0; bottom: 0; display: flex; justify-content: space-between; gap: 1em; padding: 4px 16px;
    border-top: 1px solid #000; background: #fff; color: #000; font-family: ${MONO}; font-size: 0.85em; line-height: 20px; white-space: pre; overflow: hidden; }
  .vim-stat #vpos { color: #666; flex: none; }
  .vim-side { position: fixed; inset: 0; z-index: 10; background: #fff; color: #000; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px; padding: 16px; box-sizing: border-box; }
  .vim-side[hidden] { display: none; } /* the attribute, over the flex */
  .vim-side .where { font-size: 0.7em; opacity: 0.6; }
  .vim-side textarea { width: min(calc(56ch + 34px), 100%); height: min(70vh, 100%); box-sizing: border-box; margin: 0; padding: 8px; border: 1px solid currentColor; border-radius: 0;
    background: transparent; color: inherit; font: inherit; font-size: 0.8em; letter-spacing: inherit; resize: none; outline: 0; }
  @media (prefers-color-scheme: dark) { ${surfaceDark(':root:not([data-theme="light"])')} }
  ${surfaceDark(':root[data-theme="dark"]')}
  ${schemed('ctrl', [['#vline', `background: ${C.band};`], ['#vsel div', `background: ${C.sel};`], ['#vhl div', `border-bottom: 0; background: ${C.match};`],
    ['#caret, #caret.insert, #caret.exo', `background: ${C.caret};`], ['#xh, #xv', `background: ${C.caret}; opacity: 0.5;`],
    ['.vim-stat', `font-family: ${C.font}; font-size: ${C.size}; letter-spacing: ${C.track}; background: ${C.bg}; color: ${C.stat}; border-color: ${C.rule};`], ['.vim-stat #vpos', `color: ${C.pos};`],
    ['.vim-side', `background: ${C.bg}; color: ${C.ink};`], ['.vim-side textarea', `width: min(calc(56ch + 56 * ${C.em} + 34px), 100%); letter-spacing: ${C.em};`]])}
  ${schemed('navy', [['#vline', `background: ${NV.band};`], ['#vsel div', `background: ${NV.sel};`], ['#vhl div', `border-bottom-color: ${NV.match};`], ['#ruler', `border-left-color: ${NV.rule};`],
    ['#caret, #caret.insert, #caret.exo', `background: ${NV.caret};`], ['#xh, #xv', `background: ${NV.caret}; opacity: 0.3;`],
    ['.vim-stat', `font-family: ${NV.font}; font-size: ${NV.size}; letter-spacing: ${NV.track}; background: ${NV.bg}; color: ${NV.ink}; border-color: ${NV.rule};`], ['.vim-stat #vpos', `color: ${NV.pos};`],
    ['.vim-side', `background: ${NV.bg}; color: ${NV.ink};`], ['.vim-side textarea', `width: min(calc(56ch + 56 * ${NV.em} + 34px), 100%); letter-spacing: ${NV.em};`]])}
`;

// ⌨️ the editor. one string, the buffer; one offset, the cursor; a key
// buffer parsed on every key by vim's grammar: [count] [operator [count]]
// (motion | object | command). raw, so its regexes read as written.
const VIM_JS = String.raw`(() => {
  // the editor's page: the same blocks as the primary, every blank line
  // drawn so the cursor can rest on it, a caret of its own, a hidden
  // textbox that holds the keyboard, and a status line. the buffer is one
  // string; the cursor an offset into it; lines are found by their starts.
  const wrap = document.getElementById('vwrap'), root = document.getElementById('conscious'),
    path = root.dataset.path, bside = root.dataset.bside || null, side = root.dataset.side || null, caret = document.getElementById('caret'), selbox = document.getElementById('vsel'), ruler = document.getElementById('ruler'), vline = document.getElementById('vline'), hlbox = document.getElementById('vhl'),
    ta = document.getElementById('vin'), left = document.getElementById('vmode'), right = document.getElementById('vpos'), bar = document.querySelector('.vvill-bar');
  const raw = JSON.parse(document.getElementById('text').textContent);
  const eol = raw.endsWith('\n');
  let text = eol ? raw.slice(0, -1) : raw, savedRaw = raw;
  let tw = parseInt(root.dataset.tw, 10) || 55;
  let starts = [];
  const N = () => text.length;
  const index = () => { starts = [0]; for (let i = 0; i < text.length; i++) if (text[i] === '\n') starts.push(i + 1); };
  const lineOf = (o) => { let lo = 0, hi = starts.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (starts[m] <= o) lo = m; else hi = m - 1; } return lo; };
  const lineEnd = (l) => l + 1 < starts.length ? starts[l + 1] - 1 : text.length;
  const line = (l) => text.slice(starts[l], lineEnd(l));
  const lastLine = () => starts.length - 1;
  const at = (l, c) => starts[l] + Math.max(0, Math.min(c, lineEnd(l) - starts[l]));
  const col = (o) => o - starts[lineOf(o)];
  const firstNb = (l) => { const s = line(l), m = s.match(/\S/); return starts[l] + (m ? m.index : Math.max(0, s.length - 1)); };
  // the cursor, and the column it wants back after j and k
  let cur = 0, want = 0;
  let mode = 'normal', keys = [], anchor = 0, cmd = '', msg = '', commaTimer = 0;
  let reg = { text: '', line: false };
  let undos = [], redos = [], last = null, rec = [], replaying = false;
  let lastSearch = null, lastFind = null;
  let hl = null, hlCache = { text: null, re: null, list: [] }, cmdFrom = 0;
  let prev = null, lineEl = [];
  index();

  // the buffer edited through one door; the page follows
  const edit = (a, b, s) => { text = text.slice(0, a) + s + text.slice(b); index(); };
  const snap = () => { undos.push({ text, cur }); if (undos.length > 500) undos.shift(); redos = []; };
  const modified = () => (text + (eol ? '\n' : '')) !== savedRaw;
  const clampNormal = (o) => { const l = lineOf(Math.max(0, Math.min(o, N()))); return Math.max(starts[l], Math.min(o, Math.max(starts[l], lineEnd(l) - 1))); };
  const clampInsert = (o) => Math.max(0, Math.min(o, N()));

  // the page: lead and separators as blank lines, each block by the kernel
  const nl = (s) => { let n = 0; for (let i = 0; i < s.length; i++) if (s[i] === '\n') n++; return n; };
  const same = (f, g) => f && g && f.lead === g.lead && f.blocks.length === g.blocks.length && f.blocks.every((b, i) => b.sep === g.blocks[i].sep);
  // the page's other modules (the L4's bar and flash readers) are told of a re-render
  const told = () => root.dispatchEvent(new Event('genesis:render'));
  function render() {
    const f = K.blocksOf(text);
    if (same(prev, f)) {
      const diff = f.blocks.map((b, i) => b.text !== prev.blocks[i].text ? i : -1).filter(i => i >= 0);
      if (diff.length === 0) { prev = f; return; }
      if (diff.length === 1) { const i = diff[0]; const el = root.querySelector('.blk[data-i="' + i + '"]');
        if (el) { el.outerHTML = K.blockHtml(f.blocks[i], i); prev = f; reindex(f); told(); return; } }
    }
    const parts = []; let l = 0;
    const blank = () => { parts.push('<span class="l blank">' + K.esc(line(l)) + '</span>'); l++; };
    for (let k = nl(f.lead); k > 0; k--) blank();
    f.blocks.forEach((b, i) => { parts.push(K.blockHtml(b, i)); l += nl(b.text) + 1; for (let k = b.sep ? nl(b.sep) - 1 : 0; k > 0; k--) blank(); });
    while (l < starts.length) blank();
    root.innerHTML = parts.join('');
    prev = f; reindex(f); told();
  }
  function reindex() { lineEl = Array.from(root.querySelectorAll('.l')); }

  // where a character sits on the page: a range over it, measured
  const nodeAt = (l, c) => {
    const el = lineEl[l]; if (!el) return null;
    const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, { acceptNode: (n) => n.parentElement.closest('.g') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
    let n, k = 0, lastN = null;
    while ((n = w.nextNode())) { if (c < k + n.data.length) return { node: n, off: c - k, el }; k += n.data.length; lastN = n; }
    return lastN ? { node: lastN, off: lastN.data.length, el, end: true } : { node: el, off: 0, el, end: true, empty: true };
  };
  const rectOf = (o) => {
    const l = lineOf(o), p = nodeAt(l, o - starts[l]); if (!p) return null;
    const r = document.createRange();
    if (p.empty) { const b = p.el.getBoundingClientRect(); return { left: b.left, top: b.top, width: 0, height: b.height, end: true }; }
    r.setStart(p.node, p.off); r.setEnd(p.node, p.end ? p.off : p.off + 1);
    const rs = r.getClientRects(); const b = rs.length ? rs[rs.length - 1] : r.getBoundingClientRect();
    if (p.end) return { left: b.right, top: b.top, width: 0, height: b.height, end: true };
    return { left: b.left, top: b.top, width: b.width, height: b.height };
  };
  let cw = 8, lh = 20;
  const measure = () => { const s = document.createElement('span'); s.textContent = '0000000000'; s.style.cssText = 'position:absolute;visibility:hidden;white-space:pre';
    root.appendChild(s); cw = s.getBoundingClientRect().width / 10; s.remove(); lh = (lineEl[0] && lineEl[0].getBoundingClientRect().height) || parseFloat(getComputedStyle(root).fontSize) * 1.45 || 20; rule(); };
  // the ruler: a hairline after the last column of the width
  const rule = () => { const l0 = lineEl[0] || root; ruler.style.left = (l0.getBoundingClientRect().left - wrap.getBoundingClientRect().left + tw * cw) + 'px'; };
  // - and = size the text, finer than the browser's zoom: five percent a
  // step, times a count, between half and four times; kept per page in
  // localStorage, which a line in the head reads before the first paint;
  // the dresses scale by --vz
  const ZKEY = 'vim.zoom:' + location.pathname; let zoom = 1;
  try { zoom = Math.min(4, Math.max(0.5, +localStorage.getItem(ZKEY) || 1)); } catch (e) {}
  // the caret keeps its place on the screen across a step: the view is
  // moved by what the text above it grew or shrank
  const zoomBy = (d) => { const r = rectOf(cur), keep = r ? r.top : null;
    zoom = Math.min(4, Math.max(0.5, Math.round((zoom + d) * 20) / 20)); document.documentElement.style.setProperty('--vz', zoom);
    try { localStorage.setItem(ZKEY, zoom); } catch (e) {} say(Math.round(zoom * 100) + '%'); measure();
    const q = keep === null ? null : rectOf(cur); if (q) { settle(); window.scrollTo(0, scrollY + q.top - keep); } place(); };

  // ---- the view: every scroll is one eased glide toward an aim, so a key
  // pressed mid-glide reckons from where the view is heading, not where it is;
  // three lines of margin keep the caret off the edges, a wheel or a finger
  // takes the view back
  let aim = null, frame = 0, tick = 0;
  const pad = () => 3 * lh, viewH = () => innerHeight - 36, viewTop = () => aim === null ? scrollY : aim;
  const inset = () => Math.max(0, bar ? bar.getBoundingClientRect().bottom : 0); // the bar's depth while it is in view (the L4's sticks)
  const ztop = () => { const r = rectOf(cur); if (r) { const y = r.top + scrollY; glide(y < inset() + 2 * pad() ? 0 : y - inset() - pad()); } }; // the line set under the bar, zt's
  const zmid = () => { const r = rectOf(cur); if (r) { const h = r.height || lh; glide(r.top + scrollY + h / 2 - (inset() + viewH()) / 2); } }; // the line set in the middle of the view, zz's and Tab's
  const lineY = (l) => { const b = lineEl[l].getBoundingClientRect(); return { top: b.top + scrollY, bot: b.bottom + scrollY }; };
  const glide = (y) => { y = Math.max(0, Math.min(document.documentElement.scrollHeight - innerHeight, Math.round(y)));
    if (y === viewTop()) return; aim = y;
    if (Math.abs(aim - scrollY) > 2 * innerHeight) window.scrollTo(0, aim - Math.sign(aim - scrollY) * 2 * innerHeight);
    if (!frame) { tick = performance.now(); frame = requestAnimationFrame(step); } };
  const step = (now) => { const was = scrollY, d = aim - was, k = 1 - Math.exp(-(now - tick) / 70); tick = now;
    if (Math.abs(d * k) < 1) { window.scrollTo(0, aim); aim = null; frame = 0; return; }
    window.scrollTo(0, was + d * k); if (scrollY === was) { aim = null; frame = 0; return; } frame = requestAnimationFrame(step); };
  const settle = () => { if (frame) cancelAnimationFrame(frame); frame = 0; aim = null; };
  addEventListener('wheel', settle, { passive: true }); addEventListener('touchstart', settle, { passive: true });
  addEventListener('scroll', () => { if (hl) hilite(); if (mode === 'exo') cross(); }, { passive: true });

  // the crosshair (the L4's): a hairline across the view through the
  // caret's middle and one down through it, moved with the caret, and
  // with the page as it scrolls
  const xh = document.getElementById('xh'), xv = document.getElementById('xv');
  const cross = () => { if (!xh) return; const c = caret.getBoundingClientRect(); xh.style.top = Math.round(c.top + c.height / 2) + 'px'; xv.style.left = Math.round(c.left + c.width / 2) + 'px'; };
  // the caret, drawn: a block in normal mode, a bar in insert
  function place() {
    if (mode === 'exo') { placeExo(); return; }
    const r = rectOf(cur); if (!r) return;
    const w = wrap.getBoundingClientRect();
    const x = r.left - w.left, h = r.height || lh, y = r.top - w.top + (h - lh) / 2; // the line box, not the glyph's
    caret.className = mode; caret.style.transform = '';
    caret.style.left = x + 'px'; caret.style.top = y + 'px'; caret.style.height = lh + 'px';
    caret.style.width = (mode === 'insert' ? 2 : (r.width || cw)) + 'px';
    vline.style.top = y + 'px'; vline.style.height = lh + 'px';
    ta.style.left = x + 'px'; ta.style.top = y + 'px'; ta.style.height = lh + 'px';
    if (xh) xh.hidden = xv.hidden = true;
    const top = r.top + scrollY, bot = top + h, vt = viewTop();
    if (top < vt + inset() + pad()) glide(top < inset() + 2 * pad() ? 0 : top - inset() - pad()); else if (bot > vt + viewH() - pad()) glide(bot - viewH() + pad());
    selection(); hilite(); drawMarks(); status();
    if (window.genesis && window.genesis.inView) window.genesis.inView(); // the bar follows the caret
  }
  // exonormal mode's placing: the caret on the cell, an arrow turned its
  // way, the view scrolled when the cell leaves the middle 70% of the
  // height (just far enough, or on a jump to the middle), the crosshair on
  function placeExo() {
    const l = Math.max(0, Math.min(lastLine(), Math.round(exo.y))), c = Math.max(0, Math.round(exo.x)), le = lineEl[l]; if (!le) return;
    const w = wrap.getBoundingClientRect(), b = le.getBoundingClientRect();
    const x = x0() + c * cw, y = b.top - w.top + (b.height - lh) / 2;
    cur = at(l, c);
    caret.className = 'exo'; caret.style.transform = 'rotate(' + Math.round(exo.dir * 180 / Math.PI) + 'deg)';
    caret.style.left = x + 'px'; caret.style.top = y + 'px'; caret.style.height = lh + 'px'; caret.style.width = cw + 'px';
    vline.style.top = y + 'px'; vline.style.height = lh + 'px';
    ta.style.left = x + 'px'; ta.style.top = y + 'px'; ta.style.height = lh + 'px';
    const top = inset(), bot = viewH(), lo = top + 0.15 * (bot - top), hi = top + 0.85 * (bot - top), cy = b.top + b.height / 2;
    const to = cy < lo || cy > hi ? (exo.center ? (top + bot) / 2 : cy < lo ? lo : hi) : null; exo.center = false;
    if (to !== null) { settle(); window.scrollTo(0, Math.max(0, scrollY + cy - to)); }
    if (xh) { xh.hidden = xv.hidden = false; cross(); }
    selection(); hilite(); drawMarks(); status();
    if (window.genesis && window.genesis.inView) window.genesis.inView();
  }
  const selRange = () => {
    if (mode === 'visual') { const a = Math.min(anchor, cur), b = Math.max(anchor, cur); return { a, b: Math.min(N(), b + 1), lw: false }; }
    if (mode === 'vline') { const la = Math.min(lineOf(anchor), lineOf(cur)), lb = Math.max(lineOf(anchor), lineOf(cur)); return { a: starts[la], b: lineEnd(lb), lw: true, la, lb }; }
    return null;
  };
  function selection() {
    selbox.innerHTML = '';
    const s = selRange(); if (!s) return;
    const w = wrap.getBoundingClientRect(); const rects = [];
    const la = lineOf(s.a), lb = lineOf(Math.max(s.a, s.b - (s.lw ? 0 : 1)));
    for (let l = la; l <= lb; l++) {
      const from = l === la ? s.a - starts[l] : 0, to = l === lb ? s.b - starts[l] : lineEnd(l) - starts[l];
      const p = nodeAt(l, from), q = nodeAt(l, Math.max(from, to));
      if (!p) continue;
      if (p.empty || to <= from) { const b = lineEl[l].getBoundingClientRect(); rects.push({ left: b.left, top: b.top, width: cw, height: b.height }); continue; }
      const r = document.createRange(); r.setStart(p.node, p.off); r.setEnd(q.node, q.off);
      for (const b of r.getClientRects()) if (b.width > 0) rects.push(b);
    }
    for (const b of rects) { const d = document.createElement('div');
      d.style.cssText = 'left:' + (b.left - w.left) + 'px;top:' + (b.top - w.top + (b.height - lh) / 2) + 'px;width:' + b.width + 'px;height:' + lh + 'px'; selbox.appendChild(d); }
  }
  // every match of the lit pattern, drawn for the lines near the view;
  // the matches are found once per text, the boxes with each move
  function hilite() {
    hlbox.innerHTML = '';
    if (!hl) return;
    if (hlCache.text !== text || hlCache.re !== hl.re) { const list = [], re = hl.re; re.lastIndex = 0; let m;
      while ((m = re.exec(text)) && list.length < 20000) { if (m[0] === '') { re.lastIndex++; continue; } list.push([m.index, m.index + m[0].length]); }
      hlCache = { text, re, list }; }
    const w = wrap.getBoundingClientRect(), boxes = new Map();
    const near = (l) => { let b = boxes.get(l); if (!b) { b = lineEl[l].getBoundingClientRect(); boxes.set(l, b); } return b.bottom > -innerHeight && b.top < 2 * innerHeight; };
    for (const [a, b] of hlCache.list) spanBoxes(a, b, hlbox, w, near);
  }
  // the boxes over a span [a, b) of the text, a line at a time, into an
  // overlay (only the lines near the view, when asked)
  const spanBoxes = (a, b, into, w, near) => {
    const la = lineOf(a), lb = lineOf(Math.max(a, b - 1));
    for (let l = la; l <= lb; l++) { if (near && !near(l)) continue;
      const from = l === la ? a - starts[l] : 0, to = l === lb ? b - starts[l] : lineEnd(l) - starts[l]; if (to <= from) continue;
      const p = nodeAt(l, from), q = nodeAt(l, to); if (!p || p.empty || !q) continue;
      const r = document.createRange(); r.setStart(p.node, p.off); r.setEnd(q.node, q.off);
      for (const c of r.getClientRects()) if (c.width > 0) { const d = document.createElement('div');
        d.style.cssText = 'left:' + (c.left - w.left) + 'px;top:' + (c.top - w.top + (c.height - lh) / 2) + 'px;width:' + c.width + 'px;height:' + lh + 'px'; into.appendChild(d); } }
  };
  function status() {
    const p = path.split('/').pop();
    if (mode === 'cmd') left.textContent = cmd;
    else if (msg) left.textContent = msg;
    else left.textContent = mode === 'insert' ? '-- INSERT --' : mode === 'visual' ? '-- VISUAL --' : mode === 'vline' ? '-- VISUAL LINE --' : mode === 'exo' ? '-- EXONORMAL --' : '';
    const l = mode === 'exo' ? Math.round(exo.y) : lineOf(cur), c = mode === 'exo' ? Math.round(exo.x) : col(cur);
    right.textContent = (modified() ? '[+] ' : '') + p + '  ' + (l + 1) + ':' + (c + 1) + '  ' + keys.join('');
  }
  const say = (m) => { msg = m; status(); };
  const changed = () => { render(); place(); };
  // marks, exonormal mode's: a mark names a coil by its loop, its layer
  // (null in a loop's lead) and its place among the coils there, kept
  // per file in localStorage; the page's model (the surface's, live)
  // finds the coil again, so a mark follows its coil through edits and
  // is gone, unseen, while the coil is. it stands in the right margin as
  // a bar in its color down the coil's lines, its digit beside
  const markbox = document.getElementById('vmarks'), MKEY = 'vim.marks:' + path;
  const MCOLORS = [null, '#ff0000', '#ff8000', '#ffd700', '#00c000', '#00bfff', '#3366ff', '#9933ff', '#ff00ff', '#808080'];
  let marks = {}; try { const m = JSON.parse(localStorage.getItem(MKEY) || '{}') || {}; for (const n in m) if (m[n] && m[n].loop !== undefined && m[n].k !== undefined) marks[n] = m[n]; } catch (e) { marks = {}; }
  const keepMarks = () => { try { localStorage.setItem(MKEY, JSON.stringify(marks)); } catch (e) {} };
  const docOf = () => (window.genesis && window.genesis.doc) || null;
  const coilsOf = (doc, loopN, layerN) => { const l = doc.loop(loopN); if (!l) return null; const bs = layerN === null ? l.lead : (doc.layer(loopN, layerN) || {}).blocks; return bs ? bs.flatMap(b => b.sentences) : null; };
  const coilAt = (o) => { const doc = docOf(), p = doc && doc.at(o); if (!p || !p.sentence || p.loop === null || p.loop === undefined || p.block.role === 'loop' || p.block.role === 'header') return null;
    const layer = p.layer === undefined ? null : p.layer, cs = coilsOf(doc, p.loop, layer), k = cs ? cs.indexOf(p.sentence) : -1; return k < 0 ? null : { loop: p.loop, layer, k, s: p.sentence }; };
  const coilOf = (m) => { const doc = docOf(); if (!doc) return null; const cs = coilsOf(doc, m.loop, m.layer); return (cs && cs[m.k]) || null; };
  const sameCoil = (m, c) => !!(m && c && m.loop === c.loop && m.layer === c.layer && m.k === c.k);
  function drawMarks() {
    if (!markbox) return; markbox.innerHTML = '';
    const w = wrap.getBoundingClientRect(), x = w.width + 6;
    for (const n in marks) { const sn = coilOf(marks[n]); if (!sn || sn.end <= sn.start) continue;
      const la = lineOf(sn.start), lb = lineOf(Math.max(sn.start, sn.end - 1)), ra = lineEl[la] && lineEl[la].getBoundingClientRect(), rb = lineEl[lb] && lineEl[lb].getBoundingClientRect(); if (!ra || !rb) continue;
      const d = document.createElement('div'); d.style.cssText = 'left:' + x + 'px;top:' + (ra.top - w.top) + 'px;height:' + Math.max(lh, rb.bottom - ra.top) + 'px;color:' + MCOLORS[n];
      const t = document.createElement('span'); t.textContent = n; d.appendChild(t); markbox.appendChild(d); }
  }
  const setMark = (n) => {
    const c = coilAt(cur); if (!c) { say(docOf() ? 'no coil under the cursor' : 'no coils on this page'); return; }
    const m = marks[n];
    if (sameCoil(m, c)) { delete marks[n]; say('mark ' + n + ' cleared'); }
    else { marks[n] = { loop: c.loop, layer: c.layer, k: c.k }; say('mark ' + n + (m ? ' moved' : ' set')); }
    keepMarks(); drawMarks();
  };
  const markStops = () => Object.keys(marks).map(n => { const sn = coilOf(marks[n]); return sn ? { n: +n, o: sn.start } : null; }).filter(Boolean);
  const jumpMark = (n) => { const m = marks[n]; if (!m) { say('no mark ' + n); return; } const sn = coilOf(m); if (!sn) { say('mark ' + n + ' is gone with its coil'); return; } exoTo(sn.start); say('mark ' + n); };

  // exonormal mode: the file as a matrix of characters, the cursor a
  // point in it free of the lines, moved by w a s d (the arrows too) at
  // a set speed in cells, Shift three times that, Ctrl a third, coasting
  // to a stop when the key is let go; Space jumps it its way by its
  // speed; the caret an arrow pointing where it travels; the view lets
  // it roam the middle 70% of the height, scrolling when it pushes past,
  // and centers it on a jump to a mark or a stop; j and k scroll the page
  // itself, down and up, at a speed in lines (Shift three times, Ctrl a
  // third), coasting likewise, the cursor carried to the middle of the
  // view, the middle line and the middle column; the crosshair shows. n
  // is back to normal mode, on the nearest character. Shift and a digit
  // marks the coil under the cursor (one hand's reach), the digit alone
  // goes to the mark, Tab and
  // Shift+Tab step the layers' first lines and the marks together. keys
  // are held and let go here, so the mode reads the keyboard itself,
  // below the parser, and holds it on the page's wrap, not the textbox:
  // a key held in a textbox brings up the Mac's accent menu
  const SPEED = 24, FAST = 72, SLOW = 8, DRAG = 8, CATCH = 16; // cells a second, a danceable pace; the coast's decay and the catch-up, a second's rates
  const SCROLL = 30, SCROLL_FAST = 90, SCROLL_SLOW = 10; // lines a second, j and k's scroll
  let exo = null, exoFrame = 0;
  const x0 = () => (lineEl[0] || root).getBoundingClientRect().left - wrap.getBoundingClientRect().left;
  wrap.tabIndex = -1;
  const enterExo = () => { mode = 'exo'; exo = { x: col(cur), y: lineOf(cur), vx: 0, vy: 0, dir: 0, held: new Set(), fast: false, slow: false, t: 0, center: false, sv: 0 }; place(); wrap.focus({ preventScroll: true }); };
  const leaveExo = () => { if (exoFrame) cancelAnimationFrame(exoFrame); exoFrame = 0; cur = clampNormal(at(Math.round(exo.y), Math.round(exo.x))); want = col(cur); exo = null; mode = 'normal'; place(); ta.focus({ preventScroll: true }); };
  const exoTo = (o) => { exo.x = col(o); exo.y = lineOf(o); exo.vx = exo.vy = 0; exo.center = true; place(); }; // a jump: centered when it lands outside the band
  const lineAtMid = () => { const mid = (inset() + viewH()) / 2; let lo = 0, hi = lastLine(); while (lo < hi) { const m = (lo + hi + 1) >> 1; if (lineEl[m].getBoundingClientRect().top <= mid) lo = m; else hi = m - 1; } return lo; }; // the line across the middle of the view
  const exoScroll = (dy) => { const was = scrollY, to = Math.max(0, Math.min(document.documentElement.scrollHeight - innerHeight, was + dy)); window.scrollTo(0, to); exo.y = lineAtMid(); exo.x = Math.round(tw / 2); exo.vx = exo.vy = 0; return to !== was; }; // the page by dy, the cursor carried to the middle line and the middle column; false at the page's end
  const exoClamp = () => { if (exo.x < 0) { exo.x = 0; exo.vx = 0; } if (exo.x > tw) { exo.x = tw; exo.vx = 0; } if (exo.y < 0) { exo.y = 0; exo.vy = 0; } if (exo.y > lastLine()) { exo.y = lastLine(); exo.vy = 0; } };
  const exoTick = (dt) => {
    const h = exo.held, tx = (h.has('d') ? 1 : 0) - (h.has('a') ? 1 : 0), ty = (h.has('s') ? 1 : 0) - (h.has('w') ? 1 : 0);
    if (tx || ty) { const sp = (exo.fast ? FAST : exo.slow ? SLOW : SPEED) / Math.hypot(tx, ty), k = 1 - Math.exp(-CATCH * dt); exo.vx += (tx * sp - exo.vx) * k; exo.vy += (ty * sp * cw / lh - exo.vy) * k; }
    else { const k = Math.exp(-DRAG * dt); exo.vx *= k; exo.vy *= k; if (Math.hypot(exo.vx * cw, exo.vy * lh) < 0.5 * cw) exo.vx = exo.vy = 0; }
    if (exo.vx || exo.vy) exo.dir = Math.atan2(exo.vy * lh, exo.vx * cw);
    exo.x += exo.vx * dt; exo.y += exo.vy * dt; exoClamp();
    const tj = (h.has('j') ? 1 : 0) - (h.has('k') ? 1 : 0); // the page's own scroll, j down and k up, the same catch-up and coasting, the cursor centered meanwhile
    if (tj) { const sp = exo.fast ? SCROLL_FAST : exo.slow ? SCROLL_SLOW : SCROLL, k = 1 - Math.exp(-CATCH * dt); exo.sv += (tj * sp - exo.sv) * k; }
    else { exo.sv *= Math.exp(-DRAG * dt); if (Math.abs(exo.sv) < 0.5) exo.sv = 0; }
    if (exo.sv) { const down = exo.sv > 0; if (!exoScroll(exo.sv * lh * dt)) exo.sv = 0; if (!exo.vx && !exo.vy) exo.dir = down ? Math.PI / 2 : -Math.PI / 2; }
    if (exo.vx || exo.vy || tx || ty || exo.sv || tj) place();
  };
  const exoMoving = () => !!exo && !!(exo.held.size || exo.vx || exo.vy || exo.sv);
  const exoLoop = (t) => { if (mode !== 'exo') { exoFrame = 0; return; } const dt = Math.min(0.05, Math.max(0, (t - exo.t) / 1000)); exo.t = t; exoTick(dt); exoFrame = exoMoving() ? requestAnimationFrame(exoLoop) : 0; };
  const exoRun = () => { if (!exoFrame) { exo.t = performance.now(); exoFrame = requestAnimationFrame(exoLoop); } };
  const EXO_KEYS = { w: 'w', a: 'a', s: 's', d: 'd', ArrowUp: 'w', ArrowLeft: 'a', ArrowDown: 's', ArrowRight: 'd' }, NUDGE = { w: [0, -1], a: [-1, 0], s: [0, 1], d: [1, 0] };
  const exoStops = () => { const doc = docOf(), ss = []; if (doc) for (const y of doc.loops.flatMap(l => l.layers)) ss.push({ o: firstNb(y.line) }); for (const m of markStops()) ss.push(m);
    return ss.map(p => ({ ...p, l: lineOf(p.o), c: col(p.o) })).sort((p, q) => p.o - q.o); };
  const exoStep = (d) => { const ss = exoStops(); if (!ss.length) return; const y = Math.round(exo.y), x = Math.round(exo.x);
    let i = d > 0 ? ss.findIndex(p => p.l > y || (p.l === y && p.c > x)) : ss.length - 1 - [...ss].reverse().findIndex(p => p.l < y || (p.l === y && p.c < x));
    if (i < 0) i = 0; if (i >= ss.length) i = ss.length - 1;
    const p = ss[i]; exoTo(p.o); if (p.n) say('mark ' + p.n); };
  const exoKey = (e) => {
    if (e.metaKey) return;
    exo.fast = e.shiftKey; exo.slow = e.ctrlKey;
    const k = e.key, d = EXO_KEYS[k.length === 1 ? k.toLowerCase() : k];
    if (!/^(Shift|Control|Alt|Meta)$/.test(k)) msg = ''; // a key clears the status line's word, as the parser's do
    if (d) { e.preventDefault(); if (e.repeat) return;
      if (!exo.held.has(d)) { exo.held.add(d); const n = NUDGE[d]; exo.x = Math.round(exo.x) + n[0]; exo.y = Math.round(exo.y) + n[1]; exoClamp(); exo.dir = Math.atan2(n[1] * lh, n[0] * cw); place(); }
      exoRun(); return; }
    const sj = k === 'j' || k === 'J' ? 'j' : k === 'k' || k === 'K' ? 'k' : null; // j and k scroll the page, a tap one line, the cursor carried to the middle of the view
    if (sj) { e.preventDefault(); if (e.repeat) return;
      if (!exo.held.has(sj)) { exo.held.add(sj); if (!exo.sv) { exoScroll((sj === 'j' ? 1 : -1) * lh); exo.dir = sj === 'j' ? Math.PI / 2 : -Math.PI / 2; place(); } }
      exoRun(); return; }
    if (k === ' ') { e.preventDefault(); if (e.repeat) return; const sp = Math.hypot(exo.vx * cw, exo.vy * lh) / cw, n = Math.max(3, Math.round(sp * 0.5));
      exo.x = Math.round(exo.x + Math.cos(exo.dir) * n); exo.y = Math.round(exo.y + Math.sin(exo.dir) * n * cw / lh); exoClamp(); place(); return; }
    if (k === 'n' || k === 'N') { e.preventDefault(); leaveExo(); return; }
    if (k === 'Tab') { e.preventDefault(); exoStep(e.shiftKey ? -1 : 1); return; }
    if (e.shiftKey && /^Digit[1-9]$/.test(e.code)) { e.preventDefault(); setMark(+e.code[5]); return; } // the key's place, not its symbol
    if (/^[1-9]$/.test(k)) { e.preventDefault(); jumpMark(+k); return; }
    if (k === 'Escape') { e.preventDefault(); return; }
    if (k === '-' || k === '=') { e.preventDefault(); zoomBy(k === '=' ? 0.05 : -0.05); return; }
    if (k === 'Shift' || k === 'Control') { status(); return; }
    if (k.length === 1) e.preventDefault();
  };
  const exoUp = (e) => { if (!exo) return; exo.fast = e.shiftKey; exo.slow = e.ctrlKey; const k = e.key, d = EXO_KEYS[k.length === 1 ? k.toLowerCase() : k]; if (d) exo.held.delete(d); if (k === 'j' || k === 'J') exo.held.delete('j'); if (k === 'k' || k === 'K') exo.held.delete('k'); };
  const exoDrop = () => { if (exo) exo.held.clear(); };

  // ---- motions: each takes the count and the cursor, says where to go and
  // how the span is cut for an operator (linewise, inclusive, exclusive)
  const cls = (ch) => ch === undefined ? -1 : /\s/.test(ch) ? 0 : /[\wÀ-￿]/.test(ch) ? 1 : 2;
  const cls2 = (ch) => ch === undefined ? -1 : /\s/.test(ch) ? 0 : 1;
  const fwdWord = (o, big) => { const C = big ? cls2 : cls, n = N(); let i = o; if (i >= n) return n;
    const c0 = C(text[i]); if (c0 !== 0) while (i < n && C(text[i]) === c0) i++;
    while (i < n && C(text[i]) === 0) { if (text[i] === '\n' && i > o && (i + 1 === n || text[i + 1] === '\n')) return i + 1 < n ? i + 1 : n; i++; }
    return i; };
  const endWord = (o, big) => { const C = big ? cls2 : cls, n = N(); let i = o + 1; while (i < n && C(text[i]) === 0) i++;
    if (i >= n) return Math.max(0, n - 1); const c = C(text[i]); while (i + 1 < n && C(text[i + 1]) === c) i++; return i; };
  const backWord = (o, big) => { const C = big ? cls2 : cls; let i = o - 1; if (i < 0) return 0;
    while (i >= 0 && C(text[i]) === 0) { if (text[i] === '\n' && i > 0 && text[i - 1] === '\n') return i; i--; }
    if (i < 0) return 0; const c = C(text[i]); while (i > 0 && C(text[i - 1]) === c) i--; return i; };
  const backEnd = (o, big) => { const C = big ? cls2 : cls; let i = o; const c0 = C(text[i]); if (c0 !== 0) while (i > 0 && C(text[i - 1]) === c0) i--;
    i--; while (i >= 0 && C(text[i]) === 0) i--; return Math.max(0, i); };
  const blankLine = (l) => lineEnd(l) === starts[l];
  const sentenceStarts = () => { const f = K.blocksOf(text), r = []; let o = f.lead.length;
    for (const b of f.blocks) { const first = b.text.search(/\S/); r.push(o + (first < 0 ? 0 : first));
      for (const e of K.ends(b.text)) { let k = e; while (k < b.text.length && /\s/.test(b.text[k])) k++; if (k < b.text.length) r.push(o + k); }
      o += b.text.length + b.sep.length; }
    for (let l = 0; l <= lastLine(); l++) if (blankLine(l)) r.push(starts[l]);
    return r.sort((a, b) => a - b); };
  const sentences = () => { const f = K.blocksOf(text), r = []; let o = f.lead.length;
    for (const b of f.blocks) { let a = 0; const es = K.ends(b.text).concat(b.text.length);
      for (const e of es) { if (e <= a) continue; let s = a; while (s < e && /\s/.test(b.text[s])) s++; let t = e; while (t < b.text.length && /\s/.test(b.text[t])) t++;
        if (s < e) r.push({ a: o + s, b: o + e, c: o + t }); a = e; }
      o += b.text.length + b.sep.length; }
    return r; };
  const findIn = (o, ch, kind, n) => { const l = lineOf(o), s = line(l); let c = o - starts[l];
    for (let q = 0; q < n; q++) { if (kind === 'f' || kind === 't') { const i = s.indexOf(ch, c + (kind === 't' && q === 0 ? 2 : 1)); if (i < 0) return null; c = i; }
      else { const i = s.lastIndexOf(ch, c - (kind === 'T' && q === 0 ? 2 : 1)); if (i < 0) return null; c = i; } }
    if (kind === 't') c--; if (kind === 'T') c++; return starts[l] + c; };
  const PAIRS = { '(': ')', '[': ']', '{': '}', ')': '(', ']': '[', '}': '{' };
  const matchPair = (o) => { const ch = text[o]; if (!PAIRS[ch]) return null; const open = '([{'.includes(ch), pair = PAIRS[ch]; let d = 0;
    for (let i = o; i >= 0 && i < N(); i += open ? 1 : -1) { if (text[i] === ch) d++; else if (text[i] === pair) { d--; if (d === 0) return i; } } return null; };
  const search = (from, back, re) => { if (!re) return null; re.lastIndex = 0; let m, best = null, first = null;
    while ((m = re.exec(text))) { if (m[0] === '') { re.lastIndex++; continue; } if (first === null) first = m.index;
      if (back ? m.index < from : m.index > from) { if (back) best = m.index; else { best = m.index; break; } } }
    if (best !== null) return { o: best };
    if (back) { re.lastIndex = 0; let lastM = null; while ((m = re.exec(text))) { if (m[0] === '') { re.lastIndex++; continue; } lastM = m.index; } if (lastM !== null) { say('search hit TOP, continuing at BOTTOM'); return { o: lastM }; } }
    else if (first !== null) { say('search hit BOTTOM, continuing at TOP'); return { o: first }; }
    return null; };
  const wordAt = (o) => { const l = lineOf(o), s = line(l); let c = o - starts[l]; while (c < s.length && cls(s[c]) !== 1) c++; if (c >= s.length) return null;
    let a = c, b = c; while (a > 0 && cls(s[a - 1]) === 1) a--; while (b + 1 < s.length && cls(s[b + 1]) === 1) b++; return s.slice(a, b + 1); };
  const esc = (s) => s.replace(/[.*+?^{}$()|[\]\\]/g, '\\$&');

  // o: where to; lw: linewise; inc: inclusive; keep: j/k keep the wanted column
  function motion(t, i, ctx) {
    const n = ctx.n || 1, k = t[i], o = cur, l = lineOf(o);
    const need = (j) => i + j < t.length ? t[i + j] : undefined;
    const lw = (ln, c) => ({ o: at(Math.max(0, Math.min(ln, lastLine())), c === undefined ? firstCol(ln) : c), lw: true, i: i + 1 });
    const firstCol = (ln) => firstNb(Math.max(0, Math.min(ln, lastLine()))) - starts[Math.max(0, Math.min(ln, lastLine()))];
    switch (k) {
      case 'h': case '<Left>': case '<BS>': return { o: Math.max(starts[l], o - n), i: i + 1 };
      case 'l': case '<Right>': case ' ': return { o: Math.min(ctx.op ? lineEnd(l) : Math.max(starts[l], lineEnd(l) - 1), o + n), i: i + 1 };
      case 'j': case '<Down>': return { ...lw(l + n, want), keep: true };
      case 'k': case '<Up>': return { ...lw(l - n, want), keep: true };
      case '<CR>': case '+': return lw(l + n);
      case '-': return lw(l - n);
      case '0': case '<Home>': return { o: starts[l], i: i + 1 };
      case '^': return { o: firstNb(l), i: i + 1 };
      case '$': case '<End>': { const ln = Math.min(lastLine(), l + n - 1); return { o: Math.max(starts[ln], lineEnd(ln) - (ctx.op || ctx.vis ? 0 : 1)), inc: true, want: Infinity, i: i + 1 }; }
      case '|': return { o: at(l, n - 1), i: i + 1 };
      case 'w': case 'W': { let p = o; const big = k === 'W'; for (let q = 0; q < n; q++) p = fwdWord(p, big);
        if (ctx.op && lineOf(p) > l && p > o) p = Math.max(o, lineEnd(l)); return { o: p, i: i + 1 }; }
      case 'b': case 'B': { let p = o; const big = k === 'B'; for (let q = 0; q < n; q++) p = backWord(p, big); return { o: p, i: i + 1 }; }
      case 'e': case 'E': { let p = o; const big = k === 'E'; for (let q = 0; q < n; q++) p = endWord(p, big); return { o: p, inc: true, i: i + 1 }; }
      case 'G': return lw(ctx.n ? n - 1 : lastLine());
      case 'g': { const g = need(1); if (g === undefined) return 'wait';
        if (g === 'g') return lw(ctx.n ? n - 1 : 0, undefined);
        if (g === 'e' || g === 'E') { let p = o; for (let q = 0; q < n; q++) p = backEnd(p, g === 'E'); return { o: p, inc: true, i: i + 2 }; }
        if (g === '_') return { o: Math.max(starts[l], lineEnd(l) - 1 - (line(l).length - line(l).trimEnd().length)), inc: true, i: i + 2 };
        return null; }
      case '{': { let ln = l; for (let q = 0; q < n; q++) { ln--; while (ln > 0 && !blankLine(ln)) ln--; } ln = Math.max(0, ln); return { o: starts[ln], i: i + 1 }; }
      case '}': { let ln = l; for (let q = 0; q < n; q++) { ln++; while (ln < lastLine() && !blankLine(ln)) ln++; }
        if (ln > lastLine()) return { o: ctx.op ? N() : clampNormal(N()), i: i + 1 }; return { o: ln === lastLine() && !blankLine(ln) ? (ctx.op ? N() : clampNormal(N())) : starts[ln], i: i + 1 }; }
      case ')': { const ss = sentenceStarts(); let p = o; for (let q = 0; q < n; q++) { const q = ss.find(s => s > p); p = q === undefined ? (ctx.op ? N() : clampNormal(N())) : q; } return { o: p, i: i + 1 }; }
      case '(': { const ss = sentenceStarts(); let p = o; for (let q = 0; q < n; q++) { const q = ss.filter(s => s < p).pop(); p = q === undefined ? 0 : q; } return { o: p, i: i + 1 }; }
      case 'f': case 'F': case 't': case 'T': { const ch = need(1); if (ch === undefined) return 'wait'; if (ch.length !== 1) return null;
        lastFind = { ch, kind: k }; const p = findIn(o, ch, k, n); return p === null ? null : { o: p, inc: k === 'f' || k === 't', i: i + 2 }; }
      case ';': case ',': { if (!lastFind) return null; let kind = lastFind.kind;
        if (k === ',') kind = { f: 'F', F: 'f', t: 'T', T: 't' }[kind]; const p = findIn(o, lastFind.ch, kind, n); return p === null ? null : { o: p, inc: kind === 'f' || kind === 't', i: i + 1 }; }
      case 'n': case 'N': { if (!lastSearch) { say('E35: No previous regular expression'); return null; }
        hl = { re: lastSearch.re, src: lastSearch.src }; const r = search(o, (k === 'N') !== lastSearch.back, lastSearch.re); return r ? { o: r.o, i: i + 1 } : (say('E486: Pattern not found: ' + lastSearch.src), null); }
      case '*': case '#': { const w = wordAt(o); if (!w) return null; lastSearch = { re: new RegExp('\\b' + esc(w) + '\\b', 'g'), back: k === '#', src: w };
        hl = { re: lastSearch.re, src: lastSearch.src }; const r = search(o, k === '#', lastSearch.re); return r ? { o: r.o, i: i + 1 } : null; }
      case '%': { let p = o; const s = line(l); let c = o - starts[l]; while (c < s.length && !PAIRS[s[c]]) c++; if (c >= s.length) return null;
        const m = matchPair(starts[l] + c); return m === null ? null : { o: m, inc: true, i: i + 1 }; }
    }
    return null;
  }

  // ---- text objects: a span [a, b) (or lines la..lb) around the cursor
  function object(t, i) {
    const io = t[i], k = t[i + 1]; if (k === undefined) return 'wait';
    const inner = io === 'i', o = cur, l = lineOf(o), s = line(l), c = o - starts[l];
    const ret = (a, b, lw, la, lb) => ({ a, b, lw, la, lb, i: i + 2 });
    switch (k) {
      case 'w': case 'W': { const C = k === 'W' ? cls2 : cls; if (!s.length) return ret(o, o); const c0 = C(s[c]); let a = c, b = c;
        while (a > 0 && C(s[a - 1]) === c0) a--; while (b + 1 < s.length && C(s[b + 1]) === c0) b++;
        if (!inner) { if (c0 !== 0) { let e = b; while (e + 1 < s.length && C(s[e + 1]) === 0) e++; if (e > b) b = e; else { let st = a; while (st > 0 && C(s[st - 1]) === 0) st--; a = st; } }
          else { let e = b; if (e + 1 < s.length) { const c1 = C(s[e + 1]); while (e + 1 < s.length && C(s[e + 1]) === c1) e++; b = e; } } }
        return ret(starts[l] + a, starts[l] + b + 1); }
      case 's': { const ss = sentences(); let x = ss.find(q => o >= q.a && o < q.c) || ss.filter(q => q.a <= o).pop() || ss[0];
        if (!x) return ret(starts[l], lineEnd(l)); return ret(x.a, inner ? x.b : x.c); }
      case 'p': { let la = l, lb = l; const bl = blankLine(l);
        while (la > 0 && blankLine(la - 1) === bl) la--; while (lb < lastLine() && blankLine(lb + 1) === bl) lb++;
        if (!inner) { if (lb < lastLine()) { const b2 = blankLine(lb + 1); lb++; while (lb < lastLine() && blankLine(lb + 1) === b2) lb++; }
          else if (!bl) { while (la > 0 && blankLine(la - 1)) la--; } }
        return ret(starts[la], lineEnd(lb), true, la, lb); }
      case '"': case "'": case '\x60': { const qs = []; for (let j = 0; j < s.length; j++) if (s[j] === k && s[j - 1] !== '\\') qs.push(j);
        let a = -1, b = -1; for (let j = 0; j + 1 < qs.length; j += 2) { if (c <= qs[j + 1]) { a = qs[j]; b = qs[j + 1]; break; } }
        if (a < 0) return null; return inner ? ret(starts[l] + a + 1, starts[l] + b) : ret(starts[l] + a, starts[l] + b + 1); }
      case '(': case ')': case 'b': case '[': case ']': case '{': case '}': case 'B': case '<': case '>': {
        const open = { '(': '(', ')': '(', b: '(', '[': '[', ']': '[', '{': '{', '}': '{', B: '{', '<': '<', '>': '<' }[k], close = { '(': ')', '[': ']', '{': '}', '<': '>' }[open];
        let d = 0, a = -1; for (let j = o; j >= 0; j--) { if (text[j] === close && j !== o) d++; else if (text[j] === open) { if (d === 0) { a = j; break; } d--; } }
        if (a < 0) return null; d = 0; let b = -1; for (let j = a + 1; j < N(); j++) { if (text[j] === open) d++; else if (text[j] === close) { if (d === 0) { b = j; break; } d--; } }
        if (b < 0) return null; return inner ? ret(a + 1, b) : ret(a, b + 1); }
    }
    return null;
  }

  // ---- the span an operator works on, from a motion or an object
  const spanOf = (m) => {
    if (m.a !== undefined) return m.lw ? { lw: true, la: m.la, lb: m.lb } : { a: m.a, b: m.b };
    const a = Math.min(cur, m.o), b = Math.max(cur, m.o);
    if (m.lw) return { lw: true, la: lineOf(a), lb: lineOf(b) };
    if (m.inc) return { a, b: Math.min(N(), b + 1) };
    // exclusive: a motion that ends at a column 0 stops at the previous line's end, and is linewise if it also began at or before the first word
    if (b > a && col(b) === 0 && lineOf(b) > lineOf(a)) { if (a <= firstNb(lineOf(a))) return { lw: true, la: lineOf(a), lb: lineOf(b) - 1 }; return { a, b: b - 1 }; }
    return { a, b };
  };
  const linesText = (la, lb) => text.slice(starts[la], lineEnd(lb));
  const clip = (s) => { try { if (navigator.clipboard) { navigator.clipboard.writeText(s).catch(() => {}); return; }
    ta.value = s; ta.select(); document.execCommand('copy'); ta.value = ''; } catch (e) { ta.value = ''; } };
  const yank = (sp) => { if (sp.lw) reg = { text: linesText(sp.la, sp.lb), line: true }; else reg = { text: text.slice(sp.a, sp.b), line: false }; clip(reg.text); };
  const cutLines = (la, lb) => { if (lb < lastLine()) edit(starts[la], starts[lb + 1], ''); else if (la > 0) edit(starts[la] - 1, N(), ''); else edit(0, N(), ''); };
  function operate(op, sp) {
    if (op === 'y') { yank(sp); cur = sp.lw ? (lineOf(cur) > sp.la ? at(sp.la, col(cur)) : cur) : sp.a; cur = clampNormal(cur); changed();
      if (sp.lw && sp.lb > sp.la) say((sp.lb - sp.la + 1) + ' lines yanked'); return; }
    if (op === 'gq') { snap(); reflow(sp.lw ? sp.la : lineOf(sp.a), sp.lw ? sp.lb : lineOf(Math.max(sp.a, sp.b - 1))); return; }
    snap(); yank(sp);
    if (op === 'd') { if (sp.lw) { cutLines(sp.la, sp.lb); cur = firstNb(Math.min(sp.la, lastLine())); if (sp.lb > sp.la + 1) say((sp.lb - sp.la + 1) + ' fewer lines'); }
      else { edit(sp.a, sp.b, ''); cur = clampNormal(sp.a); } want = col(cur); changed(); return; }
    if (op === 'c') { if (sp.lw) { edit(starts[sp.la], lineEnd(sp.lb), ''); cur = starts[sp.la]; } else { edit(sp.a, sp.b, ''); cur = sp.a; } insert(); return; }
  }
  const SIGIL = /^(?:[>~+\-=|.,^$@\/\\!#]|[a-z]:|x+ )/i;
  function reflow(la, lb) {
    const out = []; let para = [];
    const flush = () => { if (!para.length) return; const ws = para.join(' ').split(/\s+/).filter(Boolean); let c = '';
      for (const w of ws) { if (c && (c + ' ' + w).length > tw) { out.push(c); c = w; } else c = c ? c + ' ' + w : w; } if (c) out.push(c); para = []; };
    for (let l = la; l <= lb; l++) { const s = line(l);
      if (!s.trim()) { flush(); out.push(s); } else if (SIGIL.test(s) || /^-{3,}$/.test(s)) { flush(); out.push(s); } else if (/^\d+ /.test(s)) { flush(); para.push(s.trim()); } else para.push(s.trim()); }
    flush();
    edit(starts[la], lineEnd(lb), out.join('\n')); cur = firstNb(Math.min(la + out.length - 1, lastLine())); want = col(cur); changed();
  }
  // breaking a line as it is typed past the width, at the last blank before the margin
  function autowrap() {
    const l = lineOf(cur), s = line(l); if (s.length <= tw || s.length - 1 > tw) return;
    let br = -1; for (let j = Math.min(tw, s.length - 1); j > 0; j--) if (s[j] === ' ' && s.slice(0, j).trim()) { br = j; break; }
    if (br < 0) return; let a = br; while (a > 0 && s[a - 1] === ' ') a--; let b = br; while (b < s.length && s[b] === ' ') b++;
    const p = starts[l] + a, q = starts[l] + b; const o = cur; edit(p, q, '\n'); cur = o >= q ? o - (q - p) + 1 : o >= p ? p + 1 : o;
  }

  // ---- insert mode
  function insert(o, fresh) { if (fresh) snap(); if (o !== undefined) cur = clampInsert(o); mode = 'insert'; msg = ''; ta.value = ''; changed(); }
  function leave() { if (mode !== 'insert') return; mode = 'normal'; const l = lineOf(cur); cur = Math.max(starts[l], cur - 1); cur = clampNormal(cur); want = col(cur);
    if (!replaying) last = rec.slice(); keys = []; changed(); }
  function typed(s) { if (!replaying) rec.push({ t: s }); edit(cur, cur, s); cur += s.length; if (s.length === 1 && /\S/.test(s)) autowrap(); changed(); }
  function insertKey(k) {
    if (!replaying) rec.push(k);
    const l = lineOf(cur);
    switch (k) {
      case '<Esc>': case '<C-[>': case '<C-c>': leave(); return true;
      case '<CR>': edit(cur, cur, '\n'); cur++; changed(); return true;
      case '<BS>': case '<C-h>': if (cur > 0) { edit(cur - 1, cur, ''); cur--; changed(); } return true;
      case '<Del>': if (cur < N()) { edit(cur, cur + 1, ''); changed(); } return true;
      case '<Tab>': case '<S-Tab>': edit(cur, cur, '\t'); cur++; changed(); return true;
      case '<C-w>': { const p = backWord(cur, false); const a = lineOf(p) === l ? p : starts[l]; if (a < cur) { edit(a, cur, ''); cur = a; changed(); } return true; }
      case '<C-u>': if (cur > starts[l]) { edit(starts[l], cur, ''); cur = starts[l]; changed(); } return true;
      case '<Left>': cur = Math.max(0, cur - 1); place(); return true;
      case '<Right>': cur = Math.min(N(), cur + 1); place(); return true;
      case '<Up>': cur = at(Math.max(0, l - 1), col(cur)); place(); return true;
      case '<Down>': cur = at(Math.min(lastLine(), l + 1), col(cur)); place(); return true;
      case '<Home>': cur = starts[l]; place(); return true;
      case '<End>': cur = lineEnd(l); place(); return true;
    }
    return false;
  }

  // ---- normal and visual modes: a key buffer, parsed each key
  const count = (t, i) => { let n = ''; if (/^[1-9]$/.test(t[i] || '')) while (i < t.length && /^[0-9]$/.test(t[i])) n += t[i++]; return { n: n ? +n : null, i }; };
  function feed(k) {
    if (!keys.length && mode === 'normal' && !replaying) rec = [];
    if (!replaying) rec.push(k);
    keys.push(k); msg = '';
    let r; try { r = run(keys); } catch (x) { console.error(x); say('E: ' + x.message); r = null; }
    if (r !== 'wait') keys = [];
    status();
  }
  function run(t) {
    const vis = mode === 'visual' || mode === 'vline';
    let { n: c1, i } = count(t, 0);
    if (i >= t.length) return 'wait';
    let op = null;
    if (!vis && 'dcy'.includes(t[i]) && t[i].length === 1) op = t[i++];
    else if (!vis && t[i] === 'g') { if (t[i + 1] === undefined) return 'wait'; if (t[i + 1] === 'q') { op = 'gq'; i += 2; } }
    if (op) {
      const c2 = count(t, i); i = c2.i; const n = (c1 || 1) * (c2.n || 1);
      if (i >= t.length) return 'wait';
      if (t[i] === op[op.length - 1] || (op === 'gq' && t[i] === 'g' && t[i + 1] === 'q')) { const la = lineOf(cur), lb = Math.min(lastLine(), la + n - 1); operate(op, { lw: true, la, lb }); return done(op); }
      if (op === 'gq' && t[i] === 'g' && t[i + 1] === undefined) return 'wait';
      let m;
      if (t[i] === 'i' || t[i] === 'a') m = object(t, i); else m = motion(t, i, { n: c2.n || c1 ? n : null, op: true });
      if (m === 'wait') return 'wait'; if (!m) return null;
      const sp = spanOf(m); operate(op, sp); return done(op);
    }
    const k = t[i];
    if (vis) {
      const sp = selRange();
      switch (k) {
        case '<Esc>': case '<C-[>': case '<C-c>': mode = 'normal'; cur = clampNormal(cur); changed(); return true;
        case 'v': if (mode === 'visual') { mode = 'normal'; cur = clampNormal(cur); } else mode = 'visual'; changed(); return true;
        case 'V': if (mode === 'vline') { mode = 'normal'; cur = clampNormal(cur); } else mode = 'vline'; changed(); return true;
        case 'o': { const a = anchor; anchor = cur; cur = a; place(); return true; }
        case 'd': case 'x': case '<Del>': mode = 'normal'; operate('d', sp); return true;
        case '<D-CR>': { if (!bside) break; mode = 'normal'; operate('d', sp); reject(reg.text); return true; }
        case 'c': case 's': mode = 'normal'; operate('c', sp); return true;
        case 'y': mode = 'normal'; operate('y', sp); return true;
        case 'J': { mode = 'normal'; snap(); const la = lineOf(sp.a), lb = Math.max(la + 1, lineOf(Math.max(sp.a, sp.b - 1))); cur = starts[la]; join(lb - la); return true; }
        case '~': case 'u': case 'U': { mode = 'normal'; snap(); const a = sp.lw ? starts[sp.la] : sp.a, b = sp.lw ? lineEnd(sp.lb) : sp.b;
          const s = text.slice(a, b); edit(a, b, k === 'u' ? s.toLowerCase() : k === 'U' ? s.toUpperCase() : swapCase(s)); cur = clampNormal(a); changed(); return true; }
        case 'p': case 'P': { mode = 'normal'; snap(); const r = reg; const a = sp.lw ? starts[sp.la] : sp.a, b = sp.lw ? lineEnd(sp.lb) : sp.b;
          edit(a, b, r.line && !sp.lw ? '\n' + r.text + '\n' : r.text); cur = clampNormal(a); changed(); return true; }
        case 'r': { if (t[i + 1] === undefined) return 'wait'; mode = 'normal'; snap(); const a = sp.lw ? starts[sp.la] : sp.a, b = sp.lw ? lineEnd(sp.lb) : sp.b;
          edit(a, b, text.slice(a, b).replace(/[^\n]/g, t[i + 1])); cur = clampNormal(a); changed(); return true; }
        case 'g': { if (t[i + 1] === undefined) return 'wait'; if (t[i + 1] === 'q') { mode = 'normal'; operate('gq', sp); return true; } break; }
        case ':': mode = 'normal'; cur = clampNormal(cur); enterCmd(":'<,'>", sp); return true;
        case 'i': case 'a': { const m = object(t, i); if (m === 'wait') return 'wait'; if (!m) return null;
          if (m.lw) { mode = 'vline'; anchor = starts[m.la]; cur = starts[m.lb]; } else { mode = 'visual'; anchor = m.a; cur = Math.max(m.a, m.b - 1); } place(); return true; }
      }
      const m = motion(t, i, { n: c1, vis: true }); if (m === 'wait') return 'wait'; if (!m) return null;
      move(m); return true;
    }
    const n = c1 || 1;
    switch (k) {
      case 'i': insert(undefined, true); return done();
      case 'a': insert(line(lineOf(cur)).length ? cur + 1 : cur, true); return done();
      case 'I': insert(line(lineOf(cur)).trim() ? firstNb(lineOf(cur)) : lineEnd(lineOf(cur)), true); return done();
      case 'A': insert(lineEnd(lineOf(cur)), true); return done();
      case 'o': { snap(); const e = lineEnd(lineOf(cur)); edit(e, e, '\n'); insert(e + 1); return done(); }
      case 'O': { snap(); const s = starts[lineOf(cur)]; edit(s, s, '\n'); insert(s); return done(); }
      case 'x': case '<Del>': { const l = lineOf(cur); if (lineEnd(l) === starts[l]) return true; operate('d', { a: cur, b: Math.min(lineEnd(l), cur + n) }); return done(); }
      case 'X': { const l = lineOf(cur); if (cur === starts[l]) return true; operate('d', { a: Math.max(starts[l], cur - n), b: cur }); return done(); }
      case 's': { const l = lineOf(cur); operate('c', { a: cur, b: Math.min(lineEnd(l), cur + n) }); return done(); }
      case 'S': { const la = lineOf(cur); operate('c', { lw: true, la, lb: Math.min(lastLine(), la + n - 1) }); return done(); }
      case 'C': { const la = lineOf(cur), lb = Math.min(lastLine(), la + n - 1); operate('c', { a: cur, b: lineEnd(lb) }); return done(); }
      case 'D': { const la = lineOf(cur), lb = Math.min(lastLine(), la + n - 1); operate('d', { a: cur, b: lineEnd(lb) }); return done(); }
      case 'Y': { const la = lineOf(cur); operate('y', { lw: true, la, lb: Math.min(lastLine(), la + n - 1) }); return true; }
      case 'p': case 'P': put(k === 'P', n); return done();
      case 'J': snap(); join(Math.max(1, n - 1)); return done();
      case 'r': { if (t[i + 1] === undefined) return 'wait'; const ch = t[i + 1] === '<CR>' ? '\n' : t[i + 1]; if (ch.length !== 1) return null;
        const l = lineOf(cur); if (cur + n > lineEnd(l)) return true; snap(); edit(cur, cur + n, ch.repeat(n)); cur = ch === '\n' ? cur + n : cur + n - 1; changed(); return done(); }
      case '~': { const l = lineOf(cur); const b = Math.min(lineEnd(l), cur + n); if (b <= cur) return true; snap(); edit(cur, b, swapCase(text.slice(cur, b))); cur = clampNormal(b); changed(); return done(); }
      case 'u': { const u = undos.pop(); if (!u) { say('Already at oldest change'); return true; } redos.push({ text, cur }); text = u.text; index(); cur = clampNormal(u.cur); changed(); say(undos.length + ' changes left'); return true; }
      case '<C-r>': { const u = redos.pop(); if (!u) { say('Already at newest change'); return true; } undos.push({ text, cur }); text = u.text; index(); cur = clampNormal(u.cur); changed(); return true; }
      case '.': { if (!last || replaying) return true; const seq = last; replaying = true; keys = []; try { for (const x of seq) { if (typeof x === 'string') { if (mode === 'insert') insertKey(x); else feed(x); } else typed(x.t); } } finally { replaying = false; keys = []; } return true; }
      case 'v': mode = 'visual'; anchor = cur; changed(); return true;
      case 'V': mode = 'vline'; anchor = cur; changed(); return true;
      case ':': enterCmd(c1 ? ':.,.+' + (n - 1) : ':'); return true;
      case '/': enterCmd('/'); return true;
      case '?': enterCmd('?'); return true;
      case 'z': { if (t[i + 1] === undefined) return 'wait'; const r = rectOf(cur); if (!r) return true; const y = r.top + scrollY, h = r.height || lh;
        if (t[i + 1] === 'z') zmid(); else if (t[i + 1] === 't') ztop(); else if (t[i + 1] === 'b') glide(y + h - viewH() + pad()); place(); return true; }
      case '<C-d>': case '<C-u>': case '<C-f>': case '<C-b>': case '<PageDown>': case '<PageUp>': { const page = Math.max(1, Math.floor((innerHeight - 40) / lh));
        const d = Math.max(1, (k === '<C-d>' || k === '<C-u>') ? Math.floor(page / 2) : (k === '<PageDown>' || k === '<PageUp>') ? 8 * n : page - 2);
        const dir = (k === '<C-d>' || k === '<C-f>' || k === '<PageDown>') ? 1 : -1; glide(viewTop() + dir * d * lh); const l = Math.max(0, Math.min(lastLine(), lineOf(cur) + dir * d)); cur = at(l, want); cur = clampNormal(cur); place(); return true; }
      case '<C-e>': case '<C-y>': { glide(viewTop() + (k === '<C-e>' ? n : -n) * lh); let l = lineOf(cur);
        while (l < lastLine() && lineY(l).top < viewTop() + inset() + pad()) l++; while (l > 0 && lineY(l).bot > viewTop() + viewH() - pad()) l--;
        if (l !== lineOf(cur)) cur = clampNormal(at(l, want)); place(); return true; }
      // ,w writes (Pete's shortcut). a lone , waits a second for the w, then
      // is the motion (the reverse of ;); any other key after it is the
      // motion and then that key, as if typed apart
      case ',': { if (vis) break;
        if (t[i + 1] === undefined) { const snap = t.join(' '); clearTimeout(commaTimer);
          commaTimer = setTimeout(() => { if (keys.join(' ') !== snap) return; keys = []; const m = motion(t, i, { n: c1, op: false }); if (m && m !== 'wait') move(m); status(); }, 1000); return 'wait'; }
        if (t[i + 1] === 'w') { ex('w'); return true; }
        const m = motion(t, i, { n: c1, op: false }); if (m && m !== 'wait') move(m); return run(keys = t.slice(i + 1)); }
      case 'Z': { if (t[i + 1] === undefined) return 'wait'; if (t[i + 1] === 'Z') ex('x'); else if (t[i + 1] === 'Q') ex('q!'); return true; }
      case '-': case '=': zoomBy((k === '=' ? 1 : -1) * 0.05 * n); return true;
      case '<BS>': if (bside) { if (side === 'b') flip(); else showSide(); return true; } break;
      // Tab and Shift+Tab step the page's structure when the page offers one
      // (the L4's layers): the page names the line n steps on or back, the
      // editor sets the cursor on it, the line in the middle of the view
      case '<Tab>': case '<S-Tab>': { const g = window.genesis, ln = g && g.step ? g.step(k === '<Tab>' ? n : -n) : null; if (ln === null || ln === undefined) return null;
        cur = clampNormal(firstNb(ln)); want = col(cur); zmid(); place(); return true; }
      case ' ': if (mode === 'normal') { enterExo(); return true; } break; // Space, in normal mode alone; in visual it is the motion
      case '<Esc>': case '<C-[>': case '<C-c>': return true;
    }
    const m = motion(t, i, { n: c1, op: false }); if (m === 'wait') return 'wait'; if (!m) return null;
    move(m); return true;
  }
  const done = (op) => { if (!replaying && mode !== 'insert' && op !== 'y') last = rec.slice(); return true; };
  function move(m) { cur = (mode === 'normal' ? clampNormal : (o) => Math.max(0, Math.min(o, Math.max(0, N() - 1))))(m.o); if (m.want !== undefined) want = m.want; else if (!m.keep) want = col(cur); place(); }
  const swapCase = (s) => s.replace(/[a-zA-ZÀ-ɏ]/g, (c) => c === c.toLowerCase() ? c.toUpperCase() : c.toLowerCase());
  function put(before, n) {
    if (!reg.text) return; snap(); const l = lineOf(cur);
    const body = Array(n).fill(reg.text).join(reg.line ? '\n' : '');
    if (reg.line) { if (before) { edit(starts[l], starts[l], body + '\n'); cur = firstNb(l); } else { const e = lineEnd(l); edit(e, e, '\n' + body); cur = firstNb(l + 1); } }
    else { const o = before || lineEnd(l) === starts[l] ? cur : cur + 1; edit(o, o, body); cur = clampNormal(o + body.length - 1); }
    want = col(cur); changed();
  }
  function join(times) {
    for (let k = 0; k < times; k++) { const l = lineOf(cur); if (l >= lastLine()) break;
      const e = lineEnd(l); let s = starts[l + 1]; while (s < lineEnd(l + 1) && (text[s] === ' ' || text[s] === '\t')) s++;
      const next = text.slice(s, lineEnd(l + 1)); const sp = !next || /\s$/.test(line(l)) || !line(l) ? '' : (next[0] === ')' ? '' : ' ');
      edit(e, s, sp); cur = e; }
    cur = clampNormal(cur); want = col(cur); changed();
  }

  // ---- the command line: : / ?
  let cmdRange = null;
  function enterCmd(prefix, sp) { mode = 'cmd'; cmd = prefix; cmdRange = sp || null; cmdFrom = cur; msg = ''; status(); }
  function cmdKey(k) {
    const live = cmd[0] === '/' || cmd[0] === '?';
    const back = () => { mode = 'normal'; cmd = ''; if (live) { settleInc(); cur = cmdFrom; want = col(cur); hl = null; place(); } status(); };
    if (k === '<Esc>' || k === '<C-[>' || k === '<C-c>') { back(); return; }
    if (k === '<BS>') { if (cmd.length <= 1) { back(); return; } cmd = cmd.slice(0, -1); }
    else if (k === '<C-u>') cmd = cmd[0];
    else if (k === '<CR>') { const c = cmd; mode = 'normal'; cmd = '';
      if (c[0] === ':') ex(c.slice(1)); else { settleInc(); cur = cmdFrom; find(c[0] === '?', c.slice(1)); hl = lastSearch ? { re: lastSearch.re, src: lastSearch.src } : null; hilite(); }
      status(); return; }
    else if (k.length === 1) cmd += k;
    else return;
    if (live) { clearTimeout(incTimer); incTimer = setTimeout(() => { incTimer = 0; incsearch(); status(); }, INC_DELAY); } status();
  }
  // the search as it is typed: the view goes to the first match, every match
  // lit; it runs a beat after the last key, not on each, so a flurry of keys
  // costs one search and one lighting, not one per key (the page froze)
  const INC_DELAY = 150; let incTimer = 0;
  const settleInc = () => { clearTimeout(incTimer); incTimer = 0; };
  function incsearch() {
    const src = cmd.slice(1), re = src && compile(src), m0 = msg;
    hl = re instanceof RegExp ? { re, src } : null;
    const r = hl && search(cmdFrom, cmd[0] === '?', re); msg = m0;
    cur = r ? clampNormal(r.o) : cmdFrom; want = col(cur); place();
  }
  const compile = (src, extra) => { try { return new RegExp(src, 'g' + (/[A-Z]/.test(src) ? '' : 'i') + (extra || '')); } catch (e) { return e; } };
  const regex = (src, extra) => { const r = compile(src, extra); if (r instanceof RegExp) return r; say('E: ' + r.message); return null; };
  function find(back, src) {
    if (src) { const re = regex(src); if (!re) return; lastSearch = { re, back, src }; }
    if (!lastSearch) return;
    const r = search(cur, lastSearch.back, lastSearch.re); if (!r) { say('E486: Pattern not found: ' + lastSearch.src); return; }
    if (mode === 'normal') { cur = clampNormal(r.o); want = col(cur); } place();
  }
  const lineRange = (spec) => {
    const one = (s) => { s = s.trim(); if (s === '.' || s === '') return lineOf(cur); if (s === '$') return lastLine(); if (s === "'<") return cmdRange ? (cmdRange.lw ? cmdRange.la : lineOf(cmdRange.a)) : lineOf(cur);
      if (s === "'>") return cmdRange ? (cmdRange.lw ? cmdRange.lb : lineOf(Math.max(cmdRange.a, cmdRange.b - 1))) : lineOf(cur);
      const m = s.match(/^(\.|\$|\d+)?([+-]\d+)?$/); if (!m) return null; let b = m[1] === '$' ? lastLine() : m[1] === '.' || !m[1] ? lineOf(cur) : +m[1] - 1; if (m[2]) b += +m[2]; return Math.max(0, Math.min(lastLine(), b)); };
    if (spec === '%') return [0, lastLine()];
    const parts = spec.split(','); if (parts.length === 1) { const a = one(parts[0]); return a === null ? null : [a, a]; }
    const a = one(parts[0]), b = one(parts[1]); return a === null || b === null ? null : [Math.min(a, b), Math.max(a, b)];
  };
  // :w posts the buffer with what the page loaded, and the server refuses
  // (409) if the file holds something else by now; :w! (force) writes over it
  async function write(then, force) {
    const now = text + (eol ? '\n' : '');
    say('writing…');
    let o; try { const r = await fetch(root.dataset.save, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ path, was: savedRaw, now, force: !!force }) }); o = await r.json(); }
    catch (x) { say('E: write failed: ' + x.message); return; }
    if (!o.ok) { say('E: ' + (o.reason || 'not written') + (o.text !== undefined ? ' · :e! to re-read it, :w! to write over it' : '')); return; }
    savedRaw = now; say('"' + path.split('/').pop() + '" ' + starts.length + 'L, ' + new TextEncoder().encode(now).length + 'B written'); if (then) then();
  }
  const leaveTo = () => { window.onbeforeunload = null; location.href = path; };
  // the B side (the L4's rejects.GENESIS.txt, and from there GENESIS.txt):
  // ⌘↩ in visual mode cuts the selection (to the register too) and
  // appends it to the other side on the server, a block of its own; the
  // cut is in the buffer's undo, the append is done. Backspace in normal
  // mode shows the B side over the page, read fresh from the server, in
  // a plain textbox (readable, scrollable, copyable; Escape, Backspace or
  // a click beside it closes it, the keys back to the buffer); on the B
  // side's own page it goes to the file's, writing first if the buffer
  // is modified (a write refused keeps the page)
  async function reject(s) {
    const name = bside.split('/').pop(); say('→ ' + name + '…');
    let o; try { const r = await fetch(root.dataset.save, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ path: bside, append: s }) }); o = await r.json(); }
    catch (x) { say('E: ' + name + ': ' + x.message + ' · the text is in the register'); return; }
    if (!o.ok) { say('E: ' + name + ': ' + (o.reason || 'not appended') + ' · the text is in the register'); return; }
    say(o.lines + (o.lines === 1 ? ' line → ' : ' lines → ') + name);
  }
  const flip = () => { const go = () => { window.onbeforeunload = null; location.href = location.pathname.replace(/[^/]*$/, bside.split('/').pop()); }; if (modified()) write(go); else go(); };
  const sideBox = document.getElementById('vside'), sideText = sideBox && sideBox.querySelector('textarea'), sideWhere = sideBox && sideBox.querySelector('.where');
  const sideOpen = () => !!(sideBox && !sideBox.hidden);
  async function showSide() {
    if (!sideBox) return;
    const name = bside.split('/').pop();
    sideWhere.textContent = name + ' …'; sideText.value = ''; sideBox.hidden = false; sideText.focus({ preventScroll: true });
    let t; try { const r = await fetch(bside, { cache: 'no-store' }); if (r.status === 404) t = ''; else if (!r.ok) throw new Error('HTTP ' + r.status); else t = await r.text(); }
    catch (x) { sideWhere.textContent = name + ': ' + x.message; return; }
    if (sideBox.hidden) return;
    sideText.value = t; const n = t.replace(/\n$/, '').split('\n').length;
    sideWhere.textContent = name + ' · ' + (t.trim() ? n + (n === 1 ? ' line' : ' lines') : 'empty');
  }
  const hideSide = () => { if (!sideBox) return; sideBox.hidden = true; ta.focus({ preventScroll: true }); };
  if (sideBox) {
    sideText.addEventListener('keydown', (e) => { if (e.key === 'Escape' || e.key === 'Backspace') { e.preventDefault(); hideSide(); } });
    sideBox.addEventListener('click', (e) => { if (e.target !== sideText) hideSide(); });
  }
  function ex(c) {
    c = c.trim(); let m;
    if ((m = c.match(/^(%|'<,'>|[\d.$+\-,]*)s([^A-Za-z0-9\s])(.*)$/))) {
      const r = lineRange(m[1] || '.'); if (!r) { say('E: bad range'); return; }
      const d = m[2], rest = m[3]; const parts = []; let acc = '', escd = false;
      for (const ch of rest) { if (escd) { acc += ch; escd = false; } else if (ch === '\\') { acc += ch; escd = true; } else if (ch === d) { parts.push(acc); acc = ''; } else acc += ch; } parts.push(acc);
      const [pat, rep = '', flags = ''] = parts; if (!pat) { say('E: empty pattern'); return; }
      const re = regex(pat); if (!re) return; const all = flags.includes('g');
      const reI = flags.includes('i') && !re.flags.includes('i') ? new RegExp(re.source, re.flags + 'i') : re, reNoG = new RegExp(reI.source, reI.flags.replace('g', ''));
      const jsrep = rep.replace(/\\(\d)/g, '$$$1').replace(/(^|[^\\])&/g, '$1$$&').replace(/\\&/g, '&');
      snap(); let count = 0, lines = 0;
      for (let l = r[0]; l <= r[1]; l++) { const s = line(l); const k = all ? (s.match(reI) || []).length : (reNoG.test(s) ? 1 : 0);
        if (k) { count += k; lines++; edit(starts[l], lineEnd(l), s.replace(all ? reI : reNoG, jsrep)); } }
      if (!count) { undos.pop(); say('E486: Pattern not found: ' + pat); return; }
      cur = firstNb(r[1]); want = col(cur); changed(); say(count > 1 || lines > 1 ? count + ' substitutions on ' + lines + ' lines' : ''); return;
    }
    if ((m = c.match(/^(\d+)$/))) { cur = firstNb(Math.max(0, Math.min(lastLine(), +m[1] - 1))); want = col(cur); place(); return; }
    if (c === '$') { cur = firstNb(lastLine()); place(); return; }
    switch (c) {
      case 'w': write(); return;
      case 'w!': write(undefined, true); return;
      case 'wq': case 'x': write(leaveTo); return;
      case 'wq!': write(leaveTo, true); return;
      case 'q': if (modified()) { say('E37: No write since last change (add ! to override)'); return; } leaveTo(); return;
      case 'q!': leaveTo(); return;
      case 'e': if (modified()) { say('E37: No write since last change (add ! to override)'); return; } window.onbeforeunload = null; location.reload(); return;
      case 'e!': window.onbeforeunload = null; location.reload(); return;
      case 'noh': case 'nohlsearch': hl = null; hilite(); return;
      case 'set tw?': case 'set textwidth?': say('  textwidth=' + tw); return;
      case 'help': say('genesis.js: motions, operators d c y gq, objects, v V, u ^R ., / n *, :w ,w :q :s :N :noh :set tw=, Space exonormal: wasd jk Space n Tab Shift+1-9 marks 1-9'); return;
    }
    if ((m = c.match(/^set\s+(tw|textwidth)=(\d+)$/))) { tw = +m[2]; rule(); say('  textwidth=' + tw); return; }
    if (c === '') return;
    say('E492: Not an editor command: ' + c);
  }

  // ---- the keyboard
  const NAMES = { Escape: '<Esc>', Enter: '<CR>', Backspace: '<BS>', Tab: '<Tab>', Delete: '<Del>', ArrowLeft: '<Left>', ArrowRight: '<Right>', ArrowUp: '<Up>', ArrowDown: '<Down>', Home: '<Home>', End: '<End>', PageUp: '<PageUp>', PageDown: '<PageDown>' };
  const nameOf = (e) => { const k = e.key; if (NAMES[k]) return k === 'Tab' && e.shiftKey ? '<S-Tab>' : k === 'Enter' && e.metaKey ? '<D-CR>' : NAMES[k]; if (k.length !== 1) return null;
    if (e.ctrlKey) return '<C-' + k.toLowerCase() + '>'; if (e.metaKey) return '<D-' + k.toLowerCase() + '>'; return k; };
  const CTRL = new Set(['<C-r>', '<C-d>', '<C-u>', '<C-f>', '<C-b>', '<C-e>', '<C-y>', '<C-[>', '<C-c>']);
  // the page's player (the L4's flash readers'), when open, has the keys
  const busy = () => !!(window.genesis && window.genesis.flash && window.genesis.flash.play);
  ta.addEventListener('keydown', (e) => {
    if (e.isComposing || e.keyCode === 229 || busy()) return;
    if (sideOpen()) { if (e.key === 'Escape' || e.key === 'Backspace') hideSide(); e.preventDefault(); return; }
    if (mode === 'exo') { exoKey(e); return; }
    const k = nameOf(e); if (!k) return;
    if (k === '<D-s>') { e.preventDefault(); ex('w'); return; }
    if (k === '<D-CR>') { if (bside && (mode === 'visual' || mode === 'vline')) { e.preventDefault(); feed(k); } return; }
    if (k.startsWith('<D-')) return;
    if (mode === 'insert') {
      if (k.length === 1 && !e.ctrlKey && !e.altKey) { e.preventDefault(); typed(k); return; }
      if (k.length === 1) return;
      if (insertKey(k)) e.preventDefault(); return;
    }
    if (k.length === 1 && e.altKey) return;
    if (mode === 'cmd') { e.preventDefault(); cmdKey(k); return; }
    if (k.startsWith('<C-') && !CTRL.has(k)) return;
    e.preventDefault(); feed(k);
  });
  ta.addEventListener('keyup', exoUp); addEventListener('blur', exoDrop);
  wrap.addEventListener('keydown', (e) => { if (mode === 'exo' && !busy() && !sideOpen()) exoKey(e); }); wrap.addEventListener('keyup', exoUp); wrap.addEventListener('blur', exoDrop);
  // an extension can eat Escape and blur the box instead (vimium does): a blur
  // that leaves nothing focused while the page keeps focus is read as that Escape
  let pressed = 0; document.addEventListener('pointerdown', () => { pressed = Date.now(); }, true);
  ta.addEventListener('blur', () => setTimeout(() => {
    if (!document.hasFocus() || document.activeElement !== document.body || Date.now() - pressed < 500) return;
    if (mode === 'insert') leave(); else if (mode === 'cmd') cmdKey('<Esc>'); else if (mode === 'exo') exoDrop(); else feed('<C-c>'); ta.focus({ preventScroll: true }); }, 0));
  // what the textbox catches on its own: composed text, dead keys, a paste
  const drain = () => { const v = ta.value; if (!v) return; ta.value = ''; if (busy()) return;
    if (mode === 'insert') typed(v); else if (mode === 'normal') { reg = { text: v.endsWith('\n') ? v.slice(0, -1) : v, line: v.endsWith('\n') }; put(false, 1); } };
  ta.addEventListener('input', (e) => { if (e.isComposing) return; drain(); });
  ta.addEventListener('compositionend', () => setTimeout(drain, 0));
  // a click places the cursor; a drag still selects, for copying
  root.addEventListener('click', (e) => {
    const s = getSelection(); if (s && !s.isCollapsed) return;
    const p = document.caretPositionFromPoint ? document.caretPositionFromPoint(e.clientX, e.clientY) : (document.caretRangeFromPoint && document.caretRangeFromPoint(e.clientX, e.clientY));
    const node = p && (p.offsetNode || p.startContainer), off = p && (p.offset !== undefined ? p.offset : p.startOffset);
    const el = node && (node.nodeType === 1 ? node : node.parentElement).closest('.l'); const l = el ? lineEl.indexOf(el) : -1;
    if (l >= 0) { let c = 0; const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, { acceptNode: (n) => n.parentElement.closest('.g') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
      let n; while ((n = w.nextNode())) { if (n === node) { c += off; break; } c += n.data.length; }
      if (node.nodeType === 1) c = line(l).length;
      if (mode === 'exo') { exo.x = c; exo.y = l; exo.vx = exo.vy = 0; } else { cur = mode === 'insert' ? at(l, c) : clampNormal(at(l, c)); want = col(cur); } place(); }
    (mode === 'exo' ? wrap : ta).focus({ preventScroll: true });
  });
  document.addEventListener('click', (e) => { if (!e.target.closest('a, input, textarea, button')) (mode === 'exo' ? wrap : ta).focus({ preventScroll: true }); });
  window.addEventListener('resize', () => { measure(); place(); });
  window.onbeforeunload = (e) => { if (modified()) { e.preventDefault(); e.returnValue = ''; } };

  render(); measure(); cur = clampNormal(0); place(); ta.focus({ preventScroll: true });
  // the font arrives after the first layout: measure again in it
  if (document.fonts) { const fit = () => { measure(); place(); }; document.fonts.ready.then(fit); document.fonts.addEventListener('loadingdone', fit); }
  // a handle for scripts: send('dwihello<Esc>') types as vim reads it
  const KEYS = { '<Esc>': 'Escape', '<CR>': 'Enter', '<BS>': 'Backspace', '<Tab>': 'Tab', '<Del>': 'Delete', '<Left>': 'ArrowLeft', '<Right>': 'ArrowRight', '<Up>': 'ArrowUp', '<Down>': 'ArrowDown', '<PageDown>': 'PageDown', '<PageUp>': 'PageUp' };
  window.vim = { get text() { return text; }, get cur() { return cur; }, get line() { return lineOf(cur); }, get mode() { return mode; }, get reg() { return reg; }, get msg() { return msg; }, get zoom() { return zoom; }, get exo() { return exo && { x: exo.x, y: exo.y, vx: exo.vx, vy: exo.vy, dir: exo.dir, held: [...exo.held] }; }, tick: (dt) => { if (exo) exoTick(dt); }, say,
    send: (s) => { const toks = s.match(/<[^>]+>|[^]/g) || []; for (const t of toks) { let m;
      if ((m = t.match(/^<C-(.)>$/))) ta.dispatchEvent(new KeyboardEvent('keydown', { key: m[1], ctrlKey: true, cancelable: true }));
      else if ((m = t.match(/^<S-(.+)>$/))) ta.dispatchEvent(new KeyboardEvent('keydown', { key: KEYS['<' + m[1] + '>'] || m[1], shiftKey: true, cancelable: true }));
      else if ((m = t.match(/^<D-(.+)>$/))) ta.dispatchEvent(new KeyboardEvent('keydown', { key: KEYS['<' + m[1] + '>'] || m[1], metaKey: true, cancelable: true }));
      else ta.dispatchEvent(new KeyboardEvent('keydown', { key: KEYS[t] || t, cancelable: true })); } } };
})();`;

module.exports = { conscious, surface, save };
