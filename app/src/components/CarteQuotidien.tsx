import { Check } from 'lucide-react';
import { REPERES_DU_QUOTIDIEN } from '../content/carteQuotidien';
import { LIEUX_DU_QUOTIDIEN } from '../content/quotidien';
import { lienQuotidien } from '../lib/navigation';

export function CarteQuotidien({ lieuActif }: { lieuActif?: string }) {
  return (
    <div className="quotidien-carte">
      <div className="quotidien-paysage" aria-hidden="true">
        <div className="quotidien-voie" />
        <div className="quotidien-rue" />
        <div className="quotidien-place" />
        <div className="quotidien-parc" />
        <div className="quotidien-champs" />
      </div>
      <ul className="quotidien-reperes" aria-label="Lieux sur la carte">
        {LIEUX_DU_QUOTIDIEN.map((lieu) => {
          const { x, y, Icone, teinte } = REPERES_DU_QUOTIDIEN[lieu.id];
          const actif = lieu.id === lieuActif;
          return (
            <li key={lieu.id} style={{ left: `${x}%`, top: `${y}%` }}>
              <a href={lienQuotidien(lieu.axe, lieu.id)} data-zone={lieu.id} aria-current={actif ? 'location' : undefined}>
                <span className="quotidien-repere-icone" data-teinte={teinte}>
                  <Icone aria-hidden="true" strokeWidth={1.8} />
                  {actif && <Check className="quotidien-repere-actif" aria-hidden="true" size={16} />}
                </span>
                <span className="quotidien-repere-nom">{lieu.titre}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
