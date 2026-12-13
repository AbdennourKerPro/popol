#!/usr/bin/env python3
"""Extraction des plans thématiques (documents complémentaires de L'Avenir en commun).

Source : https://melenchon2027.fr/programme/plans-thematiques/ et une page HTML par plan.
Le contenu d'un plan est le bloc WordPress `.elementor-widget-theme-post-content` :
titres h2 à h5, paragraphes, listes (imbriquées ou non) et encadrés (`figure.encart`).

Chaque plan suit le même plan en trois temps, repéré par l'ordre des h2 :
1. le constat (situation actuelle et bilan des gouvernements),
2. la stratégie,
3. puis une ou plusieurs parties de mesures (« Comment nous allons… »).

Le texte est repris tel quel (même convention que scrape.py) ; les réponses HTML sont
archivées dans outputs/plans/sources avec leur empreinte SHA-256.
"""
from __future__ import annotations

import argparse
import logging
import re
from collections import Counter
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import urljoin

from bs4 import Tag

from scrape import Client, dump, text

INDEX = 'https://melenchon2027.fr/programme/plans-thematiques/'
CONTENT = '.elementor-widget-theme-post-content'
ROLES = ('constat', 'strategie')  # puis « mesures » pour les h2 suivants
BULLET = re.compile(r'^\s*[•●▪]\s*')
LOG = logging.getLogger('plans')


def slug_of(url):
    return url.rstrip('/').split('/')[-1]


def discover(index):
    """URLs des plans liés depuis la page d'index, dans l'ordre de la page."""
    urls = []
    for a in index.select('a[href]'):
        url = urljoin(INDEX, a['href']).split('#')[0].rstrip('/') + '/'
        if '/plans-thematiques/' in url and url.rstrip('/') != INDEX.rstrip('/') and url not in urls:
            urls.append(url)
    return urls


def strong_only(node):
    """Paragraphe entièrement en gras : intertitre et non texte."""
    bold = node.find(['strong', 'b'])
    return bold is not None and text(node) and text(node) == text(bold) and len(text(node)) <= 160


def list_items(node):
    """Éléments d'une liste, avec leurs sous-éléments (listes imbriquées)."""
    items = []
    for li in node.find_all('li', recursive=False):
        copy = Tag(name='li')
        nested = []
        for child in li.children:
            if isinstance(child, Tag) and child.name in ('ul', 'ol'):
                nested.extend(list_items(child))
            else:
                copy.append(child.__copy__() if isinstance(child, Tag) else str(child))
        items.append({'texte': text(copy), 'sous_items': nested})
    return items


BLOCKS = ['p', 'li', 'td', 'th', 'h2', 'h3', 'h4', 'h5', 'h6', 'figcaption']


def block_text(node):
    """Texte d'un encadré : un bloc (paragraphe, ligne de liste, cellule) par ligne."""
    leaves = [n for n in node.find_all(BLOCKS) if not n.find(BLOCKS)]
    lines = [text(n) for n in leaves if text(n)]
    return '\n'.join(lines) if lines else text(node)


def count_items(items):
    return sum(1 + count_items(i['sous_items']) for i in items)


def extract(soup, url):
    """Un plan en parties (h2) et blocs ordonnés ; les erreurs de structure sont levées."""
    container = soup.select_one(CONTENT)
    if container is None:
        raise ValueError(f'Contenu du plan absent : {url}')
    for br in container.find_all('br'):
        br.replace_with('\n')  # sinon deux lignes se collent (« région).C’est »)
    title = soup.select_one('h1')
    pdf = sorted({a['href'] for a in soup.select('a[href]')
                  if a['href'].lower().endswith('.pdf') and '/uploads/' in a['href'] and 'FRONT-POPULAIRE' not in a['href']})
    parties, unknown, warnings, bullets = [], [], [], []
    for node in container.find_all(recursive=False):
        name, classes = node.name, node.get('class') or []
        if name == 'h2':
            parties.append({'titre': text(node), 'blocs': []})
            continue
        if not parties:
            if text(node):
                warnings.append(f'Ignoré avant le premier h2 : {text(node)[:80]}')
            continue
        blocs = parties[-1]['blocs']
        if name in ('h3', 'h4', 'h5', 'h6'):
            blocs.append({'type': 'titre', 'niveau': int(name[1]), 'texte': text(node)})
        elif name == 'p':
            raw = text(node)
            if not raw:
                continue
            if BULLET.match(raw):
                # Puces tapées à la main : regroupées en une liste.
                item = {'texte': BULLET.sub('', raw), 'sous_items': []}
                if bullets and bullets[-1] is blocs[-1]:
                    blocs[-1]['items'].append(item)
                else:
                    blocs.append({'type': 'liste', 'ordonnee': False, 'items': [item]})
                    bullets.append(blocs[-1])
            elif strong_only(node):
                blocs.append({'type': 'titre', 'niveau': 6, 'texte': raw})
            else:
                blocs.append({'type': 'paragraphe', 'texte': raw})
        elif name in ('ul', 'ol'):
            blocs.append({'type': 'liste', 'ordonnee': name == 'ol', 'items': list_items(node)})
        elif name == 'figure' and 'encart' in classes:
            blocs.append({'type': 'encart', 'texte': block_text(node)})
        elif text(node):
            unknown.append(f'Élément non classé <{name} class="{" ".join(classes)}"> : {text(node)[:80]}')
    if len(parties) < 3:
        unknown.append(f'Moins de trois parties h2 ({len(parties)}) : constat, stratégie et mesures attendus')
    for i, partie in enumerate(parties):
        partie['role'] = ROLES[i] if i < len(ROLES) else 'mesures'
    # Contrôle d'exhaustivité : chaque élément de liste du DOM est exporté une fois.
    # Les listes des encadrés font partie du texte de l'encadré.
    dom_items = sum(1 for li in container.find_all('li') if not li.find_parent('figure', class_='encart'))
    exported = sum(count_items(b['items']) for p in parties for b in p['blocs'] if b['type'] == 'liste' and b not in bullets)
    if dom_items != exported:
        unknown.append(f'Éléments de liste DOM/export différents : {dom_items}/{exported}')
    return {'slug': slug_of(url), 'titre': text(title) if title else '', 'url_source': url,
            'pdf_url': pdf[0] if pdf else None, 'parties': parties}, unknown, warnings


def run(args):
    output = args.output.resolve()
    output.mkdir(parents=True, exist_ok=True)
    client = Client(output, args.delay, args.timeout, args.retries, args.refresh)
    client.required = 'body'  # pages Elementor : pas d'élément main ; le contenu est contrôlé par extract()
    index = client.get(INDEX)
    if index is None:
        raise RuntimeError("Impossible de charger la page d'index des plans")
    urls = discover(index)
    if not urls:
        raise ValueError("Aucun plan trouvé sur la page d'index")
    plans, errors, warnings = [], {}, {}
    for url in urls:
        soup = client.get(url)
        if soup is None:
            continue
        try:
            plan, problems, notes = extract(soup, url)
        except ValueError as exc:
            errors[url] = [str(exc)]
            continue
        if problems:
            errors[url] = problems
        if notes:
            warnings[url] = notes
        plans.append(plan)
    blocks = Counter(b['type'] for p in plans for partie in p['parties'] for b in partie['blocs'])
    items = {p['slug']: sum(count_items(b['items']) for partie in p['parties'] for b in partie['blocs'] if b['type'] == 'liste'
                            and partie['role'] == 'mesures') for p in plans}
    report = {'plans_attendus': len(urls), 'plans_extraits': len(plans),
              'plans': [{'slug': p['slug'], 'titre': p['titre'], 'pdf': p['pdf_url'],
                         'parties': [f"{x['role']} : {x['titre']}" for x in p['parties']]} for p in plans],
              'blocs_par_type': dict(blocks), 'elements_de_liste_des_parties_mesures': items,
              'erreurs_reseau': client.errors, 'erreurs_structure': errors, 'avertissements': warnings}
    report['extraction_complete'] = len(plans) == len(urls) and not client.errors and not errors
    result = {'schema_version': '1.0', 'url_source': INDEX, 'extrait_le': datetime.now(timezone.utc).isoformat(),
              'convention_texte': 'Texte DOM sans reformulation; espaces Unicode conservés; blancs de bord retirés. HTML et réponses sources archivés.',
              'plans': plans, 'controle_exhaustivite': report}
    dump(output / 'plans.json', result)
    dump(output / 'rapport_plans.json', report)
    dump(output / 'sources' / 'manifest.json', [{k: v for k, v in p.items() if k != 'soup'} for p in client.pages.values()])
    LOG.info('Bilan : %s/%s plans ; complet=%s. Voir rapport_plans.json.', len(plans), len(urls), report['extraction_complete'])
    return 0 if report['extraction_complete'] else 1


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument('--output', type=Path, default=Path(__file__).parent / 'outputs' / 'plans')
    parser.add_argument('--delay', type=float, default=1.0, help='Pause minimale entre requêtes (s)')
    parser.add_argument('--timeout', type=float, default=30)
    parser.add_argument('--retries', type=int, default=4)
    parser.add_argument('--refresh', action='store_true', help='Retélécharger les sources au lieu du cache local')
    args = parser.parse_args()
    logging.basicConfig(level=logging.INFO, format='%(asctime)s %(levelname)s %(message)s')
    try:
        return run(args)
    except (RuntimeError, ValueError, OSError) as exc:
        LOG.error('%s', exc)
        return 1


if __name__ == '__main__':
    raise SystemExit(main())
