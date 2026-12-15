/* @ds-bundle: {"format":4,"namespace":"World","components":[{"name":"Button"},{"name":"FloatButton"},{"name":"RidePill"},{"name":"CloseButton"},{"name":"NavBar"},{"name":"Segmented"},{"name":"Chip"},{"name":"Stamp"},{"name":"Panel"},{"name":"Card"},{"name":"Stat"},{"name":"Dialog"},{"name":"Timeline"},{"name":"Accordion"},{"name":"GalleryTile"},{"name":"AboutHeader"},{"name":"Field"},{"name":"Toggle"},{"name":"Slider"},{"name":"Swatch"},{"name":"AskBox"},{"name":"NameTag"},{"name":"MapPin"},{"name":"SpeechBubble"},{"name":"Postcard"},{"name":"PassportCell"},{"name":"Meter"},{"name":"RideCard"},{"name":"LoadingChip"}]} */
(function () {
  'use strict';
  var W = {};
  function h() { var R = window.React; return R.createElement.apply(R, arguments); }
  function cx() { return Array.prototype.filter.call(arguments, Boolean).join(' '); }
  function rest(p, keys) { var o = {}; for (var k in p) { if (Object.prototype.hasOwnProperty.call(p, k) && keys.indexOf(k) < 0) o[k] = p[k]; } return o; }
  function useState(v) { return window.React.useState(v); }

  /* Actions */
  W.Button = function Button(p) {
    var v = p.variant || 'soft', s = p.size || 'md', tag = p.href ? 'a' : 'button';
    var a = rest(p, ['variant', 'size', 'className', 'children']);
    if (!p.href) a.type = p.type || 'button';
    a.className = cx('w-btn', 'w-btn--' + v, s !== 'md' && 'w-btn--' + s, p.className);
    return h(tag, a, p.children);
  };
  W.FloatButton = function FloatButton(p) {
    var a = rest(p, ['badge', 'count', 'className', 'children']);
    a.type = 'button';
    if (p.badge != null) {
      a.className = cx('w-float', 'w-float--wide', p.className);
      return h('button', a, h('span', { className: 'w-float__badge', 'aria-hidden': 'true' }, p.badge), h('span', { className: 'w-float__count' }, p.count));
    }
    a.className = cx('w-float', p.className);
    return h('button', a, p.children);
  };
  W.RidePill = function RidePill(p) {
    var a = rest(p, ['span', 'className', 'children']);
    a.type = 'button'; a.className = cx('w-ride-pill', p.className);
    return h('button', a,
      h('svg', { width: 12, height: 14, viewBox: '0 0 12 14', fill: 'currentColor', 'aria-hidden': 'true' }, h('path', { d: 'M1 1l10 6-10 6z' })),
      h('span', null, p.children),
      p.span ? h('span', { className: 'w-ride-pill__span' }, p.span) : null);
  };
  W.CloseButton = function CloseButton(p) {
    var s = p.size || 'md', a = rest(p, ['size', 'className']);
    a.type = 'button'; a['aria-label'] = p['aria-label'] || 'Close';
    a.className = cx('w-close', s !== 'md' && 'w-close--' + s, p.className);
    return h('button', a, '×');
  };

  /* Navigation */
  W.NavBar = function NavBar(p) {
    return h('nav', { className: cx('w-nav', p.className), 'aria-label': p.label || 'Main' },
      (p.items || []).map(function (it, i) {
        var cls = it.icon ? 'w-nav__icon' : 'w-nav__item';
        if (it.href) return h('a', { key: i, className: cls, href: it.href, target: it.target, rel: it.target ? 'noopener' : undefined }, it.label);
        return h('button', { key: i, type: 'button', className: cls, onClick: it.onClick, 'aria-label': it.icon ? it.ariaLabel : undefined, title: it.icon ? it.ariaLabel : undefined }, it.label);
      }));
  };
  W.Segmented = function Segmented(p) {
    return h('div', { role: 'group', 'aria-label': p.label, className: cx('w-seg', p.inset && 'w-seg--inset', p.className) },
      (p.options || []).map(function (o) {
        var v = typeof o === 'string' ? o : o.value, l = typeof o === 'string' ? o : (o.label || o.value), on = v === p.value;
        return h('button', { key: v, type: 'button', 'aria-pressed': on, className: cx('w-seg__opt', on && 'is-on', on && o.tone === 'coral' && 'is-coral'), onClick: function () { p.onChange && p.onChange(v); } }, l);
      }));
  };

  /* Labels */
  W.Chip = function Chip(p) {
    var t = p.tone || 'sand', tag = p.href ? 'a' : (p.onClick ? 'button' : 'span');
    var a = rest(p, ['tone', 'className', 'children', 'selected']);
    if (tag === 'button') a.type = 'button';
    if (t === 'choice') a['aria-pressed'] = !!p.selected;
    a.className = cx('w-chip', t !== 'sand' && 'w-chip--' + t, p.selected && 'is-on', p.className);
    return h(tag, a, t === 'gain' ? '+ ' : null, p.children);
  };
  W.Stamp = function Stamp(p) { return h('span', { className: cx('w-stamp', p.className) }, p.children); };
  W.Postmark = function Postmark(p) { return h('span', { className: cx('w-postmark', p.className) }, p.children); };
  W.Postage = function Postage(p) { return h('span', { className: cx('w-postage', p.className) }, p.children); };

  /* Surfaces */
  W.Panel = function Panel(p) {
    return h('aside', { className: cx('w-panel', p.className), style: p.style, 'aria-label': p.title },
      h('div', { className: 'w-panel__head' }, h('span', { className: 'w-panel__kicker' }, p.kicker), p.onClose ? h(W.CloseButton, { onClick: p.onClose }) : null),
      p.title ? h('h2', { className: 'w-panel__title' }, p.title) : null,
      p.lede ? h('p', { className: 'w-panel__lede' }, p.lede) : null,
      p.children);
  };
  W.Sheet = function Sheet(p) {
    return h('div', { className: cx('w-sheet', p.className), role: 'dialog', 'aria-label': p.title },
      h('div', { className: 'w-sheet__head' }, h('span', null, p.title), p.onClose ? h(W.CloseButton, { size: 'sm', onClick: p.onClose }) : null),
      p.children);
  };
  W.Card = function Card(p) {
    return h('div', { className: cx('w-card', p.className) },
      (p.title || p.num || p.meta) ? h('div', { className: 'w-card__head' },
        h('span', { className: 'w-card__lead' }, p.num ? h('span', { className: 'w-card__num' }, p.num) : null, h('span', { className: cx('w-card__title', p.small && 'w-card__title--sm') }, p.title)),
        p.meta ? h('span', { className: 'w-card__meta' }, p.meta) : null) : null,
      p.text ? h('span', { className: 'w-card__text' }, p.text) : null,
      p.children);
  };
  W.Stat = function Stat(p) { return h('div', { className: 'w-stat' }, h('span', { className: 'w-stat__value' }, p.value), h('span', { className: 'w-stat__label' }, p.label)); };
  W.StatGrid = function StatGrid(p) { return h('div', { className: 'w-stats' }, (p.stats || []).map(function (s, i) { return h(W.Stat, { key: i, value: s.value, label: s.label }); })); };
  W.Dialog = function Dialog(p) {
    if (p.open === false) return null;
    return h('div', { className: cx('w-scrim', p.strong && 'w-scrim--strong'), onClick: p.onClose, style: p.style },
      h('div', { className: cx('w-dialog', p.wide && 'w-dialog--setup'), role: 'dialog', 'aria-modal': 'true', 'aria-label': p.title, onClick: function (e) { e.stopPropagation(); } },
        p.title ? h('h2', { className: 'w-dialog__title' }, p.title) : null,
        p.children));
  };

  /* Story */
  W.Timeline = function Timeline(p) {
    return h('div', { className: 'w-timeline' }, (p.chapters || []).map(function (c, i) {
      return h('div', { key: i, className: 'w-chapter' },
        h('div', { className: 'w-chapter__rail' }, h('span', { className: 'w-chapter__dot' }), h('span', { className: 'w-chapter__line' })),
        h('div', { className: 'w-chapter__body' },
          h('span', { className: 'w-chapter__when' }, c.when),
          h('span', { className: 'w-chapter__title' }, c.title),
          c.text ? h('span', { className: 'w-chapter__text' }, c.text) : null,
          c.gain ? h(W.Chip, { tone: 'gain' }, c.gain) : null,
          c.chips && c.chips.length ? h('div', { className: 'w-chips' }, c.chips.map(function (x, k) { return h(W.Chip, { key: k, onClick: x.onClick || function () {} }, x.label || x); })) : null));
    }));
  };
  W.Accordion = function Accordion(p) {
    var st = useState({}), open = st[0], setOpen = st[1];
    return h('div', { className: 'w-list' }, (p.items || []).map(function (it, i) {
      var on = !!open[i] && !!it.desc, num = it.num || (i < 9 ? '0' : '') + (i + 1);
      return h('div', { key: i, className: 'w-list__row' },
        h('button', { type: 'button', className: 'w-list__head', 'aria-expanded': it.desc ? on : undefined, style: it.desc ? null : { cursor: 'default' }, onClick: function () { if (it.desc) { var n = Object.assign({}, open); n[i] = !n[i]; setOpen(n); } } },
          h('span', { className: 'w-list__num' }, num), h('span', { className: 'w-list__name' }, it.name), h('span', { className: 'w-list__mark', 'aria-hidden': 'true' }, it.desc ? (on ? '−' : '+') : '')),
        on ? h('p', { className: 'w-list__desc' }, it.desc) : null);
    }));
  };
  W.GalleryTile = function GalleryTile(p) {
    var tag = p.href ? 'a' : 'button', a = { className: cx('w-tile', p.className) };
    if (p.href) { a.href = p.href; a.target = '_blank'; a.rel = 'noopener'; } else { a.type = 'button'; a.onClick = p.onClick; }
    return h(tag, a, h('img', { className: 'w-tile__img', src: p.src, alt: p.alt || '', loading: 'lazy' }), h('span', { className: 'w-tile__title' }, p.title), p.sub ? h('span', { className: 'w-tile__sub' }, p.sub) : null);
  };
  W.Screenshot = function Screenshot(p) { return h('figure', { className: 'w-shot' }, h('img', { src: p.src, alt: p.caption || '', loading: 'lazy' }), p.caption ? h('figcaption', null, p.caption) : null); };
  W.AboutHeader = function AboutHeader(p) {
    return h('div', { className: 'w-about' },
      h('div', { className: 'w-avatar' }, p.photo ? h('img', { src: p.photo, alt: p.name || '' }) : null),
      h('div', { className: 'w-about__text' }, h('span', { className: 'w-about__hi' }, p.greeting), h('span', { className: 'w-about__role' }, p.role)));
  };

  /* Inputs */
  W.Field = function Field(p) {
    var a = rest(p, ['label', 'as', 'options', 'className']), el;
    a.className = 'w-input';
    if (p.as === 'textarea') el = h('textarea', a);
    else if (p.as === 'select') el = h('select', a, (p.options || []).map(function (o) { var v = typeof o === 'string' ? o : o.value; return h('option', { key: v, value: v }, typeof o === 'string' ? o : o.label); }));
    else el = h('input', a);
    return h('label', { className: cx('w-field', p.className) }, h('span', { className: 'w-field__label' }, p.label), el);
  };
  W.Toggle = function Toggle(p) {
    return h('button', { type: 'button', className: 'w-toggle', 'aria-pressed': !!p.on, onClick: function () { p.onChange && p.onChange(!p.on); } },
      h('span', { className: 'w-toggle__text' }, h('span', { className: 'w-toggle__label' }, p.label), p.sub ? h('span', { className: 'w-toggle__sub' }, p.sub) : null),
      h('span', { className: 'w-switch', 'aria-hidden': 'true' }));
  };
  W.Slider = function Slider(p) {
    var a = rest(p, ['label', 'suffix']);
    a.type = 'range'; a.min = p.min != null ? p.min : 0; a.max = p.max != null ? p.max : 100;
    return h('label', { className: 'w-slider' }, h('span', { className: 'w-slider__label' }, p.label, h('span', { className: 'w-slider__value' }, String(p.value) + (p.suffix != null ? p.suffix : '%'))), h('input', a));
  };
  W.Swatch = function Swatch(p) { return h('button', { type: 'button', className: cx('w-swatch', p.selected && 'is-on'), style: { background: p.color }, 'aria-label': p['aria-label'] || 'Pick this colour', 'aria-pressed': !!p.selected, onClick: p.onClick }); };
  W.AskBox = function AskBox(p) {
    var st = useState(''), text = st[0], setText = st[1];
    function send(q) { var v = (q != null ? q : text).trim(); if (!v || p.busy) return; p.onSend && p.onSend(v); setText(''); }
    var msgs = (p.messages || []).map(function (m, i) { return h('div', { key: i, className: cx('w-msg', m.me && 'w-msg--me') }, h('span', null, m.text)); });
    if (p.busy) msgs.push(h('div', { key: 'busy', className: 'w-msg w-msg--thinking' }, h('span', null, 'Thinking…')));
    return h('div', { className: 'w-stack' },
      p.suggestions && p.suggestions.length ? h('div', { className: 'w-chips' }, p.suggestions.map(function (q, i) { return h(W.Chip, { key: i, tone: 'ask', onClick: function () { send(q); } }, q); })) : null,
      h('div', { className: 'w-thread' }, msgs),
      h('div', { className: 'w-askbar' },
        h('input', { className: 'w-input', value: text, placeholder: p.placeholder || 'Ask about my work', 'aria-label': 'Your question', onChange: function (e) { setText(e.target.value); }, onKeyDown: function (e) { if (e.key === 'Enter') { e.preventDefault(); send(); } } }),
        h('button', { type: 'button', className: 'w-btn w-btn--primary', disabled: p.busy || !text.trim(), onClick: function () { send(); } }, 'Send')));
  };

  /* World */
  W.NameTag = function NameTag(p) {
    return h('div', { className: 'w-nametag' }, h('span', { className: 'w-nametag__name' }, p.name),
      h('span', { className: 'w-nametag__line' }, h('span', { style: { whiteSpace: 'nowrap' } }, p.city), (p.highlights || []).map(function (x, i) { return h('span', { key: i, className: 'w-nametag__hi' }, x); })));
  };
  W.MapPin = function MapPin(p) {
    var big = p.size === 'lg';
    var pin = p.kind === 'postcard'
      ? h('span', { className: cx('w-card-marker', p.stamped && 'is-stamped') }, h('i'), h('b'), h('b'))
      : h('span', { className: cx('w-pin', p.stamped && 'w-pin--stamped', big && 'w-pin--lg') }, h('span', null, p.glyph));
    if (big) return pin;
    return h('div', { className: 'w-pin-wrap' },
      p.label ? h('span', { className: 'w-pin-label' }, p.label, p.hint ? h('span', null, p.hint) : null) : null,
      h('button', { type: 'button', className: 'w-pin-btn', 'aria-label': p['aria-label'] || ('Open ' + (p.label || 'pin')), onClick: p.onClick }, pin));
  };
  W.SpeechBubble = function SpeechBubble(p) { return h('span', { className: 'w-bubble' }, p.children); };
  W.Postcard = function Postcard(p) {
    if (p.side === 'back') {
      return h('div', { className: 'w-postcard w-postcard--back' },
        h('p', { className: cx('w-postcard__story', !p.story && 'is-placeholder') }, p.story || ('Your story about ' + (p.city || 'this place') + ' goes here.')),
        h('div', { className: 'w-postcard__side' },
          h('div', { className: 'w-postcard__marks' }, h(W.Postmark, null, p.postmark), h(W.Postage, null, p.glyph)),
          h('div', { className: 'w-postcard__lines' }, h('span', { className: 'w-postcard__line' }, p.to || 'To: you'), h('span', { className: 'w-postcard__line' }, p.from))));
    }
    return h('div', { className: 'w-postcard' }, h('div', { className: 'w-postcard__photo' }, p.photo ? h('img', { src: p.photo, alt: p.alt || '' }) : null,
      h('span', { className: 'w-greet' }, h('span', { className: 'w-greet__from' }, 'Greetings from'), h('span', { className: 'w-greet__city' }, p.city))));
  };
  W.PassportCell = function PassportCell(p) {
    return h('button', { type: 'button', className: cx('w-cell', p.stamped && 'is-stamped'), onClick: p.onClick },
      h('span', { className: 'w-cell__top' }, h('span', null, p.code), h('span', null, p.city)),
      h('span', { className: 'w-cell__title' }, p.stamped ? p.title : '?'),
      h('span', { className: 'w-cell__sub' }, p.stamped ? p.sub : ''));
  };
  W.Meter = function Meter(p) {
    var n = p.total || 0, d = p.done || 0;
    if (p.variant === 'dots') return h('div', { className: 'w-dots', 'aria-hidden': 'true' }, Array.from({ length: n }, function (_, i) { return h('span', { key: i, className: i < d ? 'is-done' : (i === d && p.current ? 'is-current' : '') }); }));
    return h('div', { className: 'w-meter', role: 'img', 'aria-label': d + ' of ' + n }, Array.from({ length: n }, function (_, i) { return h('span', { key: i, className: i < d ? 'is-on' : '' }); }));
  };
  W.RideCard = function RideCard(p) {
    return h('div', { className: 'w-ridecard' },
      h('div', { className: 'w-ridecard__head' }, h('span', { className: 'w-ridecard__year' }, p.year),
        h('span', { className: 'w-ridecard__what' }, h('span', { className: 'w-ridecard__title' }, p.title), p.sub ? h('span', { className: 'w-ridecard__sub' }, p.sub) : null)),
      p.onClose ? h(W.CloseButton, { size: 'lg', 'aria-label': 'End the ride', onClick: p.onClose }) : null,
      p.lede ? h('p', { className: 'w-ridecard__lede' }, p.lede) : null,
      h(W.Meter, { variant: 'dots', total: p.total, done: p.done, current: true }),
      p.children ? h('div', { className: 'w-row' }, p.children) : null);
  };
  W.LoadingChip = function LoadingChip(p) { return h('div', { className: 'w-loading', role: 'status' }, p.children || 'Building the islands', p.progress != null ? h('span', null, p.progress) : null); };

  var g = window;
  g.World = Object.assign(g.World || {}, W);
})();
