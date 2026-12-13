import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Box, Eye, EyeOff, Minimize, BookOpen, List, Maximize, Minus, Plus, Pause, Play, X } from 'lucide-react';
import { MeasureQuote, Footnote } from '../components/common';
import { LIEUX_DU_QUOTIDIEN as lieux, quartiers, type Quartier, type Lieu } from '../content/quotidien';
import { mesure } from '../lib/programme';
import { VieDeRue } from '../components/VieDeRue';
import '../styles/quotidien.css';

const route = () => window.location.hash.split('/').slice(1);
const url = (lieu: Lieu, scene = lieu.scenes[0]) => '#quotidien/' + lieu.id + '/' + scene.id;

const secteurs = Object.keys(quartiers) as Quartier[];

function Plan({ lieu, pause, togglePause }: { lieu?: Lieu; pause: boolean; togglePause: () => void }) {
  const cadre = useRef<HTMLDivElement>(null);
  const dessin = useRef<HTMLDivElement>(null);
  const decor = useRef<HTMLDivElement>(null);
  const repere = useRef<HTMLSpanElement>(null);
  const [zoom, setZoom] = useState(1);
  const [noms, setNoms] = useState(true);
  const [erreur, setErreur] = useState(false);
  const drag = useRef<{ x: number; y: number; left: number; top: number; moved: boolean } | null>(null);
  const centre = useRef({ x: window.innerWidth <= 760 ? .35 : .5, y: .54 });

  function situer() {
    const el = cadre.current, rect = repere.current;
    if (!el || !rect || zoom === 0 || lieu) return;
    centre.current = {
      x: (el.scrollLeft + el.clientWidth / 2) / dessin.current!.offsetWidth,
      y: (el.scrollTop + el.clientHeight / 2) / dessin.current!.offsetHeight,
    };
    Object.assign(rect.style, {
      left: el.scrollLeft / dessin.current!.offsetWidth * 100 + '%',
      top: el.scrollTop / dessin.current!.offsetHeight * 100 + '%',
      width: el.clientWidth / dessin.current!.offsetWidth * 100 + '%',
      height: el.clientHeight / dessin.current!.offsetHeight * 100 + '%',
    });
  }

  useLayoutEffect(() => {
    const el = cadre.current, map = dessin.current;
    if (!el || !map) return;
    function frame() {
      if (!el || !map) return;
      const w = el.clientWidth, h = el.clientHeight;
      const width = map.offsetWidth, height = map.offsetHeight;
      if (!lieu) {
        decor.current!.style.transform = '';
        if (zoom) el.scrollTo(centre.current.x * width - w / 2, centre.current.y * height - h / 2);
        situer();
        return;
      }
      // Le décor s'approche sans modifier la position de la promenade.
      const mobile = w <= 760;
      const scale = Math.max(1.25, w * 1.55 / width, h * 1.55 / height);
      const targetX = w * (mobile ? .5 : lieu.x > 50 ? .73 : .27);
      const targetY = h * (mobile ? (lieu.y > 70 ? .82 : .19) : .47);
      const x = targetX - width * scale * lieu.x / 100;
      const y = targetY - height * scale * (lieu.y - 9) / 100;
      const tx = Math.min(0, Math.max(w - width * scale, x)) + el.scrollLeft - map.offsetLeft;
      const ty = Math.min(0, Math.max(h - height * scale, y)) + el.scrollTop - map.offsetTop;
      decor.current!.style.transform = 'translate(' + tx + 'px,' + ty + 'px) scale(' + scale + ')';
    }
    frame();
    const observer = new ResizeObserver(frame);
    observer.observe(el);
    return () => observer.disconnect();
  }, [zoom, lieu]);

  if (erreur) return <div className="ville-secours"><Annuaire /></div>;
  return <section className="ville" aria-label="Plan du centre-ville et des Rives" data-focus={!!lieu} data-overview={zoom === 0}>
    <div className="ville-cadre" ref={cadre} onScroll={situer}
      tabIndex={0} role="region" aria-label="Plan défilant, utilise les flèches pour te déplacer"
      onPointerDown={e => {
        drag.current = null;
        if (e.pointerType !== 'mouse' || e.button !== 0) return;
        const el = e.currentTarget;
        drag.current = { x: e.clientX, y: e.clientY, left: el.scrollLeft, top: el.scrollTop, moved: false };
      }}
      onPointerMove={e => {
        const d = drag.current;
        if (!d || !e.buttons) return;
        const dx = e.clientX - d.x, dy = e.clientY - d.y;
        if (!d.moved && Math.hypot(dx, dy) < 5) return;
        d.moved = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        e.currentTarget.scrollTo(d.left - dx, d.top - dy);
      }}
      onClickCapture={e => { if (e.detail && drag.current?.moved) e.preventDefault(); }}>
      <div className="ville-dessin" ref={dessin} data-noms={noms || zoom === 0}
        style={{ width: zoom ? 'max(' + zoom * 112 + 'vw, ' + zoom * 150 + 'dvh)' : 'min(100vw, 115dvh)' }}>
        <div className="ville-decor" ref={decor}>
          <img src="./panorama.webp" alt="" draggable={false} onError={() => setErreur(true)} />
          <VieDeRue pause={pause} />
        </div>
        {lieux.map(l =>
          <a key={l.id} href={url(l)} draggable={false} className="ville-lieu"
            style={{ left: l.x + '%', top: l.y + '%' }}>
            <span><l.icon size={16} />{l.titre}</span>
          </a>)}
      </div>
    </div>
    <div className="ville-commandes">
      <button className="ville-repere" aria-label="Se déplacer sur la mini-carte" onClick={e => {
        const el = cadre.current!;
        const box = e.currentTarget.getBoundingClientRect();
        const x = e.detail ? (e.clientX - box.left) / box.width : .5;
        const y = e.detail ? (e.clientY - box.top) / box.height : .5;
        el.scrollTo({ left: x * el.scrollWidth - el.clientWidth / 2, top: y * el.scrollHeight - el.clientHeight / 2,
          behavior: pause ? 'instant' : 'smooth' });
      }}><span ref={repere} /></button>
      <div className="ville-zoom">
        <button aria-label={pause ? 'Animer la ville' : 'Mettre en pause les animations'} title={pause ? 'Animer la ville' : 'Pause'} onClick={togglePause}>
          {pause ? <Play size={18} /> : <Pause size={18} />}
        </button>
        <button aria-label="Afficher les enseignes" aria-pressed={noms} title={noms ? 'Masquer les enseignes' : 'Afficher les enseignes'} disabled={!zoom} onClick={() => setNoms(!noms)}>
          {noms ? <Eye size={21} /> : <EyeOff size={21} />}
        </button>
        <button aria-label="Zoom arrière" disabled={zoom === 0} onClick={() => setZoom(zoom <= 1 ? 0 : zoom - .25)}><Minus /></button>
        <button aria-label="Zoom avant" disabled={zoom >= 2} onClick={() => setZoom(zoom === 0 ? 1 : zoom + .25)}><Plus /></button>
        <button aria-label={zoom ? 'Vue d’ensemble' : 'Retour à la promenade'} title={zoom ? 'Vue d’ensemble' : 'Retour à la promenade'} onClick={() => setZoom(zoom ? 0 : 1)}>
          {zoom ? <Maximize size={19} /> : <Minimize size={19} />}
        </button>
      </div>
    </div>
  </section>;
}

function Annuaire() {
  return <nav className="ville-liste" aria-label="Tous les lieux">
    {secteurs.map(q => <section key={q}>
      <h3>{quartiers[q]}</h3>
      {lieux.filter(l => l.quartier === q).map(l => <a key={l.id} href={url(l)}><l.icon />{l.titre}<ArrowRight /></a>)}
    </section>)}
  </nav>;
}

export function Quotidien({ onHome }: { onHome: () => void }) {
  const [[id, sceneId], setRoute] = useState(route);
  const dialog = useRef<HTMLDialogElement>(null);
  const lieu = lieux.find(l => l.id === id);
  const [pause, setPause] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    const reduce = () => { if (media.matches) setPause(true); };
    media.addEventListener('change', reduce);
    return () => media.removeEventListener('change', reduce);
  }, []);
  const scene = lieu?.scenes.find(s => s.id === sceneId) ?? lieu?.scenes[0];
  useEffect(() => {
    const sync = () => setRoute(route());
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);
  useEffect(() => {
    const el = dialog.current!;
    if (id) {
      if (!el.open) el.showModal();
      el.scrollTop = 0;
      el.querySelector('h2')?.focus({ preventScroll: true });
    } else el.close();
  }, [id]);
  const close = () => { window.location.hash = 'quotidien'; };

  return <main className="quotidien" data-pause={pause}>
      <header className="ville-entete">
        <button onClick={onHome} aria-label="Retour à l’accueil"><ArrowLeft size={20} /></button>
        <h1>Le programme <span>au quotidien</span></h1>
        <a href="#quotidien/lieux" aria-label="Tous les lieux"><List size={20} /><span>Tous les lieux</span></a>
      </header>
      <Plan lieu={lieu} pause={pause} togglePause={() => setPause(!pause)} />
      <dialog ref={dialog} className="ville-fiche" data-gauche={!!lieu && lieu.x > 50} data-sud={!!lieu && lieu.y > 70} aria-labelledby="titre-lieu"
        onCancel={e => { e.preventDefault(); close(); }}
        onClick={e => { if (e.target === e.currentTarget) close(); }}>
        <div className="ville-contenu">
          <button className="ville-fermer" onClick={close} aria-label="Revenir au plan"><X /></button>
          <h2 id="titre-lieu" tabIndex={-1}>{lieu ? <><lieu.icon />{lieu.titre}</> : 'Tous les lieux'}</h2>
          {lieu && scene ? <>
            <div className="ville-scenes">
              {lieu.scenes.map(s => <a key={s.id} aria-current={scene === s ? 'page' : undefined} href={url(lieu,s)}>{s.objet}</a>)}
            </div>
            <div aria-live="polite">
              <h3>{scene.question}</h3>
              <MeasureQuote mesure={mesure(scene.mesureId)} compact />
            </div>
            <a className="ville-explorer" href={`./ville-3d.html#${lieu.id}/${scene.id}`}><Box size={18} />Voir ce lieu en 3D<ArrowRight size={18} /></a>
            <h3>Poursuivre la balade</h3>
            <nav className="ville-liste">
              {lieu.voisins.map(v => {
                const voisin = lieux.find(l => l.id === v)!;
                return <a key={v} href={url(voisin)}><voisin.icon />{voisin.titre}{voisin.quartier !== lieu.quartier && <small>{quartiers[voisin.quartier]}</small>}<ArrowRight /></a>;
              })}
            </nav>
          </> : <>
            <a className="ville-explorer" href="./ville-3d.html"><Box size={18} />Explorer la ville en 3D<ArrowRight size={18} /></a>
            <Annuaire />
            <a className="ville-explorer" href="#explorer"><BookOpen size={18} />Parcourir toutes les mesures<ArrowRight size={18} /></a>
            <Footnote />
          </>}
          <button className="back-button" onClick={close}>Revenir au plan</button>
        </div>
      </dialog>
  </main>;
}
