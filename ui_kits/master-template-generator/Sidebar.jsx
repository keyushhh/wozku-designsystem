/* Master Template Generator — sidebar. Grouped slide nav with hover row
   actions, Source Material upload, Generate + Share. Exposes window.WozkuKit.Sidebar. */
(function () {
  const NS = window.WozkuDesignSystem_e71b95;
  const { Button, IconButton, UploadZone } = NS;
  const h = React.createElement;

  function groupBy(slides) {
    const out = [];
    slides.forEach((s) => {
      const last = out[out.length - 1];
      if (last && last.label === s.group) last.slides.push(s);
      else out.push({ label: s.group, slides: [s] });
    });
    return out;
  }

  function NavRow({ slide, num, active, onNav, onToggleHidden }) {
    const [hover, setHover] = React.useState(false);
    return h('div', {
      onMouseEnter: () => setHover(true), onMouseLeave: () => setHover(false),
      onClick: () => !slide.hidden && onNav(slide.idx),
      style: {
        position: 'relative', display: 'flex', alignItems: 'center',
        background: active ? 'var(--brand-50)' : hover ? 'var(--neutral-100)' : 'transparent',
        cursor: slide.hidden ? 'default' : 'pointer', transition: 'background .15s',
      },
    },
      h('div', { style: { display: 'flex', alignItems: 'baseline', gap: 12, padding: '9px 12px', flex: 1, minWidth: 0 } },
        h('span', { style: { fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.1em', minWidth: 24, color: active ? 'var(--brand-600)' : slide.hidden ? 'var(--neutral-300)' : 'var(--neutral-400)' } }, slide.hidden ? '—' : num),
        h('span', { style: { fontFamily: 'var(--font-sans)', fontSize: 13, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', textDecoration: slide.hidden ? 'line-through' : 'none', fontWeight: active ? 600 : 400, color: active ? 'var(--brand-700)' : slide.hidden ? 'var(--neutral-300)' : hover ? 'var(--neutral-900)' : 'var(--neutral-500)' } }, slide.title)),
      (hover || slide.hidden) && h('div', { onClick: (e) => e.stopPropagation(), style: { position: 'absolute', right: 4, top: '50%', transform: 'translateY(-50%)', display: 'flex', gap: 2, background: active ? 'var(--brand-50)' : 'var(--neutral-100)', paddingLeft: 4 } },
        h(IconButton, { icon: slide.hidden ? 'eye-off' : 'eye', label: slide.hidden ? 'Show' : 'Hide', onClick: () => onToggleHidden(slide.idx) }),
        h(IconButton, { icon: 'plus', label: 'Duplicate' }),
        h(IconButton, { icon: 'trash', tone: 'danger', label: 'Delete' })));
  }

  function Sidebar({ slides, activeIndex, onNav, onToggleHidden, hasDoc, filename, onFile, shareOpen, onToggleShare }) {
    let vis = 0;
    const numbering = slides.map((s) => (s.hidden ? null : String(++vis).padStart(2, '0')));
    return h('aside', { style: { width: 236, flexShrink: 0, background: 'var(--pure-white)', borderRight: '1px solid var(--neutral-150)', display: 'flex', flexDirection: 'column', height: '100%' } },
      h('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '22px 20px 18px', borderBottom: '1px solid var(--neutral-150)' } },
        h('img', { src: '../../assets/logo-black.png', alt: 'Wozku', style: { width: 110, height: 'auto' } })),
      h('div', { style: { flex: 1, overflowY: 'auto', padding: '16px 12px' } },
        groupBy(slides).map((g, gi) => h('div', { key: gi, style: { marginTop: gi === 0 ? 0 : 32 } },
          h('div', { style: { padding: '0 12px', marginBottom: 12, fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.2em', color: 'var(--neutral-400)' } }, g.label),
          h('div', { style: { display: 'flex', flexDirection: 'column', gap: 4 } },
            g.slides.map((s) => h(NavRow, { key: s.idx, slide: s, num: numbering[s.idx], active: s.idx === activeIndex && !s.hidden, onNav, onToggleHidden })))))),
      h('div', { style: { padding: 16, borderTop: '1px solid var(--neutral-150)', display: 'flex', flexDirection: 'column', gap: 20, background: 'color-mix(in srgb, var(--neutral-50) 50%, transparent)' } },
        h('div', { style: { display: 'flex', flexDirection: 'column', gap: 10 } },
          h('div', { style: { fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--neutral-400)' } }, 'Source Material'),
          h(UploadZone, { filename, onFileSelect: onFile })),
        h('div', { style: { display: 'flex', flexDirection: 'column', gap: 8 } },
          h(Button, { variant: 'primary', fullWidth: true, disabled: !hasDoc }, 'Generate Deck'),
          h(Button, { variant: 'secondary', fullWidth: true, iconLeft: 'share', iconRight: 'chevron-down', disabled: !hasDoc, onClick: onToggleShare }, 'Share'),
          shareOpen && hasDoc && h('div', { style: { display: 'flex', flexDirection: 'column', gap: 4, marginTop: 2 } },
            h(Button, { variant: 'outline', size: 'sm', fullWidth: true, iconLeft: 'download', style: { justifyContent: 'flex-start', fontWeight: 600 } }, 'Export PDF'),
            h(Button, { variant: 'outline', size: 'sm', fullWidth: true, iconLeft: 'download', style: { justifyContent: 'flex-start', fontWeight: 600 } }, 'Export PPTX'),
            h(Button, { variant: 'outline', size: 'sm', fullWidth: true, iconLeft: 'link', style: { justifyContent: 'flex-start', fontWeight: 600 } }, 'Copy Share Link')))));
  }

  window.WozkuKit = { Sidebar };
})();
