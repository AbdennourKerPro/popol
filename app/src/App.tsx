import { useEffect, useState } from 'react';
import { Game } from './game/Game';
import { Militant } from './militant/Militant';
import { Home } from './screens/Home';
import { Explorer } from './screens/Explorer';
import { Mentions } from './screens/Mentions';
import { Quotidien } from './screens/Quotidien';
import { lireRoute } from './lib/navigation';

export default function App() {
  const [hash, setHash] = useState(() => window.location.hash);
  const route = lireRoute(hash);

  useEffect(() => {
    const sync = () => setHash(window.location.hash);
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [route.page]);

  const go = (next: string) => {
    window.location.hash = next;
    setHash(window.location.hash);
  };

  const onHome = () => go('');
  const onExplore = () => go('explorer');
  if (route.page === 'jeu') return <Game onHome={onHome} onExplore={onExplore} />;
  if (route.page === 'quotidien') return <Quotidien axe={route.axe} zone={route.zone} onHome={onHome} />;
  if (route.page === 'explorer') return <Explorer onHome={onHome} />;
  if (route.page === 'mentions') return <Mentions onHome={onHome} />;
  if (route.page === 'militant') return <Militant onHome={onHome} onExplore={onExplore} />;
  return <Home />;
}
