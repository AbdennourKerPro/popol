import { useState } from 'react';

interface Props { message?: string; onLogin: (username: string, password: string) => Promise<void> }

/** Sign-in of the closed beta: accounts are created by the administrator, there is no sign-up. */
export default function Connexion({ message, onLogin }: Props) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const submit = async () => {
    if (busy || !username.trim() || !password) return;
    setBusy(true); setError('');
    try { await onLogin(username.trim(), password); }
    catch (e) { setError(e instanceof Error ? e.message : 'Connexion impossible.'); setBusy(false); }
  };
  return (
    <section className="connexion" aria-labelledby="connexion-titre">
      <h1 id="connexion-titre">Connexion à Chati</h1>
      <p>Cette bêta est fermée. Utilisez l’identifiant et le mot de passe qui vous ont été transmis.</p>
      {message && <p className="etat" role="status">{message}</p>}
      <form onSubmit={e => { e.preventDefault(); void submit(); }}>
        <label htmlFor="identifiant">Identifiant</label>
        <input id="identifiant" name="username" autoComplete="username" autoCapitalize="none" spellCheck={false}
          value={username} onChange={e => setUsername(e.target.value)} required maxLength={64} />
        <label htmlFor="mot-de-passe">Mot de passe</label>
        <input id="mot-de-passe" name="password" type="password" autoComplete="current-password"
          value={password} onChange={e => setPassword(e.target.value)} required maxLength={200} />
        {error && <p className="etat" role="alert">{error}</p>}
        <button className="bouton bouton-plein" type="submit" disabled={busy || !username.trim() || !password}>
          {busy ? 'Connexion…' : 'Se connecter'}
        </button>
      </form>
    </section>
  );
}
