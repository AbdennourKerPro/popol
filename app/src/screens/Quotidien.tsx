import { ArrowLeft, ArrowRight, BookOpen, Clock3, List, Map, MapPin, Sprout } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { CarteQuotidien } from '../components/CarteQuotidien';
import { FicheZoneQuotidien } from '../components/FicheZoneQuotidien';
import { Footnote, Header } from '../components/common';
import { AXES_DU_QUOTIDIEN, ZONES_DU_QUOTIDIEN, type AxeQuotidien, type ZoneQuotidien } from '../content/quotidien';
import { lienQuotidien } from '../lib/navigation';
import '../styles/quotidien.css';

const ICONES_AXES = { lieux: MapPin, moments: Clock3, vie: Sprout };
const AXES = ['lieux', 'moments', 'vie'] as const;
const PETIT_ECRAN = '(max-width: 800px)';

export function Quotidien({ axe, zone, onHome }: { axe: AxeQuotidien; zone?: ZoneQuotidien; onHome: () => void }) {
  const [vue, setVue] = useState<'carte' | 'liste'>();
  const titre = useRef<HTMLHeadingElement>(null);
  const selection = useRef<HTMLDivElement>(null);
  const zonePrecedente = useRef<ZoneQuotidien>(undefined);
  const lieux = axe === 'lieux';

  useEffect(() => {
    const precedente = zonePrecedente.current;
    zonePrecedente.current = zone;
    if (zone) {
      titre.current?.focus();
    } else if (precedente?.axe === axe) {
      const liens = selection.current?.querySelectorAll<HTMLAnchorElement>('a[data-zone]');
      Array.from(liens ?? []).find((lien) => lien.dataset.zone === precedente.id && lien.getClientRects().length > 0)?.focus();
    }
  }, [axe, zone]);

  function changerVue() {
    const vueAffichee = vue ?? (window.matchMedia(PETIT_ECRAN).matches ? 'liste' : 'carte');
    setVue(vueAffichee === 'carte' ? 'liste' : 'carte');
  }

  return (
    <div className="page">
      <Header onHome={onHome} />
      <main className="quotidien-main">
        <h1>Le programme <span className="marker">au quotidien</span></h1>
        <p className="lede">Choisis un lieu, un moment ou une étape de vie pour découvrir les propositions du programme.</p>

        <nav className="quotidien-axes" aria-label="Explorer le programme au quotidien">
          {AXES.map((entree) => {
            const Icone = ICONES_AXES[entree];
            return (
              <a key={entree} href={lienQuotidien(entree)} aria-current={axe === entree ? 'location' : undefined}>
                <Icone size={19} aria-hidden="true" />{AXES_DU_QUOTIDIEN[entree].titre}
              </a>
            );
          })}
        </nav>

        <div className="quotidien-parcours" data-axe={axe} data-zone-active={Boolean(zone)}>
          <div className="quotidien-selection" ref={selection} data-vue={vue}>
            {lieux && (
              <>
                <button className="quotidien-changer-vue" type="button" onClick={changerVue}>
                  <span className="quotidien-texte-carte"><Map size={18} aria-hidden="true" />Afficher la carte</span>
                  <span className="quotidien-texte-liste"><List size={18} aria-hidden="true" />Afficher la liste</span>
                </button>
                <CarteQuotidien lieuActif={zone?.id} />
              </>
            )}
            <ul className={lieux ? 'quotidien-liste' : 'quotidien-frise'} aria-label={AXES_DU_QUOTIDIEN[axe].titre}>
              {ZONES_DU_QUOTIDIEN.filter((entree) => entree.axe === axe).map((entree) => (
                <li key={entree.id}>
                  <a href={lienQuotidien(axe, entree.id)} data-zone={entree.id} aria-current={entree.id === zone?.id ? 'location' : undefined}>
                    {entree.titre}<ArrowRight size={16} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {zone && (
            <div className="quotidien-detail">
              <a className="quotidien-retour" href={lienQuotidien(axe)}><ArrowLeft size={18} aria-hidden="true" />{AXES_DU_QUOTIDIEN[axe].retour}</a>
              <FicheZoneQuotidien key={lienQuotidien(axe, zone.id)} zone={zone} titreRef={titre} />
            </div>
          )}
        </div>

        <a className="btn btn-secondary quotidien-explorer" href="#explorer">
          <BookOpen size={18} aria-hidden="true" /> Parcourir toutes les mesures
        </a>
      </main>
      <Footnote />
    </div>
  );
}
