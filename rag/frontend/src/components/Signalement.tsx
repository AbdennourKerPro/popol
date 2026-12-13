import { useEffect, useRef, useState } from 'react';
import { Check, X } from 'lucide-react';
import { myReports, sendReport } from '../lib/api';
import { CATEGORIES, categoryLabel, reportDate, statusLabel } from '../lib/reports';
import type { Report, ReportCategory, ReportContext } from '../lib/types';

interface Props {
  /** The answer the report is about, when it was opened from an answer. */
  context: ReportContext | null;
  onClose: () => void;
}

/** Dialog « Signaler un problème »: a report sent to the administrators, and the account's previous reports. */
export default function Signalement({ context, onClose }: Props) {
  const [category, setCategory] = useState<ReportCategory>(context ? 'reponse' : 'bug');
  const [message, setMessage] = useState('');
  const [attach, setAttach] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);
  const [history, setHistory] = useState<Report[] | null>(null);
  const dialog = useRef<HTMLDivElement>(null);

  useEffect(() => { myReports().then(setHistory).catch(() => setHistory([])); }, [sent]);
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    dialog.current?.querySelector<HTMLElement>('textarea, button')?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key !== 'Tab') return;
      const elements = [...(dialog.current?.querySelectorAll<HTMLElement>('button:not(:disabled), textarea, input, summary') ?? [])];
      const first = elements[0], last = elements.at(-1);
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('keydown', onKey); previous?.focus(); };
  }, [onClose]);

  async function submit() {
    if (busy || message.trim().length < 5) return;
    setBusy(true); setError('');
    try {
      await sendReport(category, message.trim(), context && attach ? context : null);
      setSent(true); setMessage('');
    } catch (e) { setError(e instanceof Error ? e.message : 'Le signalement n’a pas pu être envoyé.'); }
    finally { setBusy(false); }
  }

  return (
    <div className="info-overlay" onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="info-dialog signalement" role="dialog" aria-modal="true" aria-labelledby="signalement-titre" ref={dialog}>
        <button className="icon-button info-close" onClick={onClose} aria-label="Fermer"><X size={20} /></button>
        <span className="eyebrow">AIDER À AMÉLIORER CHATI</span>
        <h2 id="signalement-titre">Signaler un problème</h2>
        {sent ? (
          <div className="signalement-merci" role="status">
            <Check size={18} /><p>Merci ! Votre signalement est transmis à l’équipe. Son suivi s’affiche ci-dessous.</p>
            <button className="bouton bouton-texte" onClick={() => setSent(false)}>Signaler autre chose</button>
          </div>
        ) : (
          <form onSubmit={e => { e.preventDefault(); void submit(); }}>
            <fieldset className="signalement-categories">
              <legend>De quoi s’agit-il ?</legend>
              {CATEGORIES.map(c => (
                <button key={c.id} type="button" className="coche" aria-pressed={category === c.id} title={c.hint}
                  onClick={() => setCategory(c.id)}>{c.label}</button>
              ))}
            </fieldset>
            <label htmlFor="signalement-message">Décrivez ce qui s’est passé</label>
            <textarea id="signalement-message" rows={5} maxLength={4000} value={message} onChange={e => setMessage(e.target.value)}
              placeholder={CATEGORIES.find(c => c.id === category)?.hint} required />
            {context && (
              <label className="signalement-joindre">
                <input type="checkbox" checked={attach} onChange={e => setAttach(e.target.checked)} />
                <span>Joindre la question et la réponse concernées
                  <small>« {context.question.slice(0, 90)}{context.question.length > 90 ? '…' : ''} »</small></span>
              </label>
            )}
            {error && <p className="etat" role="alert">{error}</p>}
            <button className="bouton bouton-plein" type="submit" disabled={busy || message.trim().length < 5}>
              {busy ? 'Envoi…' : 'Envoyer le signalement'}
            </button>
            <p className="info-small">Votre signalement est rattaché à votre compte et lu par les administrateurs de la bêta.</p>
          </form>
        )}
        {!!history?.length && (
          <details className="signalement-historique" open={sent}>
            <summary>Vos signalements ({history.length})</summary>
            <ul>
              {history.map(r => (
                <li key={r.id}>
                  <div className="signalement-ligne">
                    <span>{categoryLabel(r.category)} · {reportDate(r.created_at)}</span>
                    <span className={`statut statut-${r.status}`}>{statusLabel(r.status)}</span>
                  </div>
                  <p>{r.message}</p>
                  {r.reply && <p className="signalement-reponse"><strong>Réponse de l’équipe :</strong> {r.reply}</p>}
                </li>
              ))}
            </ul>
          </details>
        )}
      </div>
    </div>
  );
}
