// FacsZone — pages

const { useState: useStateP, useEffect: useEffectP, useMemo: useMemoP, useRef: useRefP } = React;

/* ============== HOME ============== */
function HomePage({ onNav }) {
  return (
    <div className="page-fade">
      {/* HERO */}
      <section style={{ position: 'relative', overflow: 'hidden' }}>
        {/* Background gradient mesh */}
        <div style={{
          position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none',
          background: 'radial-gradient(900px 600px at 80% -10%, rgba(16,185,129,.15), transparent 60%), radial-gradient(700px 500px at 10% 20%, rgba(30,58,138,.18), transparent 60%)',
        }} />
        <div className="container" style={{ position: 'relative', zIndex: 1, padding: '64px 32px 32px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1.05fr .95fr', gap: 64, alignItems: 'center' }}>
            <div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 12px 6px 8px', borderRadius: 999, background: 'rgba(16,185,129,.12)', border: '1px solid rgba(16,185,129,.25)', color: '#047857', fontSize: 12, fontWeight: 600 }}>
                <span style={{ width: 22, height: 22, borderRadius: 999, background: '#10B981', color: 'white', display: 'grid', placeItems: 'center' }}><Icon.sparkle size={12} /></span>
                Nouveau · Bibliothèque P1 complète
              </div>
              <h1 style={{
                fontSize: 'clamp(48px, 6vw, 84px)', lineHeight: .98, letterSpacing: '-0.035em',
                fontWeight: 700, margin: '24px 0 20px', color: '#0B1B3D',
              }}>
                Vos cours de<br/>
                médecine,&nbsp;
                <span style={{ fontFamily: "'Instrument Serif', serif", fontWeight: 400, fontStyle: 'italic', color: '#10B981' }}>simplement</span>.
              </h1>
              <p style={{ fontSize: 19, lineHeight: 1.55, color: '#3B4A6B', maxWidth: 540, margin: '0 0 32px' }}>
                Une bibliothèque numérique pensée pour les étudiants en médecine d'Afrique de l'Ouest. Choisissez votre année, votre matière, et accédez à tous vos PDF — sans friction.
              </p>
              <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
                <Button variant="primary" size="lg" onClick={()=>onNav('/annees')} iconRight={<Icon.arrowRight size={16}/>}>Accéder aux cours</Button>
                <Button variant="ghost" size="lg" onClick={()=>onNav('/#features')}>Voir comment ça marche</Button>
              </div>

              <div style={{ marginTop: 48, display: 'flex', gap: 32, alignItems: 'center' }}>
                <div style={{ display: 'flex' }}>
                  {['#1E3A8A', '#10B981', '#B45309', '#7C3AED'].map((c,i)=>(
                    <div key={i} style={{ width: 36, height: 36, borderRadius: 999, background: c, marginLeft: i ? -10 : 0, border: '2.5px solid #FAF8F3', display: 'grid', placeItems: 'center', color: 'white', fontSize: 12, fontWeight: 700 }}>{['AB','MK','FT','ND'][i]}</div>
                  ))}
                </div>
                <div>
                  <div style={{ fontSize: 22, fontWeight: 700, color: '#0B1B3D', letterSpacing: '-.02em' }}>3 320+ étudiants</div>
                  <div style={{ fontSize: 13, color: '#6B7691' }}>révisent déjà sur FacsZone</div>
                </div>
              </div>
            </div>

            {/* Hero visual — stacked cards */}
            <div style={{ position: 'relative', height: 540 }}>
              <HeroStack onNav={onNav} />
            </div>
          </div>
        </div>

        {/* Marquee strip */}
        <div style={{ marginTop: 64, padding: '20px 0', borderTop: '1px solid rgba(230,225,211,.7)', borderBottom: '1px solid rgba(230,225,211,.7)', background: 'rgba(244,239,227,.4)', overflow: 'hidden' }}>
          <div style={{ display: 'flex', gap: 56, color: '#3B4A6B', fontSize: 13, fontWeight: 600, letterSpacing: '.04em', textTransform: 'uppercase', alignItems: 'center', whiteSpace: 'nowrap' }}>
            {[
              'UCAD Dakar', 'Université Félix Houphouët-Boigny', 'UCAO Abidjan', 'Université de Thiès',
              'Université Cheikh Anta Diop', 'UASZ Ziguinchor', 'Université Alassane Ouattara',
              'UCAD Dakar', 'UFHB Abidjan',
            ].map((u, i) => (
              <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: 16 }}>
                {u}
                <span style={{ width: 4, height: 4, borderRadius: 999, background: '#10B981' }}></span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES — 3 steps */}
      <section id="features" style={{ padding: '120px 0 40px' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 64, flexWrap: 'wrap', gap: 24 }}>
            <div>
              <div style={{ fontSize: 12, fontWeight: 700, color: '#10B981', textTransform: 'uppercase', letterSpacing: '.12em', marginBottom: 12 }}>Comment ça marche</div>
              <h2 style={{ fontSize: 52, fontWeight: 700, letterSpacing: '-.025em', margin: 0, lineHeight: 1.05, color: '#0B1B3D', maxWidth: 720 }}>
                Trois étapes. Aucun compte requis pour commencer.
              </h2>
            </div>
            <Button variant="soft" size="md" onClick={()=>onNav('/annees')} iconRight={<Icon.arrowRight size={14}/>}>Tester maintenant</Button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
            {[
              { n: '01', title: 'Choisissez votre année', desc: 'P1, P2, D1 ou D2 — votre cursus, votre rythme.', accent: '#1E3A8A',
                visual: (
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    {['P1','P2','D1','D2'].map((y,i)=> (
                      <div key={y} style={{ padding: '10px 16px', borderRadius: 12, background: i===0 ? '#1E3A8A' : 'rgba(30,58,138,.08)', color: i===0 ? 'white' : '#1E3A8A', fontWeight: 700, fontSize: 16 }}>{y}</div>
                    ))}
                  </div>
                )
              },
              { n: '02', title: 'Sélectionnez la matière', desc: 'Anatomie, Physio, Biochimie… toutes vos UE en un clic.', accent: '#10B981',
                visual: (
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
                    {['bone','heart','cells','flask','pill','micro'].map((k,i)=>(
                      <div key={i} style={{ aspectRatio: '1', borderRadius: 12, border: '1px solid rgba(230,225,211,.9)', background: i===1 ? 'rgba(16,185,129,.1)' : 'white', display: 'grid', placeItems: 'center' }}>
                        <SubjectIcon kind={k} size={26} color={i===1 ? '#10B981' : '#3B4A6B'} />
                      </div>
                    ))}
                  </div>
                )
              },
              { n: '03', title: 'Lisez ou téléchargez', desc: 'Aperçu instantané. Téléchargement pour les jours sans réseau.', accent: '#B45309',
                visual: (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', borderRadius: 12, background: 'white', border: '1px solid rgba(230,225,211,.9)' }}>
                      <div style={{ width: 32, height: 40, borderRadius: 4, background: '#1E3A8A', display: 'grid', placeItems: 'center', color: 'white', fontSize: 9, fontWeight: 700 }}>PDF</div>
                      <div style={{ flex: 1, fontSize: 13, fontWeight: 600, color: '#0B1B3D' }}>Anatomie ch.1</div>
                      <Icon.download size={14} />
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', borderRadius: 12, background: '#0B1B3D', color: 'white' }}>
                      <div style={{ width: 32, height: 40, borderRadius: 4, background: '#10B981', display: 'grid', placeItems: 'center', color: 'white', fontSize: 9, fontWeight: 700 }}>PDF</div>
                      <div style={{ flex: 1, fontSize: 13, fontWeight: 600 }}>TD 1 — Tissus</div>
                      <Icon.eye size={14} />
                    </div>
                  </div>
                )
              },
            ].map((step, i) => (
              <div key={i} style={{
                padding: 28, borderRadius: 24,
                background: 'white',
                border: '1px solid rgba(230,225,211,.9)',
                boxShadow: '0 4px 16px rgba(11,27,61,.04)',
                position: 'relative', overflow: 'hidden',
                minHeight: 360,
                display: 'flex', flexDirection: 'column',
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 }}>
                  <div style={{ fontFamily: "'Instrument Serif', serif", fontSize: 56, lineHeight: 1, color: step.accent, fontStyle: 'italic' }}>{step.n}</div>
                  <div style={{ width: 36, height: 36, borderRadius: 999, background: step.accent, color: 'white', display: 'grid', placeItems: 'center' }}>
                    <Icon.arrowRight size={14} />
                  </div>
                </div>
                <h3 style={{ margin: '0 0 8px', fontSize: 22, fontWeight: 700, letterSpacing: '-.015em', color: '#0B1B3D' }}>{step.title}</h3>
                <p style={{ margin: 0, color: '#3B4A6B', fontSize: 15, lineHeight: 1.5 }}>{step.desc}</p>
                <div style={{ marginTop: 'auto', paddingTop: 24 }}>{step.visual}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECONDARY FEATURES */}
      <section style={{ padding: '80px 0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 20 }}>
            <div style={{
              padding: 40, borderRadius: 28,
              background: 'linear-gradient(135deg, #0B1B3D 0%, #1E3A8A 100%)',
              color: 'white', position: 'relative', overflow: 'hidden',
            }}>
              <div style={{ position: 'absolute', right: -60, bottom: -60, width: 280, height: 280, borderRadius: '50%', background: 'rgba(16,185,129,.18)', filter: 'blur(40px)' }}></div>
              <div style={{ position: 'relative', zIndex: 1 }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '4px 10px', borderRadius: 999, background: 'rgba(16,185,129,.2)', color: '#A7F3D0', fontSize: 12, fontWeight: 600 }}>
                  <Icon.wifiOff size={12} /> Pensé pour la connexion locale
                </div>
                <h3 style={{ fontSize: 38, fontWeight: 700, letterSpacing: '-.02em', margin: '20px 0 12px', lineHeight: 1.1 }}>
                  Lisez vos cours, même sans réseau.
                </h3>
                <p style={{ color: 'rgba(255,255,255,.75)', fontSize: 16, lineHeight: 1.55, maxWidth: 480, margin: '0 0 24px' }}>
                  Téléchargez une fois — relisez partout. FacsZone garde vos PDF localement, parfait pour les coupures de réseau et les longues journées en stage.
                </p>
                <div style={{ display: 'flex', gap: 20, marginTop: 32 }}>
                  {[
                    { v: '< 200ms', l: 'Ouverture PDF' },
                    { v: '100%', l: 'Hors-ligne' },
                    { v: '3G+', l: 'Mobile optimisé' },
                  ].map(s => (
                    <div key={s.l}>
                      <div style={{ fontSize: 28, fontWeight: 700, letterSpacing: '-.02em', color: '#10B981' }}>{s.v}</div>
                      <div style={{ fontSize: 12, color: 'rgba(255,255,255,.6)', textTransform: 'uppercase', letterSpacing: '.06em' }}>{s.l}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div style={{
              padding: 36, borderRadius: 28,
              background: 'white', border: '1px solid rgba(230,225,211,.9)',
              display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
            }}>
              <div>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '4px 10px', borderRadius: 999, background: 'rgba(16,185,129,.12)', color: '#047857', fontSize: 12, fontWeight: 600 }}>
                  <Icon.zap size={12} /> Recherche instantanée
                </div>
                <h3 style={{ fontSize: 30, fontWeight: 700, letterSpacing: '-.02em', margin: '16px 0 8px', color: '#0B1B3D', lineHeight: 1.15 }}>
                  Trouvez n'importe quel cours en deux mots.
                </h3>
                <p style={{ color: '#3B4A6B', fontSize: 15, lineHeight: 1.55 }}>
                  Tapez « épithélium », « annales 2023 » ou « pharmaco » — la liste se filtre à mesure que vous écrivez.
                </p>
              </div>
              <div style={{ marginTop: 24 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '14px 16px', borderRadius: 14, background: 'rgba(244,239,227,.6)', border: '1px solid rgba(230,225,211,.9)' }}>
                  <Icon.search size={16} />
                  <span style={{ fontSize: 14, color: '#0B1B3D', fontWeight: 500 }}>épithé<span style={{ background: '#1E3A8A', display: 'inline-block', width: 1.5, height: 16, marginLeft: 1, verticalAlign: -3, animation: 'blink 1s infinite' }}></span></span>
                  <span style={{ marginLeft: 'auto', fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: '#6B7691' }}>1 résultat</span>
                </div>
                <div style={{ marginTop: 8, padding: '10px 14px', borderRadius: 12, background: 'white', border: '1px solid rgba(30,58,138,.18)', display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ width: 28, height: 36, borderRadius: 4, background: 'linear-gradient(135deg, #10B981, #047857)', display: 'grid', placeItems: 'center', color: 'white', fontSize: 9, fontWeight: 700 }}>TD</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: '#0B1B3D' }}>TD 1 — <mark style={{ background: 'rgba(16,185,129,.25)', color: '#047857', padding: '1px 2px', borderRadius: 3 }}>Épithé</mark>lium</div>
                    <div style={{ fontSize: 11, color: '#6B7691' }}>P2 · Histologie</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="about" style={{ padding: '100px 0 40px' }}>
        <div className="container">
          <div style={{
            position: 'relative', overflow: 'hidden',
            padding: '80px 60px', borderRadius: 32,
            background: 'radial-gradient(600px 300px at 20% 0%, rgba(16,185,129,.18), transparent 60%), linear-gradient(180deg, #FAF8F3, #F4EFE3)',
            border: '1px solid rgba(230,225,211,.9)',
            textAlign: 'center',
          }}>
            <FacsZoneIcon size={64} />
            <h2 style={{ fontSize: 56, fontWeight: 700, letterSpacing: '-.025em', margin: '20px 0 16px', color: '#0B1B3D', lineHeight: 1.05 }}>
              Prêt à réviser <span style={{ fontFamily: "'Instrument Serif', serif", fontStyle: 'italic', fontWeight: 400, color: '#10B981' }}>autrement</span> ?
            </h2>
            <p style={{ fontSize: 18, color: '#3B4A6B', maxWidth: 560, margin: '0 auto 32px', lineHeight: 1.55 }}>
              Aucun téléchargement d'application. Aucune inscription. Ouvrez, choisissez votre année, plongez dans vos cours.
            </p>
            <Button variant="primary" size="lg" onClick={()=>onNav('/annees')} iconRight={<Icon.arrowRight size={16}/>}>Accéder aux cours</Button>
          </div>
        </div>
      </section>

      <style>{`@keyframes blink { 0%, 49% { opacity: 1; } 50%, 100% { opacity: 0; } }`}</style>
    </div>
  );
}

function HeroStack({ onNav }) {
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      {/* Back card - year */}
      <div style={{
        position: 'absolute', top: 20, right: 0, width: 320,
        padding: 24, borderRadius: 24, background: 'white',
        border: '1px solid rgba(230,225,211,.9)',
        boxShadow: '0 24px 60px -20px rgba(11,27,61,.18)',
        transform: 'rotate(2.5deg)',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: '#6B7691', letterSpacing: '.08em' }}>ANNÉE / 02</div>
          <div style={{ padding: '4px 10px', borderRadius: 999, background: 'rgba(16,185,129,.12)', color: '#047857', fontSize: 11, fontWeight: 600 }}>● 940 étudiants</div>
        </div>
        <div style={{ fontFamily: "'Instrument Serif', serif", fontSize: 72, fontStyle: 'italic', lineHeight: 1, color: '#1E3A8A' }}>P2</div>
        <div style={{ fontSize: 15, fontWeight: 600, color: '#0B1B3D', marginTop: 4 }}>Deuxième Année</div>
        <div style={{ fontSize: 13, color: '#6B7691' }}>Sciences fondamentales</div>
      </div>

      {/* Mid card - subject */}
      <div style={{
        position: 'absolute', top: 130, left: 30, width: 280,
        padding: 22, borderRadius: 22, background: 'white',
        border: '1px solid rgba(230,225,211,.9)',
        boxShadow: '0 24px 60px -20px rgba(11,27,61,.2)',
        transform: 'rotate(-3deg)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 56, height: 56, borderRadius: 16, background: 'rgba(180,83,9,.1)', display: 'grid', placeItems: 'center' }}>
            <SubjectIcon kind="cells" size={32} color="#B45309" />
          </div>
          <div>
            <div style={{ fontSize: 18, fontWeight: 700, color: '#0B1B3D', letterSpacing: '-.01em' }}>Histologie</div>
            <div style={{ fontSize: 13, color: '#6B7691' }}>2 documents</div>
          </div>
        </div>
        <div style={{ marginTop: 16, padding: 12, borderRadius: 12, background: 'rgba(244,239,227,.6)', fontSize: 12, color: '#3B4A6B', fontStyle: 'italic', lineHeight: 1.4 }}>
          « Étude microscopique des tissus biologiques. »
        </div>
      </div>

      {/* Front card - course */}
      <div style={{
        position: 'absolute', bottom: 10, right: 20, width: 360,
        padding: 24, borderRadius: 24, background: '#0B1B3D',
        color: 'white',
        boxShadow: '0 32px 80px -24px rgba(11,27,61,.5)',
        transform: 'rotate(1.5deg)',
      }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16 }}>
          <div style={{
            width: 60, height: 76, borderRadius: 8,
            background: 'linear-gradient(135deg, #10B981, #047857)',
            display: 'grid', placeItems: 'center', color: 'white',
            fontSize: 10, fontWeight: 700, letterSpacing: '.1em',
            boxShadow: 'inset 0 -3px 0 rgba(0,0,0,.15)',
            flex: 'none',
          }}>PDF</div>
          <div style={{ flex: 1 }}>
            <TypeBadge type="TD" />
            <div style={{ fontSize: 18, fontWeight: 700, marginTop: 8, letterSpacing: '-.01em' }}>TD 1 — Épithélium</div>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,.6)', marginTop: 4 }}>24 pages · 2.4 Mo · Dr. M. Cissé</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8, marginTop: 18 }}>
          <button onClick={()=>onNav('/lecteur/p2/histologie/p2-his-1')} style={{
            flex: 1, padding: '10px', borderRadius: 12, border: 'none',
            background: '#10B981', color: 'white', fontSize: 13, fontWeight: 600,
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 6,
          }}><Icon.eye size={14} /> Voir</button>
          <button style={{
            flex: 1, padding: '10px', borderRadius: 12,
            background: 'rgba(255,255,255,.1)', color: 'white',
            border: '1px solid rgba(255,255,255,.16)',
            fontSize: 13, fontWeight: 600,
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 6,
          }}><Icon.download size={14} /> Télécharger</button>
        </div>
      </div>

      {/* Floating chip */}
      <div style={{
        position: 'absolute', top: 0, left: 60, padding: '8px 14px',
        borderRadius: 999, background: 'white',
        border: '1px solid rgba(230,225,211,.9)',
        boxShadow: '0 12px 24px -8px rgba(11,27,61,.12)',
        display: 'inline-flex', alignItems: 'center', gap: 8,
        fontSize: 12, fontWeight: 600, color: '#0B1B3D',
      }}>
        <span style={{ width: 8, height: 8, borderRadius: 999, background: '#10B981' }}></span>
        Mise à jour il y a 2h
      </div>
    </div>
  );
}

/* ============== YEARS PAGE ============== */
function YearsPage({ onNav }) {
  return (
    <div className="page-fade container" style={{ padding: '40px 32px 0' }}>
      <Crumbs items={[{ label: 'Accueil', path: '/' }, { label: 'Années' }]} onNav={onNav} />
      <div style={{ marginTop: 28, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 24 }}>
        <div>
          <h1 style={{ fontSize: 56, fontWeight: 700, letterSpacing: '-.025em', margin: '8px 0 12px', color: '#0B1B3D', lineHeight: 1.05 }}>
            Choisissez votre <span style={{ fontFamily: "'Instrument Serif', serif", fontStyle: 'italic', fontWeight: 400, color: '#10B981' }}>année</span>.
          </h1>
          <p style={{ fontSize: 17, color: '#3B4A6B', margin: 0, maxWidth: 560 }}>
            Quatre cycles. Chacun structuré par matière, par UE, et mis à jour chaque semestre par les enseignants partenaires.
          </p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 13, color: '#6B7691' }}>
          <span style={{ fontFamily: "'JetBrains Mono', monospace" }}>4 années · 8 PDF disponibles</span>
        </div>
      </div>

      <div style={{ marginTop: 48, display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 20 }}>
        {window.FZ_DATA.YEARS.map((y, i) => <YearCard key={y.id} year={y} onNav={onNav} index={i} />)}
      </div>
    </div>
  );
}

function YearCard({ year, onNav, index }) {
  const [hover, setHover] = useStateP(false);
  const subjects = window.FZ_DATA.SUBJECTS[year.id] || [];
  const totalCourses = subjects.reduce((a,s)=>a+s.count, 0);
  const bg = `linear-gradient(135deg, oklch(45% 0.18 ${year.hue}) 0%, oklch(28% 0.12 ${year.hue}) 100%)`;
  return (
    <a
      href={`#/annees/${year.id}`}
      onClick={(e)=>{e.preventDefault(); onNav(`/annees/${year.id}`);}}
      onMouseEnter={()=>setHover(true)}
      onMouseLeave={()=>setHover(false)}
      style={{
        position: 'relative', overflow: 'hidden',
        borderRadius: 28, padding: 36,
        background: bg,
        color: 'white',
        minHeight: 280,
        display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
        boxShadow: hover ? '0 32px 80px -24px rgba(11,27,61,.45)' : '0 12px 32px -12px rgba(11,27,61,.25)',
        transform: hover ? 'translateY(-4px)' : 'translateY(0)',
        transition: 'all .25s cubic-bezier(.2,.7,.2,1)',
        cursor: 'pointer',
      }}
    >
      {/* Decorative pattern */}
      <div style={{ position: 'absolute', right: -60, top: -60, width: 280, height: 280, borderRadius: '50%', background: 'rgba(255,255,255,.08)' }}></div>
      <div style={{ position: 'absolute', right: 80, bottom: -40, width: 160, height: 160, borderRadius: '50%', background: 'rgba(255,255,255,.05)' }}></div>

      <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: '.12em', color: 'rgba(255,255,255,.6)' }}>0{index+1} / 04 · {year.subtitle.toUpperCase()}</div>
        </div>
        <div style={{
          width: 40, height: 40, borderRadius: 999,
          background: hover ? '#10B981' : 'rgba(255,255,255,.18)',
          display: 'grid', placeItems: 'center',
          transition: 'all .25s ease',
        }}>
          <Icon.arrowRight size={16} />
        </div>
      </div>

      <div style={{ position: 'relative' }}>
        <div style={{ fontFamily: "'Instrument Serif', serif", fontSize: 120, fontStyle: 'italic', lineHeight: .9, letterSpacing: '-.04em' }}>{year.label}</div>
        <div style={{ fontSize: 24, fontWeight: 700, letterSpacing: '-.015em', marginTop: 8 }}>{year.name}</div>
        <div style={{ display: 'flex', gap: 16, marginTop: 14, fontSize: 13, color: 'rgba(255,255,255,.75)' }}>
          <span>{subjects.length} matières</span>
          <span style={{ width: 4, height: 4, borderRadius: 999, background: 'rgba(255,255,255,.4)', alignSelf: 'center' }}></span>
          <span>{totalCourses} PDF</span>
          <span style={{ width: 4, height: 4, borderRadius: 999, background: 'rgba(255,255,255,.4)', alignSelf: 'center' }}></span>
          <span>{year.students.toLocaleString('fr-FR')} étudiants</span>
        </div>
      </div>
    </a>
  );
}

/* ============== SUBJECTS PAGE ============== */
function SubjectsPage({ onNav, params }) {
  const year = window.FZ_DATA.YEARS.find(y => y.id === params.year);
  const subjects = window.FZ_DATA.SUBJECTS[params.year] || [];
  if (!year) return <div className="container" style={{ padding: 40 }}>Année introuvable.</div>;

  return (
    <div className="page-fade container" style={{ padding: '40px 32px 0' }}>
      <Crumbs items={[
        { label: 'Accueil', path: '/' },
        { label: 'Années', path: '/annees' },
        { label: year.label },
      ]} onNav={onNav} />

      <div style={{ marginTop: 28, display: 'flex', alignItems: 'flex-start', gap: 24, flexWrap: 'wrap' }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, padding: '6px 12px', borderRadius: 999, background: 'rgba(30,58,138,.08)', color: '#1E3A8A', fontSize: 12, fontWeight: 700, marginBottom: 16 }}>
            <span style={{ width: 22, height: 22, borderRadius: 999, background: '#1E3A8A', color: 'white', display: 'grid', placeItems: 'center', fontSize: 11 }}>{year.label}</span>
            {year.subtitle}
          </div>
          <h1 style={{ fontSize: 52, fontWeight: 700, letterSpacing: '-.025em', margin: '0 0 12px', color: '#0B1B3D', lineHeight: 1.05 }}>
            {year.name}
          </h1>
          <p style={{ fontSize: 17, color: '#3B4A6B', margin: 0, maxWidth: 560 }}>
            Sélectionnez votre matière pour accéder aux cours, TD, TP et annales disponibles.
          </p>
        </div>
        <div style={{ padding: '20px 24px', borderRadius: 20, background: 'white', border: '1px solid rgba(230,225,211,.9)', boxShadow: '0 4px 16px rgba(11,27,61,.04)' }}>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: '#6B7691', letterSpacing: '.08em' }}>PROMOTION</div>
          <div style={{ fontSize: 24, fontWeight: 700, color: '#0B1B3D', marginTop: 4 }}>{year.students.toLocaleString('fr-FR')}</div>
          <div style={{ fontSize: 12, color: '#6B7691' }}>étudiants inscrits</div>
        </div>
      </div>

      <div style={{ marginTop: 48, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
        {subjects.map(s => <SubjectCard key={s.id} subject={s} yearId={params.year} onNav={onNav} />)}
      </div>
    </div>
  );
}

function SubjectCard({ subject, yearId, onNav }) {
  const [hover, setHover] = useStateP(false);
  const disabled = subject.count === 0;
  const meta = window.FZ_DATA.SUBJECT_META[subject.id];
  return (
    <a
      href={disabled ? undefined : `#/annees/${yearId}/${subject.id}`}
      onClick={(e)=>{ e.preventDefault(); if (!disabled) onNav(`/annees/${yearId}/${subject.id}`); }}
      onMouseEnter={()=>!disabled && setHover(true)}
      onMouseLeave={()=>setHover(false)}
      style={{
        position: 'relative', overflow: 'hidden',
        padding: 28, borderRadius: 24,
        background: 'white',
        border: '1px solid rgba(230,225,211,.9)',
        boxShadow: hover ? '0 24px 60px -20px rgba(30,58,138,.25)' : '0 4px 16px rgba(11,27,61,.04)',
        transform: hover ? 'translateY(-3px)' : 'translateY(0)',
        transition: 'all .22s cubic-bezier(.2,.7,.2,1)',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? .55 : 1,
        minHeight: 220,
        display: 'flex', flexDirection: 'column',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{
          width: 64, height: 64, borderRadius: 18,
          background: `${subject.color}14`,
          display: 'grid', placeItems: 'center',
        }}>
          <SubjectIcon kind={subject.icon} size={34} color={subject.color} />
        </div>
        {disabled ? (
          <span style={{ padding: '4px 10px', borderRadius: 999, background: 'rgba(107,118,145,.1)', color: '#6B7691', fontSize: 11, fontWeight: 600 }}>Bientôt</span>
        ) : (
          <span style={{ padding: '4px 10px', borderRadius: 999, background: 'rgba(16,185,129,.12)', color: '#047857', fontSize: 11, fontWeight: 700 }}>{subject.count} doc{subject.count>1?'s':''}</span>
        )}
      </div>
      <h3 style={{ margin: '20px 0 8px', fontSize: 24, fontWeight: 700, color: '#0B1B3D', letterSpacing: '-.015em' }}>{subject.name}</h3>
      <p style={{ margin: 0, color: '#3B4A6B', fontSize: 14, lineHeight: 1.5, flex: 1 }}>{meta?.desc}</p>
      {!disabled && (
        <div style={{ marginTop: 18, display: 'flex', alignItems: 'center', gap: 6, color: subject.color, fontSize: 13, fontWeight: 600 }}>
          Voir les documents <Icon.arrowRight size={14} />
        </div>
      )}
    </a>
  );
}

/* ============== COURSES LIST PAGE ============== */
function CoursesPage({ onNav, params }) {
  const year = window.FZ_DATA.YEARS.find(y => y.id === params.year);
  const subject = (window.FZ_DATA.SUBJECTS[params.year] || []).find(s => s.id === params.subject);
  const meta = window.FZ_DATA.SUBJECT_META[params.subject];
  const courses = window.FZ_DATA.COURSES[`${params.year}.${params.subject}`] || [];

  const [q, setQ] = useStateP('');
  const [filter, setFilter] = useStateP('Tous');

  const filtered = useMemoP(() => {
    return courses.filter(c => {
      if (filter !== 'Tous' && c.type !== filter) return false;
      if (q && !c.title.toLowerCase().includes(q.toLowerCase())) return false;
      return true;
    });
  }, [courses, q, filter]);

  if (!year || !subject) return <div className="container" style={{ padding: 40 }}>Matière introuvable.</div>;

  const filters = ['Tous', 'Cours', 'TD', 'TP', 'Annales'];

  return (
    <div className="page-fade container" style={{ padding: '40px 32px 0' }}>
      <Crumbs items={[
        { label: 'Accueil', path: '/' },
        { label: 'Années', path: '/annees' },
        { label: year.label, path: `/annees/${year.id}` },
        { label: subject.name },
      ]} onNav={onNav} />

      <div style={{ marginTop: 28, display: 'flex', alignItems: 'center', gap: 24, flexWrap: 'wrap' }}>
        <div style={{
          width: 84, height: 84, borderRadius: 22,
          background: `${subject.color}14`,
          display: 'grid', placeItems: 'center',
        }}>
          <SubjectIcon kind={subject.icon} size={48} color={subject.color} />
        </div>
        <div style={{ flex: 1, minWidth: 280 }}>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: '#6B7691', letterSpacing: '.1em', textTransform: 'uppercase' }}>{year.name} · {courses.length} document{courses.length>1?'s':''}</div>
          <h1 style={{ fontSize: 56, fontWeight: 700, letterSpacing: '-.025em', margin: '6px 0 8px', color: '#0B1B3D', lineHeight: 1.02 }}>
            {meta?.full || subject.name}
          </h1>
          <p style={{ fontSize: 16, color: '#3B4A6B', margin: 0, maxWidth: 640 }}>{meta?.desc}</p>
        </div>
      </div>

      {/* Search + filter row */}
      <div style={{ marginTop: 40, display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
        <div style={{
          flex: 1, minWidth: 280,
          display: 'flex', alignItems: 'center', gap: 10,
          padding: '14px 18px', borderRadius: 16,
          background: 'white', border: '1px solid rgba(230,225,211,.9)',
          boxShadow: '0 1px 2px rgba(11,27,61,.03)',
        }}>
          <Icon.search size={18} />
          <input
            value={q}
            onChange={e=>setQ(e.target.value)}
            placeholder={`Rechercher dans ${subject.name}…`}
            style={{ flex: 1, border: 'none', outline: 'none', background: 'transparent', fontSize: 15, color: '#0B1B3D', fontFamily: 'inherit' }}
          />
          {q && (
            <button onClick={()=>setQ('')} style={{ background: 'transparent', border: 'none', padding: 4, color: '#6B7691', borderRadius: 999, display: 'grid', placeItems: 'center' }}>
              <Icon.close size={16} />
            </button>
          )}
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: '#6B7691', paddingLeft: 8, borderLeft: '1px solid #E6E1D3' }}>⌘K</span>
        </div>
        <div style={{ display: 'flex', gap: 6, padding: 4, borderRadius: 14, background: 'white', border: '1px solid rgba(230,225,211,.9)' }}>
          {filters.map(f => (
            <button
              key={f}
              onClick={()=>setFilter(f)}
              style={{
                padding: '10px 16px', borderRadius: 10,
                border: 'none',
                background: filter === f ? '#0B1B3D' : 'transparent',
                color: filter === f ? 'white' : '#3B4A6B',
                fontSize: 13, fontWeight: 600,
                transition: 'all .15s ease',
              }}
            >{f}</button>
          ))}
        </div>
      </div>

      {/* Course list */}
      <div style={{ marginTop: 24, display: 'flex', flexDirection: 'column', gap: 12 }}>
        {filtered.map(c => (
          <CourseRow key={c.id} course={c} yearId={params.year} subjectId={params.subject} subjectColor={subject.color} onNav={onNav} />
        ))}
        {filtered.length === 0 && (
          <div style={{ padding: 60, borderRadius: 24, background: 'white', border: '1px dashed rgba(230,225,211,.9)', textAlign: 'center', color: '#6B7691' }}>
            <div style={{ fontSize: 16, fontWeight: 600, color: '#0B1B3D' }}>Aucun résultat</div>
            <div style={{ fontSize: 14, marginTop: 4 }}>Essayez un autre mot-clé ou changez de filtre.</div>
          </div>
        )}
      </div>
    </div>
  );
}

function CourseRow({ course, yearId, subjectId, subjectColor, onNav }) {
  const [hover, setHover] = useStateP(false);
  return (
    <div
      onMouseEnter={()=>setHover(true)}
      onMouseLeave={()=>setHover(false)}
      style={{
        display: 'grid',
        gridTemplateColumns: 'auto 1fr auto',
        gap: 24, alignItems: 'center',
        padding: 20, borderRadius: 20,
        background: 'white',
        border: '1px solid ' + (hover ? 'rgba(30,58,138,.18)' : 'rgba(230,225,211,.9)'),
        boxShadow: hover ? '0 20px 50px -20px rgba(30,58,138,.18)' : '0 1px 2px rgba(11,27,61,.03)',
        transform: hover ? 'translateY(-2px)' : 'translateY(0)',
        transition: 'all .2s cubic-bezier(.2,.7,.2,1)',
      }}
    >
      <div style={{
        position: 'relative',
        width: 72, height: 90, borderRadius: 10,
        background: `linear-gradient(135deg, ${subjectColor}, ${shade(subjectColor, -.2)})`,
        display: 'grid', placeItems: 'center',
        color: 'white', fontWeight: 700, fontSize: 11, letterSpacing: '.1em',
        boxShadow: 'inset 0 -4px 0 rgba(0,0,0,.18)',
      }}>
        <div style={{ position: 'absolute', top: 0, right: 0, width: 18, height: 18, borderBottomLeftRadius: 8, background: 'rgba(255,255,255,.18)' }}></div>
        PDF
      </div>
      <div style={{ minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
          <TypeBadge type={course.type} />
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: '#6B7691' }}>{course.pages} p · {course.size}</span>
        </div>
        <div style={{ fontSize: 19, fontWeight: 700, color: '#0B1B3D', letterSpacing: '-.012em' }}>{course.title}</div>
        <div style={{ fontSize: 13, color: '#6B7691', marginTop: 4 }}>
          {course.author} · Mis à jour {course.updated}
        </div>
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        <Button variant="soft" size="md" icon={<Icon.eye size={15}/>} onClick={()=>onNav(`/lecteur/${yearId}/${subjectId}/${course.id}`)}>Voir</Button>
        <Button variant="primary" size="md" icon={<Icon.download size={15}/>}>Télécharger</Button>
      </div>
    </div>
  );
}

function shade(hex, p) {
  const c = hex.replace('#','');
  const num = parseInt(c, 16);
  let r = (num >> 16) + Math.round(255*p);
  let g = ((num >> 8) & 0xff) + Math.round(255*p);
  let b = (num & 0xff) + Math.round(255*p);
  r = Math.max(0, Math.min(255, r));
  g = Math.max(0, Math.min(255, g));
  b = Math.max(0, Math.min(255, b));
  return '#' + ((r<<16)|(g<<8)|b).toString(16).padStart(6,'0');
}

/* ============== PDF VIEWER PAGE ============== */
function ViewerPage({ onNav, params }) {
  const year = window.FZ_DATA.YEARS.find(y => y.id === params.year);
  const subject = (window.FZ_DATA.SUBJECTS[params.year] || []).find(s => s.id === params.subject);
  const courses = window.FZ_DATA.COURSES[`${params.year}.${params.subject}`] || [];
  const course = courses.find(c => c.id === params.course);

  if (!course || !year || !subject) return <div className="container" style={{ padding: 40 }}>Document introuvable.</div>;

  return (
    <div className="page-fade" style={{ background: '#0B1B3D', minHeight: '100vh', marginTop: -72 }}>
      <div style={{
        position: 'sticky', top: 0, zIndex: 30,
        background: 'rgba(11,27,61,.85)',
        backdropFilter: 'blur(14px)',
        borderBottom: '1px solid rgba(255,255,255,.08)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 32px', maxWidth: 1400, margin: '0 auto', color: 'white' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <button
              onClick={()=>onNav(`/annees/${year.id}/${subject.id}`)}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                padding: '10px 14px', borderRadius: 999,
                background: 'rgba(255,255,255,.08)', border: '1px solid rgba(255,255,255,.12)',
                color: 'white', fontSize: 13, fontWeight: 600,
              }}
            >
              <Icon.arrowLeft size={14} /> Retour
            </button>
            <div style={{ height: 32, width: 1, background: 'rgba(255,255,255,.12)' }}></div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <TypeBadge type={course.type} />
                <span style={{ fontSize: 16, fontWeight: 700, letterSpacing: '-.01em' }}>{course.title}</span>
              </div>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,.55)', marginTop: 3, fontFamily: "'JetBrains Mono', monospace" }}>
                {year.label} · {subject.name} · {course.pages} pages · {course.size}
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            <button style={{
              display: 'inline-flex', alignItems: 'center', gap: 6,
              padding: '10px 14px', borderRadius: 999,
              background: 'rgba(255,255,255,.08)', border: '1px solid rgba(255,255,255,.12)',
              color: 'white', fontSize: 13, fontWeight: 600,
            }}>Plein écran</button>
            <Button variant="emerald" size="md" icon={<Icon.download size={15}/>}>Télécharger</Button>
          </div>
        </div>
      </div>

      <div style={{ padding: '24px 32px 60px', maxWidth: 1400, margin: '0 auto' }}>
        <div style={{
          background: 'white', borderRadius: 16, overflow: 'hidden',
          boxShadow: '0 32px 80px -24px rgba(0,0,0,.5)',
          minHeight: 800,
        }}>
          {/* Faux PDF preview */}
          <FakePdfPreview course={course} subject={subject} year={year} />
        </div>
      </div>
    </div>
  );
}

function FakePdfPreview({ course, subject, year }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', minHeight: 800 }}>
      {/* Sidebar thumbnails */}
      <aside style={{ background: '#F4EFE3', borderRight: '1px solid #E6E1D3', padding: 16, overflowY: 'auto' }}>
        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: '#6B7691', letterSpacing: '.08em', marginBottom: 12 }}>PAGES · 1 / {course.pages}</div>
        {Array.from({ length: Math.min(8, course.pages) }).map((_, i) => (
          <div key={i} style={{
            background: 'white', borderRadius: 6,
            border: i === 0 ? '2px solid #1E3A8A' : '1px solid #E6E1D3',
            aspectRatio: '1/1.41', marginBottom: 8,
            padding: 10, fontSize: 6, lineHeight: 1.4, color: '#3B4A6B',
            overflow: 'hidden',
          }}>
            <div style={{ height: 4, width: '60%', background: '#1E3A8A', borderRadius: 1, marginBottom: 6 }}></div>
            <div style={{ height: 2, width: '90%', background: '#E6E1D3', borderRadius: 1, marginBottom: 2 }}></div>
            <div style={{ height: 2, width: '80%', background: '#E6E1D3', borderRadius: 1, marginBottom: 2 }}></div>
            <div style={{ height: 2, width: '85%', background: '#E6E1D3', borderRadius: 1, marginBottom: 6 }}></div>
            <div style={{ height: 20, background: '#F4EFE3', borderRadius: 2, marginBottom: 4 }}></div>
            <div style={{ height: 2, width: '70%', background: '#E6E1D3', borderRadius: 1 }}></div>
          </div>
        ))}
      </aside>

      {/* Page */}
      <div style={{ padding: 60, background: '#FAF8F3', overflowY: 'auto' }}>
        <div style={{
          background: 'white', maxWidth: 720, margin: '0 auto',
          padding: 64, borderRadius: 4,
          boxShadow: '0 12px 32px -8px rgba(0,0,0,.12)',
          fontFamily: 'Georgia, serif', color: '#0B1B3D', lineHeight: 1.7,
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 11, color: '#6B7691', textTransform: 'uppercase', letterSpacing: '.1em', marginBottom: 32, fontFamily: 'Plus Jakarta Sans' }}>
            <span>{year.name} · {subject.name}</span>
            <span>{course.author}</span>
          </div>
          <h1 style={{ fontSize: 32, lineHeight: 1.2, margin: '0 0 8px' }}>{course.title}</h1>
          <div style={{ fontSize: 14, color: '#6B7691', fontStyle: 'italic', marginBottom: 32 }}>
            {course.type} · {course.updated}
          </div>
          <div style={{ height: 1, background: '#E6E1D3', margin: '0 0 32px' }}></div>

          <h2 style={{ fontSize: 22, margin: '0 0 12px' }}>I. Introduction</h2>
          <p style={{ fontSize: 14 }}>
            Ce document constitue un support de cours destiné aux étudiants en {year.name.toLowerCase()} de médecine. Il aborde les notions fondamentales nécessaires à la compréhension de la matière, en s'appuyant sur les programmes officiels des facultés partenaires en Afrique de l'Ouest.
          </p>
          <p style={{ fontSize: 14 }}>
            Les objectifs pédagogiques sont les suivants : maîtriser les définitions clés, identifier les structures principales, et appliquer les concepts à des cas pratiques. Les annexes en fin de document proposent des exercices d'auto-évaluation.
          </p>

          <h2 style={{ fontSize: 22, margin: '32px 0 12px' }}>II. Notions fondamentales</h2>
          <p style={{ fontSize: 14 }}>
            La discipline étudie les phénomènes biologiques à différentes échelles. Nous commencerons par la cellule, puis aborderons les tissus, organes et systèmes. Chaque section est illustrée de schémas et de planches anatomiques annotées.
          </p>

          <div style={{ margin: '24px 0', padding: 20, borderLeft: '3px solid #10B981', background: '#F0FDF4', borderRadius: '0 8px 8px 0', fontSize: 14, fontFamily: 'Plus Jakarta Sans' }}>
            <strong style={{ color: '#047857' }}>À retenir.</strong> Les structures épithéliales se classent selon trois critères : la forme cellulaire, le nombre de couches, et la présence de spécialisations apicales.
          </div>

          <p style={{ fontSize: 14 }}>
            Dans les chapitres suivants, nous détaillerons chacun de ces critères et leurs implications cliniques. Les illustrations sont issues des planches du Pr. Diop (UCAD) et utilisées avec autorisation.
          </p>

          <div style={{ marginTop: 48, paddingTop: 16, borderTop: '1px solid #E6E1D3', display: 'flex', justifyContent: 'space-between', fontSize: 11, color: '#6B7691', fontFamily: 'Plus Jakarta Sans' }}>
            <span>FacsZone © 2026</span>
            <span>Page 1 / {course.pages}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { HomePage, YearsPage, SubjectsPage, CoursesPage, ViewerPage });
