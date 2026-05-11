// FacsZone — content model

const YEARS = [
  { id: 'p1', label: 'P1', name: 'Première Année', subtitle: 'PASS / L.AS', students: 1280, hue: 218 },
  { id: 'p2', label: 'P2', name: 'Deuxième Année', subtitle: 'Sciences fondamentales', students: 940, hue: 162 },
  { id: 'd1', label: 'D1', name: 'Première année du DCEM', subtitle: 'Cycle clinique', students: 612, hue: 28 },
  { id: 'd2', label: 'D2', name: 'Deuxième année du DCEM', subtitle: 'Sémiologie & spécialités', students: 488, hue: 270 },
];

const SUBJECTS = {
  p1: [
    { id: 'anatomie',    name: 'Anatomie',     count: 3, icon: 'bone',    color: '#1E3A8A' },
    { id: 'physiologie', name: 'Physiologie',  count: 2, icon: 'heart',   color: '#10B981' },
    { id: 'histologie',  name: 'Histologie',   count: 0, icon: 'cells',   color: '#B45309' },
    { id: 'biochimie',   name: 'Biochimie',    count: 0, icon: 'flask',   color: '#7C3AED' },
  ],
  p2: [
    { id: 'histologie',  name: 'Histologie',     count: 2, icon: 'cells',  color: '#B45309' },
    { id: 'pharmacologie', name: 'Pharmacologie', count: 1, icon: 'pill', color: '#10B981' },
    { id: 'biochimie',   name: 'Biochimie',      count: 0, icon: 'flask',  color: '#7C3AED' },
    { id: 'microbiologie', name: 'Microbiologie', count: 0, icon: 'micro', color: '#1E3A8A' },
  ],
  d1: [
    { id: 'anatomie',    name: 'Anatomie',     count: 0, icon: 'bone',    color: '#1E3A8A' },
    { id: 'pharmacologie', name: 'Pharmacologie', count: 0, icon: 'pill', color: '#10B981' },
    { id: 'microbiologie', name: 'Microbiologie', count: 0, icon: 'micro', color: '#7C3AED' },
  ],
  d2: [
    { id: 'pharmacologie', name: 'Pharmacologie', count: 0, icon: 'pill',  color: '#10B981' },
    { id: 'microbiologie', name: 'Microbiologie', count: 0, icon: 'micro', color: '#1E3A8A' },
  ],
};

const SUBJECT_META = {
  anatomie:      { full: 'Anatomie',      desc: 'Structure du corps humain — systèmes, organes, repères.' },
  physiologie:   { full: 'Physiologie',   desc: 'Fonctionnement normal des organes et systèmes.' },
  histologie:    { full: 'Histologie',    desc: 'Étude microscopique des tissus biologiques.' },
  biochimie:     { full: 'Biochimie',     desc: 'Molécules, métabolisme et réactions du vivant.' },
  pharmacologie: { full: 'Pharmacologie', desc: 'Médicaments — pharmacocinétique et pharmacodynamie.' },
  microbiologie: { full: 'Microbiologie', desc: 'Bactéries, virus, parasites et infections.' },
};

const COURSES = {
  'p1.anatomie': [
    { id: 'p1-ana-1', title: "Introduction à l'anatomie", type: 'Cours',   pages: 42, size: '3.4 Mo', updated: 'Sept. 2025', author: 'Pr. N. Diop' },
    { id: 'p1-ana-2', title: 'TD 1 — Les tissus',         type: 'TD',      pages: 18, size: '1.8 Mo', updated: 'Oct. 2025',  author: 'Dr. F. Sarr' },
    { id: 'p1-ana-3', title: 'Annales 2023',              type: 'Annales', pages: 12, size: '1.1 Mo', updated: 'Janv. 2024', author: 'Faculté' },
  ],
  'p1.physiologie': [
    { id: 'p1-phy-1', title: 'Physiologie Chapitre 1',       type: 'Cours', pages: 56, size: '4.2 Mo', updated: 'Sept. 2025', author: 'Pr. A. Bâ' },
    { id: 'p1-phy-2', title: 'TD 1 — Électrophysiologie',    type: 'TD',    pages: 22, size: '2.1 Mo', updated: 'Oct. 2025', author: 'Dr. I. Touré' },
  ],
  'p2.histologie': [
    { id: 'p2-his-1', title: 'TD 1 — Épithélium',          type: 'TD', pages: 24, size: '2.4 Mo', updated: 'Sept. 2025', author: 'Dr. M. Cissé' },
    { id: 'p2-his-2', title: 'TD 2 — Tissus conjonctifs',  type: 'TD', pages: 28, size: '2.7 Mo', updated: 'Oct. 2025',  author: 'Dr. M. Cissé' },
  ],
  'p2.pharmacologie': [
    { id: 'p2-pha-1', title: 'Introduction à la pharmacologie', type: 'Cours', pages: 64, size: '4.8 Mo', updated: 'Sept. 2025', author: 'Pr. K. Fall' },
  ],
};

const TYPE_STYLES = {
  Cours:   { bg: '#EEF1FB', fg: '#1E3A8A', dot: '#1E3A8A' },
  TD:      { bg: '#E7F8F1', fg: '#047857', dot: '#10B981' },
  TP:      { bg: '#FEF3E2', fg: '#92400E', dot: '#B45309' },
  Annales: { bg: '#F1EAFB', fg: '#5B21B6', dot: '#7C3AED' },
};

window.FZ_DATA = { YEARS, SUBJECTS, SUBJECT_META, COURSES, TYPE_STYLES };
