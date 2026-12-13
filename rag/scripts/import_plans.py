#!/usr/bin/env python3
"""Add the thematic plans (plans thématiques) to the RAG corpus.

Input: scraper/outputs/plans/plans.json (scraper/scrape_plans.py) and the book measures
(data/programme/mesures.jsonl, scripts/import_programme.py).
Output: data/programme/plans.jsonl, plans-report.json and plans-correspondances.json.

A plan has three moments, kept in `role`:
- constat: current situation and record of the governments (context, never a measure);
- strategie: orientations (context, never a measure);
- in the measure parts, list items become measures (type `mesure`, categorie `plan`, nested
  items `sous_mesure`), prose paragraphs become `proposition` texts (many commitments are
  written as prose: « Nous rétablirons l’Observatoire de la laïcité »), boxes become `encart`.

The plans and the book agree: the more precise wording is kept. Each plan measure is compared
with the book: a near-identical measure gets `equivalent_livre` and `version_retenue` (`plan`
when its text is more detailed, otherwise `livre`; retrieval then shows that version only), a
close one gets `mesure_du_livre` (the book's measure is sent alongside it; the instructions
combine their details and keep the book only on a flagrant contradiction). The pairs are listed
in plans-correspondances.json for human review.

IDs: pl-sante-c-t004 (constat), pl-sante-s-t002 (stratégie), pl-sante-m07-m003 (measure 3 of
the 7th measure subsection), pl-sante-m07-t001 (text of that subsection).
"""
import argparse
from difflib import SequenceMatcher
import hashlib
import json
from pathlib import Path
import re
import sys
import unicodedata

ROOT = Path(__file__).resolve().parent
sys.path.insert(0, str(ROOT))
from import_programme import normalise, sha, write_jsonl  # noqa: E402

LABELS = {'ruralite': 'Ruralités', 'esr': 'Enseignement supérieur, recherche et formation', 'sante': 'Santé',
          'pauvrete': 'Pauvreté', 'enfance': 'Enfance', 'mer': 'Mer', 'feminisme': 'Féminisme', 'handicap': 'Handicap',
          'eau': 'Eau', 'condition-animale': 'Condition animale', 'laicite': 'Laïcité', 'outre-mer': 'Outre-mer'}
NUMBERING = re.compile(r'^\s*(?:[IVX]+\.|\d+(?:\.\d+)*\.?)\s*[–-]?\s*')
CONNECTOR = 160          # a paragraph this short ending with « : » only introduces the list after it
EQUIVALENT, CLOSE = 0.85, 0.6
STOP = set('a au aux avec ce ces dans de des du en et la le les leur leurs l d un une par pour sur qui que nous notre nos plus son sa ses est sont'.split())


def clean(text: str, keep_lines=False) -> str:
    text = normalise(text) if keep_lines else normalise(text.replace('\n', ' '))
    return '\n'.join(normalise(line) for line in text.split('\n')) if keep_lines else text


def title(text: str) -> str:
    return NUMBERING.sub('', clean(text)).strip()


def plan_rows(plan):
    slug, code = plan['slug'], plan['slug'].replace('-', '')
    label = LABELS.get(slug, title(plan['titre']))
    base = {'document': 'plan', 'plan': slug, 'plan_label': f'Plan {label}', 'plan_titre': clean(plan['titre']),
            'source_url': plan['url_source'], 'pdf_url': plan['pdf_url']}
    rows, counters, measure_part = [], {}, 0

    def emit(part, kind, raw, **fields):
        counters[(part, kind)] = counters.get((part, kind), 0) + 1
        keep = fields.get('role') == 'encart'
        row = {'id': f'pl-{code}-{part}-{kind}{counters[(part, kind)]:03d}', 'texte': clean(raw, keep), 'texte_source': raw,
               **base, **fields}
        rows.append(row)
        return row

    for partie in plan['parties']:
        role, part_title = partie['role'], title(partie['titre'])
        section, heading, changed = part_title, None, True
        if role != 'mesures':
            part = role[0]  # c (constat), s (stratégie)
        blocs = partie['blocs']
        for n, bloc in enumerate(blocs):
            if bloc['type'] == 'titre':
                if bloc['niveau'] == 3:
                    section, heading = title(bloc['texte']), None
                else:
                    heading = title(bloc['texte'])
                changed = True
                continue
            if role == 'mesures' and changed:
                measure_part += 1
                part = f'm{measure_part:02d}'
            changed = False
            context = {'partie': part_title, 'section': f"{base['plan_label']} — {section}",
                       'sous_section': heading or section, 'section_id': f'pl-{code}', 'sous_section_id': f'pl-{code}-{part}'}
            text_role = 'proposition' if role == 'mesures' else role
            if bloc['type'] == 'paragraphe':
                following = blocs[n + 1] if n + 1 < len(blocs) else None
                connector = bloc['texte'].rstrip().endswith(':') and following and following['type'] == 'liste'
                if connector and len(bloc['texte']) <= CONNECTOR:
                    continue  # kept as the list's introduction
                emit(part, 't', bloc['texte'], type='texte_explicatif', role=text_role, **context)
            elif bloc['type'] == 'encart':
                emit(part, 't', bloc['texte'], type='texte_explicatif', role='encart', **context)
            elif bloc['type'] == 'liste':
                previous = blocs[n - 1] if n else None
                intro = clean(previous['texte']) if previous and previous['type'] == 'paragraphe' and previous['texte'].rstrip().endswith(':') else None
                extra = {'introduction': intro} if intro else {}
                for item in bloc['items']:
                    if role != 'mesures':
                        raw = item['texte'] + ''.join(f"\n– {s['texte']}" for s in item['sous_items'])
                        emit(part, 't', raw, type='texte_explicatif', role=role, **context, **extra)
                        continue
                    parent = emit(part, 'm', item['texte'], type='mesure', categorie='plan', role='mesure',
                                  parent_id=None, sous_mesures_ids=[], **context, **extra)
                    for sub in item['sous_items']:
                        child = emit(part, 'm', sub['texte'] + ''.join(f"\n– {s['texte']}" for s in sub['sous_items']),
                                     type='mesure', categorie='sous_mesure', role='mesure', parent_id=parent['id'],
                                     sous_mesures_ids=[], **context, **extra)
                        parent['sous_mesures_ids'].append(child['id'])
    return rows


def plain(text):
    text = ''.join(c for c in unicodedata.normalize('NFKD', text.lower()) if not unicodedata.combining(c))
    words = [w for w in re.findall(r'[a-z0-9]+', text) if w not in STOP]
    # The plans often write « Nous interdirons » where the book writes « Interdire ».
    return [w for w in words if w not in {'nous', 'allons', 'gouvernement', 'insoumis'}]


def correspondences(plan_measures, book_measures):
    """Best book measure for each plan measure: (score, book id), by word overlap then diff ratio."""
    index = {}
    book = {r['id']: plain(r['texte']) for r in book_measures}
    for identifier, words in book.items():
        for w in set(words):
            index.setdefault(w, set()).add(identifier)
    frequency = {w: len(ids) for w, ids in index.items()}
    result = {}
    for row in plan_measures:
        words = plain(row['texte'])
        candidates = {}
        for w in set(words):
            if frequency.get(w, 999) <= 40:  # rare words only: shared vocabulary says nothing
                for identifier in index[w]:
                    candidates[identifier] = candidates.get(identifier, 0) + 1
        best = (0.0, None)
        for identifier, shared in sorted(candidates.items(), key=lambda x: (-x[1], x[0]))[:25]:
            score = SequenceMatcher(None, ' '.join(words), ' '.join(book[identifier]), autojunk=False).ratio()
            best = max(best, (score, identifier))
        result[row['id']] = best
    return result


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--source', type=Path, default=ROOT.parents[1] / 'scraper/outputs/plans')
    parser.add_argument('--output', type=Path, default=ROOT.parent / 'data/programme')
    args = parser.parse_args()
    plans_path = args.source / 'plans.json'
    data = json.loads(plans_path.read_text(encoding='utf-8'))
    if not data['controle_exhaustivite']['extraction_complete']:
        raise SystemExit("L'extraction des plans n'est pas complète : voir rapport_plans.json")
    rows = [row for plan in data['plans'] for row in plan_rows(plan)]
    book_path = args.output / 'mesures.jsonl'
    book_rows = [json.loads(line) for line in book_path.read_text(encoding='utf-8').splitlines() if line.strip()]
    book_by_id = {r['id']: r for r in book_rows}
    measures = [r for r in rows if r['type'] == 'mesure']
    pairs = correspondences(measures, book_rows)
    review = []
    for row in measures:
        score, identifier = pairs[row['id']]
        if score >= EQUIVALENT:
            row['equivalent_livre'] = identifier
            book = book_by_id[identifier]
            # The more precise wording: the plan's when it adds content words, unless the book measure
            # announces sub-measures (its wording then only introduces them).
            stems = lambda text: {w[:5] for w in plain(text) if len(w) > 2}
            more = len(stems(row['texte']) - stems(book['texte'])) >= 2 and not book['sous_mesures_ids']
            row['version_retenue'] = 'plan' if more else 'livre'
        elif score >= CLOSE:
            row['mesure_du_livre'] = identifier
        if score >= CLOSE:
            review.append({'score': round(score, 3), 'relation': 'equivalente' if score >= EQUIVALENT else 'proche',
                           'version_retenue': row.get('version_retenue'),
                           'plan': row['id'], 'texte_plan': row['texte'], 'livre': identifier, 'texte_livre': book_by_id[identifier]['texte']})
    identifiers = [r['id'] for r in rows]
    if len(identifiers) != len(set(identifiers)) or set(identifiers) & set(book_by_id) or not all(r['texte'] for r in rows):
        raise SystemExit('Identifiant dupliqué ou texte vide')
    write_jsonl(args.output / 'plans.jsonl', rows)
    review.sort(key=lambda r: -r['score'])
    (args.output / 'plans-correspondances.json').write_text(json.dumps(review, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
    by_plan = {}
    for r in rows:
        stats = by_plan.setdefault(r['plan'], {'mesures': 0, 'constat': 0, 'strategie': 0, 'proposition': 0, 'encart': 0})
        stats['mesures' if r['type'] == 'mesure' else r['role']] += 1
    summary = {'source': data['url_source'], 'extrait_le': data['extrait_le'],
               'fichier_source_sha256': sha(plans_path), 'mesures_du_livre_sha256': hashlib.sha256(book_path.read_bytes()).hexdigest(),
               'plans': len(data['plans']), 'passages': len(rows), 'mesures': len(measures),
               'equivalentes_au_livre': sum('equivalent_livre' in r for r in measures),
               'equivalentes_version_du_plan': sum(r.get('version_retenue') == 'plan' for r in measures),
               'proches_du_livre': sum('mesure_du_livre' in r for r in measures), 'par_plan': by_plan}
    (args.output / 'plans-report.json').write_text(json.dumps(summary, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(json.dumps(summary, ensure_ascii=False, indent=2))


if __name__ == '__main__':
    main()
