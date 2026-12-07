import { ChevronDown } from 'lucide-react';
import { useId, type Ref } from 'react';
import type { ZoneQuotidien } from '../content/quotidien';
import { mesure, phrase } from '../lib/programme';
import { MeasureQuote } from './common';

export function FicheZoneQuotidien({ zone, titreRef }: { zone: ZoneQuotidien; titreRef: Ref<HTMLHeadingElement> }) {
  const idTitre = useId();
  return (
    <section className="quotidien-fiche" aria-labelledby={idTitre}>
      <h2 id={idTitre} ref={titreRef} tabIndex={-1}>{zone.titre}</h2>
      <p className="quotidien-question">{zone.question}</p>
      <h3>Mesures principales</h3>
      <ul className="quotidien-mesures">
        {zone.principales.map((id, index) => <MesureZone key={id} id={id} numero={index + 1} />)}
      </ul>
      <details className="quotidien-complements">
        <summary>
          <span className="quotidien-details-entete">
            <span className="quotidien-complements-ouvrir">Voir les {zone.complements.length} autres mesures</span>
            <span className="quotidien-complements-fermer">Masquer les autres mesures</span>
            <ChevronDown size={18} aria-hidden="true" />
          </span>
        </summary>
        <ul className="quotidien-mesures">
          {zone.complements.map((id, index) => <MesureZone key={id} id={id} numero={zone.principales.length + index + 1} />)}
        </ul>
      </details>
    </section>
  );
}

function MesureZone({ id, numero }: { id: string; numero: number }) {
  const idApercu = useId();
  const idLire = useId();
  const proposition = mesure(id);
  const apercu = phrase(proposition);
  const citation = <MeasureQuote mesure={proposition} compact contexteSource={`Source de la proposition ${numero}`} />;

  return (
    <li className="quotidien-mesure">
      {apercu === proposition.texte ? citation : (
        <>
          <p id={idApercu}>{apercu}</p>
          <details className="quotidien-citation">
            <summary aria-labelledby={`${idLire} ${idApercu}`}>
              <span className="quotidien-details-entete">
                <span id={idLire}>Lire la mesure</span>
                <ChevronDown size={16} aria-hidden="true" />
              </span>
            </summary>
            {citation}
          </details>
        </>
      )}
    </li>
  );
}
