// FacsZone — router + app shell

const { useState: useStateA, useEffect: useEffectA } = React;

function parseRoute(hash) {
  const h = (hash || '').replace(/^#/, '') || '/';
  // strip query/hash-in-hash
  const [path] = h.split('?');
  const seg = path.split('/').filter(Boolean);
  if (seg.length === 0) return { name: 'home', params: {} };
  if (seg[0] === 'annees') {
    if (seg.length === 1) return { name: 'years', params: {} };
    if (seg.length === 2) return { name: 'subjects', params: { year: seg[1] } };
    if (seg.length === 3) return { name: 'courses', params: { year: seg[1], subject: seg[2] } };
  }
  if (seg[0] === 'lecteur' && seg.length === 4) {
    return { name: 'viewer', params: { year: seg[1], subject: seg[2], course: seg[3] } };
  }
  return { name: 'home', params: {} };
}

function App() {
  const [route, setRoute] = useStateA(parseRoute(window.location.hash));

  useEffectA(() => {
    const onHash = () => {
      setRoute(parseRoute(window.location.hash));
      // scroll to top on route change (unless anchor)
      const h = window.location.hash || '';
      if (!h.includes('#features') && !h.includes('#about')) {
        window.scrollTo({ top: 0, behavior: 'instant' });
      } else {
        // try scroll to anchor
        const id = h.split('#').pop();
        setTimeout(() => {
          const el = document.getElementById(id);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 50);
      }
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const onNav = (path) => {
    window.location.hash = path;
  };

  const isViewer = route.name === 'viewer';

  return (
    <div>
      {!isViewer && <TopNav route={route} onNav={onNav} />}
      <main>
        {route.name === 'home' && <HomePage onNav={onNav} />}
        {route.name === 'years' && <YearsPage onNav={onNav} />}
        {route.name === 'subjects' && <SubjectsPage onNav={onNav} params={route.params} />}
        {route.name === 'courses' && <CoursesPage onNav={onNav} params={route.params} />}
        {route.name === 'viewer' && <ViewerPage onNav={onNav} params={route.params} />}
      </main>
      {!isViewer && <Footer onNav={onNav} />}
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('app'));
root.render(<App />);
