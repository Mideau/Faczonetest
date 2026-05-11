// FacsZone — shared UI primitives, icons, logo

const { useState, useEffect, useRef, useMemo, useCallback } = React;

/* ============== LOGO ============== */
function FacsZoneIcon({ size = 36 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* Head/circle base */}
      <circle cx="32" cy="34" r="18" fill="#FFFFFF" stroke="#1E3A8A" strokeWidth="2.5" />
      {/* Stethoscope tube */}
      <path d="M44 36 C 48 36, 50 40, 50 44 L 50 50" stroke="#1E3A8A" strokeWidth="2.6" strokeLinecap="round" fill="none" />
      <circle cx="50" cy="52.5" r="2.6" fill="#FFFFFF" stroke="#1E3A8A" strokeWidth="2" />
      {/* Cross */}
      <rect x="28.5" y="24" width="7" height="20" rx="1.4" fill="#10B981" />
      <rect x="22" y="30.5" width="20" height="7" rx="1.4" fill="#10B981" />
      {/* Graduation cap */}
      <path d="M10 18 L 32 9 L 54 18 L 32 27 Z" fill="#1E3A8A" />
      <path d="M20 22 L 20 30 Q 32 35, 44 30 L 44 22" stroke="#1E3A8A" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      {/* Tassel */}
      <path d="M12 19 L 12 27" stroke="#1E3A8A" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="12" cy="28.6" r="1.8" fill="#1E3A8A" />
    </svg>
  );
}

function FacsZoneWordmark({ size = 28 }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <FacsZoneIcon size={size * 1.25} />
      <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: size, letterSpacing: '-0.02em', lineHeight: 1 }}>
        <span style={{ color: '#1E3A8A' }}>Facs</span>
        <span style={{ color: '#10B981' }}>Zone</span>
      </span>
    </div>
  );
}

/* ============== ICONS ============== */
const Icon = {
  arrowRight: (p={}) => <svg width={p.size||16} height={p.size||16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>,
  arrowLeft: (p={}) => <svg width={p.size||16} height={p.size||16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>,
  search: (p={}) => <svg width={p.size||18} height={p.size||18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>,
  download: (p={}) => <svg width={p.size||16} height={p.size||16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>,
  eye: (p={}) => <svg width={p.size||16} height={p.size||16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>,
  check: (p={}) => <svg width={p.size||16} height={p.size||16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="m20 6-11 11-5-5"/></svg>,
  close: (p={}) => <svg width={p.size||18} height={p.size||18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg>,
  filter: (p={}) => <svg width={p.size||16} height={p.size||16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18M6 12h12M10 18h4"/></svg>,
  sparkle: (p={}) => <svg width={p.size||16} height={p.size||16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8"/></svg>,
  book: (p={}) => <svg width={p.size||20} height={p.size||20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5v14ZM4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/></svg>,
  globe: (p={}) => <svg width={p.size||18} height={p.size||18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>,
  zap: (p={}) => <svg width={p.size||16} height={p.size||16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="m13 2-9 13h7l-1 7 9-13h-7l1-7Z"/></svg>,
  wifiOff: (p={}) => <svg width={p.size||16} height={p.size||16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 8.82a15 15 0 0 1 20 0M5 12.86a10 10 0 0 1 14 0M8.5 16.43a5 5 0 0 1 7 0M12 20h.01M2 2l20 20"/></svg>,
  pdf: (p={}) => <svg width={p.size||20} height={p.size||20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/></svg>,
};

/* Subject icons — flat, schematic */
const SubjectIcon = ({ kind, size = 28, color = '#1E3A8A' }) => {
  const s = size;
  switch (kind) {
    case 'bone': return (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <path d="M8 8c-3 0-4 2.5-3 4.5 1 1.5.5 2.5 0 3.5-1 2 0 4 3 4 .5 2 2 3.5 4 3 1-.5 1.5-1.5 2.5-1.5s1.5 1 2.5 1.5c2 .5 3.5-1 4-3 3 0 4-2 3-4-.5-1-1-2 0-3.5 1-2 0-4.5-3-4.5-.5-2-2-3.5-4-3-1 .5-1.5 1.5-2.5 1.5S11 5.5 10 5c-2-.5-3.5 1-4 3Z" stroke={color} strokeWidth="2" strokeLinejoin="round" fill="rgba(30,58,138,.06)"/>
      </svg>
    );
    case 'heart': return (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <path d="M16 27s-9-5.5-9-13a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 7.5-9 13-9 13Z" stroke={color} strokeWidth="2" strokeLinejoin="round" fill="rgba(16,185,129,.08)"/>
        <path d="M7 16h4l2-3 2 6 2-4 2 1h6" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    );
    case 'cells': return (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <circle cx="11" cy="11" r="6" stroke={color} strokeWidth="2" fill="rgba(180,83,9,.08)"/>
        <circle cx="21" cy="20" r="7" stroke={color} strokeWidth="2" fill="rgba(180,83,9,.08)"/>
        <circle cx="11" cy="11" r="1.6" fill={color}/>
        <circle cx="21" cy="20" r="1.8" fill={color}/>
      </svg>
    );
    case 'flask': return (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <path d="M13 4h6M14 4v8l-6 13a2 2 0 0 0 2 3h12a2 2 0 0 0 2-3l-6-13V4" stroke={color} strokeWidth="2" strokeLinejoin="round" fill="rgba(124,58,237,.08)"/>
        <path d="M10 20h12" stroke={color} strokeWidth="2"/>
        <circle cx="14" cy="23" r="1" fill={color}/>
        <circle cx="18" cy="25" r="1.2" fill={color}/>
      </svg>
    );
    case 'pill': return (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <rect x="4" y="11" width="24" height="10" rx="5" stroke={color} strokeWidth="2" fill="rgba(16,185,129,.08)"/>
        <path d="M16 11v10" stroke={color} strokeWidth="2"/>
      </svg>
    );
    case 'micro': return (
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
        <circle cx="16" cy="16" r="11" stroke={color} strokeWidth="2" fill="rgba(30,58,138,.06)"/>
        <path d="M11 14c2-1 4 1 5-1s3 2 5 0" stroke={color} strokeWidth="1.8" strokeLinecap="round" fill="none"/>
        <path d="M10 20c2 1 5-1 6 0s4 1 6-1" stroke={color} strokeWidth="1.8" strokeLinecap="round" fill="none"/>
        <circle cx="11" cy="12" r="1" fill={color}/>
        <circle cx="21" cy="20" r="1" fill={color}/>
      </svg>
    );
    default: return null;
  }
};

/* ============== TYPE BADGE ============== */
function TypeBadge({ type }) {
  const s = window.FZ_DATA.TYPE_STYLES[type] || { bg: '#eee', fg: '#333', dot: '#999' };
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      background: s.bg, color: s.fg,
      padding: '4px 10px 4px 9px', borderRadius: 999,
      fontSize: 12, fontWeight: 600, letterSpacing: '.01em',
    }}>
      <span style={{ width: 6, height: 6, borderRadius: 999, background: s.dot }}></span>
      {type}
    </span>
  );
}

/* ============== BUTTONS ============== */
function Button({ children, variant = 'primary', size = 'md', icon, iconRight, onClick, href, fullWidth, style }) {
  const sizes = {
    sm: { pad: '8px 14px', fz: 13, gap: 6 },
    md: { pad: '12px 20px', fz: 14, gap: 8 },
    lg: { pad: '16px 28px', fz: 16, gap: 10 },
  }[size];
  const variants = {
    primary:  { bg: '#1E3A8A', fg: 'white', bd: '1px solid #1E3A8A', sh: '0 8px 20px -8px rgba(30,58,138,.5)' },
    emerald:  { bg: '#10B981', fg: 'white', bd: '1px solid #10B981', sh: '0 8px 20px -8px rgba(16,185,129,.55)' },
    ghost:    { bg: 'transparent', fg: '#1E3A8A', bd: '1px solid #D8D2C2', sh: 'none' },
    soft:     { bg: 'rgba(30,58,138,.06)', fg: '#1E3A8A', bd: '1px solid rgba(30,58,138,.1)', sh: 'none' },
    dark:     { bg: '#0B1B3D', fg: 'white', bd: '1px solid #0B1B3D', sh: '0 8px 20px -8px rgba(11,27,61,.5)' },
  }[variant];
  const Tag = href ? 'a' : 'button';
  const [hover, setHover] = useState(false);
  return (
    <Tag
      href={href}
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        gap: sizes.gap,
        padding: sizes.pad,
        fontSize: sizes.fz,
        fontWeight: 600,
        background: variants.bg,
        color: variants.fg,
        border: variants.bd,
        borderRadius: 999,
        boxShadow: hover ? variants.sh.replace(/-8px/g,'-4px') : variants.sh,
        transform: hover ? 'translateY(-1px)' : 'translateY(0)',
        transition: 'all .18s ease',
        cursor: 'pointer',
        width: fullWidth ? '100%' : 'auto',
        textDecoration: 'none',
        whiteSpace: 'nowrap',
        ...style,
      }}
    >
      {icon}
      {children}
      {iconRight}
    </Tag>
  );
}

/* ============== TOP NAV ============== */
function TopNav({ route, onNav }) {
  return (
    <header style={{
      position: 'sticky', top: 0, zIndex: 50,
      background: 'rgba(250,248,243,0.78)',
      backdropFilter: 'blur(14px)',
      WebkitBackdropFilter: 'blur(14px)',
      borderBottom: '1px solid rgba(230,225,211,.7)',
    }}>
      <div className="container" style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        height: 72,
      }}>
        <a href="#/" onClick={(e)=>{e.preventDefault(); onNav('/');}} style={{ display: 'flex', alignItems: 'center' }}>
          <FacsZoneWordmark size={22} />
        </a>
        <nav style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          {[
            { id: 'home', label: 'Accueil', path: '/' },
            { id: 'years', label: 'Cours', path: '/annees' },
            { id: 'features', label: 'Fonctionnalités', path: '/#features' },
            { id: 'about', label: 'À propos', path: '/#about' },
          ].map(item => (
            <a key={item.id} href={'#' + item.path}
              onClick={(e)=>{e.preventDefault(); onNav(item.path);}}
              style={{
                padding: '8px 14px', fontSize: 14, fontWeight: 500,
                color: '#3B4A6B', borderRadius: 999,
                transition: 'all .18s ease',
              }}
              onMouseEnter={(e)=>{ e.currentTarget.style.background = 'rgba(30,58,138,.06)'; e.currentTarget.style.color = '#1E3A8A'; }}
              onMouseLeave={(e)=>{ e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#3B4A6B'; }}
            >{item.label}</a>
          ))}
        </nav>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            padding: '8px 12px', borderRadius: 999,
            background: 'transparent', border: '1px solid transparent',
            color: '#3B4A6B', fontSize: 13, fontWeight: 500,
          }}>
            <Icon.globe size={14} /> FR
          </button>
          <Button variant="primary" size="sm" onClick={()=>onNav('/annees')} iconRight={<Icon.arrowRight size={14}/>}>Accéder aux cours</Button>
        </div>
      </div>
    </header>
  );
}

/* ============== BREADCRUMB ============== */
function Crumbs({ items, onNav }) {
  return (
    <nav style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', fontSize: 13, color: '#6B7691', fontWeight: 500 }}>
      {items.map((it, i) => {
        const last = i === items.length - 1;
        return (
          <React.Fragment key={i}>
            {it.path ? (
              <a href={'#' + it.path} onClick={(e)=>{e.preventDefault(); onNav(it.path);}}
                 style={{ color: last ? '#0B1B3D' : '#6B7691', fontWeight: last ? 600 : 500 }}
                 onMouseEnter={(e)=>e.currentTarget.style.color='#1E3A8A'}
                 onMouseLeave={(e)=>e.currentTarget.style.color = last ? '#0B1B3D' : '#6B7691'}
              >{it.label}</a>
            ) : (
              <span style={{ color: last ? '#0B1B3D' : '#6B7691', fontWeight: last ? 600 : 500 }}>{it.label}</span>
            )}
            {!last && <span style={{ color: '#C4BDA9' }}>/</span>}
          </React.Fragment>
        );
      })}
    </nav>
  );
}

/* ============== FOOTER ============== */
function Footer({ onNav }) {
  return (
    <footer style={{
      marginTop: 120,
      borderTop: '1px solid rgba(230,225,211,.7)',
      background: 'linear-gradient(180deg, transparent, rgba(244,239,227,.5))',
    }}>
      <div className="container" style={{ padding: '64px 32px 40px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 48 }}>
          <div>
            <FacsZoneWordmark size={22} />
            <p style={{ marginTop: 18, color: '#3B4A6B', fontSize: 14, lineHeight: 1.6, maxWidth: 320 }}>
              La bibliothèque numérique pensée pour les étudiants en médecine d'Afrique de l'Ouest. Apprendre, partout, simplement.
            </p>
            <div style={{ display: 'flex', gap: 8, marginTop: 18 }}>
              <span style={{ padding: '4px 10px', borderRadius: 999, background: 'rgba(16,185,129,.12)', color: '#047857', fontSize: 12, fontWeight: 600 }}>🇸🇳 Sénégal</span>
              <span style={{ padding: '4px 10px', borderRadius: 999, background: 'rgba(30,58,138,.08)', color: '#1E3A8A', fontSize: 12, fontWeight: 600 }}>🇨🇮 Côte d'Ivoire</span>
            </div>
          </div>
          {[
            { title: 'Produit', items: [['Cours', '/annees'], ['Recherche', '/annees'], ['Hors-ligne', '/'], ['Mobile', '/']] },
            { title: 'Ressources', items: [['Guide PASS', '/'], ['Annales', '/'], ['Communauté', '/'], ['Blog', '/']] },
            { title: 'Société', items: [['À propos', '/'], ['Contact', '/'], ['Partenaires', '/'], ['Mentions légales', '/']] },
          ].map(col => (
            <div key={col.title}>
              <div style={{ fontSize: 12, fontWeight: 700, color: '#0B1B3D', textTransform: 'uppercase', letterSpacing: '.08em' }}>{col.title}</div>
              <ul style={{ listStyle: 'none', padding: 0, margin: '16px 0 0', display: 'flex', flexDirection: 'column', gap: 10 }}>
                {col.items.map(([label, path]) => (
                  <li key={label}>
                    <a href={'#'+path} onClick={(e)=>{e.preventDefault(); onNav(path);}}
                      style={{ color: '#3B4A6B', fontSize: 14, fontWeight: 500 }}
                      onMouseEnter={(e)=>e.currentTarget.style.color='#1E3A8A'}
                      onMouseLeave={(e)=>e.currentTarget.style.color='#3B4A6B'}
                    >{label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 56, paddingTop: 24, borderTop: '1px solid rgba(230,225,211,.7)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
          <div style={{ fontSize: 13, color: '#6B7691' }}>© 2026 FacsZone. Conçu avec soin à Dakar.</div>
          <div style={{ fontSize: 13, color: '#6B7691', fontFamily: "'JetBrains Mono', monospace" }}>v1.0.0 · status: <span style={{ color: '#10B981' }}>● opérationnel</span></div>
        </div>
      </div>
    </footer>
  );
}

Object.assign(window, { FacsZoneIcon, FacsZoneWordmark, Icon, SubjectIcon, TypeBadge, Button, TopNav, Crumbs, Footer });
