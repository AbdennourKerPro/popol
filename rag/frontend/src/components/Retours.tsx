import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, RefreshCw } from 'lucide-react';
import { allReports, processReport } from '../lib/api';
import { CATEGORIES, categoryLabel, reportDate, STATUSES } from '../lib/reports';
import type { Report, ReportCategory, ReportStatus } from '../lib/types';

type Filter = ReportStatus | 'ouverts' | 'tous';

/** Administrators: every account's reports, filtered by status, with a reply shown to their author. */
export default function Retours({ onBack }: { onBack: () => void }) {
  const [reports, setReports] = useState<Report[] | null>(null);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState<Filter>('ouverts');
  const [category, setCategory] = useState<ReportCategory | 'toutes'>('toutes');

  const load = () => { setError(''); allReports().then(setReports).catch(e => setError(e instanceof Error ? e.message : 'Chargement impossible.')); };
  useEffect(load, []);
  const count = (f: Filter) => (reports ?? []).filter(r => f === 'tous' || (f === 'ouverts' ? ['nouveau', 'en_cours'].includes(r.status) : r.status === f)).length;
  const shown = useMemo(() => (reports ?? []).filter(r =>
    (filter === 'tous' || (filter === 'ouverts' ? ['nouveau', 'en_cours'].includes(r.status) : r.status === filter))
    && (category === 'toutes' || r.category === category)), [reports, filter, category]);
  const replace = (report: Report) => setReports(old => old?.map(r => r.id === report.id ? report : r) ?? null);

  return (
    <section className="useful-links retours" aria-labelledby="retours-titre">
      <button className="links-back" onClick={onBack}><ArrowRight size={16} />Revenir à la conversation</button>
      <span className="eyebrow">ADMINISTRATION DE LA BÊTA</span>
      <h1 id="retours-titre">Retours des testeurs<span>.</span></h1>
      <div className="retours-filtres">
        <div role="group" aria-label="Filtrer par statut">
          {([['ouverts', 'À traiter'], ...STATUSES.map(s => [s.id, s.label]), ['tous', 'Tous']] as [Filter, string][]).map(([id, label]) => (
            <button key={id} className="coche" aria-pressed={filter === id} onClick={() => setFilter(id)}>{label} ({count(id)})</button>
          ))}
        </div>
        <div role="group" aria-label="Filtrer par type">
          {([['toutes', 'Tous les types'], ...CATEGORIES.map(c => [c.id, c.label])] as [ReportCategory | 'toutes', string][]).map(([id, label]) => (
            <button key={id} className="coche" aria-pressed={category === id} onClick={() => setCategory(id)}>{label}</button>
          ))}
          <button className="bouton bouton-texte" onClick={load}><RefreshCw size={14} />Actualiser</button>
        </div>
      </div>
      {error && <p className="etat" role="alert">{error}</p>}
      {reports === null && !error && <p>Chargement…</p>}
      {reports !== null && !shown.length && <p className="retours-vide">Aucun signalement dans cette sélection.</p>}
      <ul className="retours-liste">
        {shown.map(r => <Fiche key={r.id} report={r} onSaved={replace} />)}
      </ul>
    </section>
  );
}

function Fiche({ report, onSaved }: { report: Report; onSaved: (report: Report) => void }) {
  const [status, setStatus] = useState(report.status);
  const [reply, setReply] = useState(report.reply ?? '');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const changed = status !== report.status || reply.trim() !== (report.reply ?? '');
  async function save() {
    setBusy(true); setError('');
    try { onSaved(await processReport(report.id, status, reply.trim())); }
    catch (e) { setError(e instanceof Error ? e.message : 'Enregistrement impossible.'); }
    finally { setBusy(false); }
  }
  return (
    <li className="retours-fiche">
      <div className="signalement-ligne">
        <span><strong>{report.author_label || report.author}</strong> · {categoryLabel(report.category)} · {reportDate(report.created_at)}</span>
        <span className={`statut statut-${report.status}`}>{STATUSES.find(s => s.id === report.status)?.label}</span>
      </div>
      <p className="retours-message">{report.message}</p>
      {report.context && (
        <details className="retours-contexte">
          <summary>Question et réponse jointes</summary>
          <p><strong>Question :</strong> {report.context.question}</p>
          <p><strong>Réponse :</strong> {report.context.answer}</p>
          {!!report.context.source_ids.length && <p><strong>Sources :</strong> {report.context.source_ids.join(', ')}</p>}
        </details>
      )}
      {report.user_agent && <p className="info-small">{report.user_agent}</p>}
      <div className="retours-traitement">
        <label>Statut
          <select value={status} onChange={e => setStatus(e.target.value as ReportStatus)}>
            {STATUSES.map(s => <option key={s.id} value={s.id}>{s.label}</option>)}
          </select>
        </label>
        <label>Réponse visible par la personne
          <textarea rows={2} maxLength={2000} value={reply} onChange={e => setReply(e.target.value)} />
        </label>
        <button className="bouton bouton-plein" disabled={busy || !changed} onClick={save}>{busy ? 'Enregistrement…' : 'Enregistrer'}</button>
      </div>
      {error && <p className="etat" role="alert">{error}</p>}
    </li>
  );
}
