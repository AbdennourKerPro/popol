"""Thematic plans: import, book priority in retrieval, context sent to the generator."""
from dataclasses import replace
import json
from pathlib import Path
import re

import pytest

from chati.config import Settings
from chati.corpus import Corpus
from chati.followups import IDENTIFIER
from chati.generation import ID_IN_TEXT, source_context
from chati.retrieval import Retriever

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / 'data/programme'
PLANS = [json.loads(line) for line in (DATA / 'plans.jsonl').read_text(encoding='utf-8').splitlines() if line]


@pytest.fixture(scope='module')
def corpus():
    return Corpus(DATA)


@pytest.fixture
def retriever(corpus, tmp_path):
    settings = Settings(corpus_dir=DATA, index_dir=tmp_path, static_dir=ROOT / 'frontend/dist', mode='lexical',
                        consultation=True, api_key='', answer_cache_size=0)
    return Retriever(corpus, settings)


def test_all_twelve_plans_are_imported_with_their_three_moments():
    assert len({r['plan'] for r in PLANS}) == 12
    for plan in {r['plan'] for r in PLANS}:
        roles = {r['role'] for r in PLANS if r['plan'] == plan}
        assert {'constat', 'strategie'} <= roles and roles & {'mesure', 'proposition'}
    for row in PLANS:
        assert row['document'] == 'plan' and row['texte'] and row['source_url'].startswith('https://melenchon2027.fr/')
        assert (row['type'] == 'mesure') == (row['role'] == 'mesure')
        assert ID_IN_TEXT.fullmatch(row['id']) and IDENTIFIER.fullmatch(row['id'])
        assert row['section'].startswith(row['plan_label'] + ' — ')


def test_plan_links_point_to_existing_passages(corpus):
    for row in PLANS:
        if row.get('parent_id'):
            assert row['id'] in corpus.by_id[row['parent_id']]['sous_mesures_ids']
        for key in ('equivalent_livre', 'mesure_du_livre'):
            if key in row:
                book = corpus.by_id[row[key]]
                assert book['type'] == 'mesure' and not corpus.is_plan(book)


def test_book_counts_are_unchanged_and_plans_are_in_the_version(corpus):
    book = [r for r in corpus.rows if not corpus.is_plan(r)]
    assert sum(r['type'] == 'mesure' for r in book) == 1069 and len(corpus.rows) == len(book) + len(PLANS)
    assert 'pl-' not in corpus.full_context()


def test_a_measure_in_both_documents_is_shown_once_in_its_more_precise_wording(retriever, corpus):
    for kept in ('livre', 'plan'):
        plan = next(r for r in PLANS if r.get('version_retenue') == kept and corpus.preferred.get(r['equivalent_livre'], r['id']) in (r['id'], r['equivalent_livre']))
        book = plan['equivalent_livre']
        for ranking in ([plan['id'], 'p1c01-ss01-m001'], [book, 'p1c01-ss01-m001'], [plan['id'], book]):
            chosen = retriever.select([ranking], count=4)
            assert len({plan['id'], book} & set(chosen)) == 1
            assert chosen[0] == corpus.preferred.get(plan['id'], corpus.preferred.get(book, plan['id']))
    precise = next(r for r in PLANS if r.get('version_retenue') == 'plan')
    assert corpus.preferred[precise['equivalent_livre']].startswith('pl-')


def test_plans_are_not_limited_unless_configured(retriever):
    plans = [r['id'] for r in PLANS if 'equivalent_livre' not in r][:12]
    book = ['p1c01-ss01-m001', 'p1c01-ss01-m002', 'p1c01-ss01-m003', 'p1c01-ss01-m004']
    assert retriever.select([plans + book], count=8) == plans[:8]
    retriever.settings = replace(retriever.settings, plan_share=0.5)
    chosen = retriever.select([plans + book], count=8)
    assert sum(i.startswith('pl-') for i in chosen) == 4 and set(book) <= set(chosen)


def test_a_close_plan_measure_brings_the_book_measure(corpus):
    plan = next(r for r in PLANS if 'mesure_du_livre' in r)
    ids = [r['id'] for r in corpus.expand([plan['id']])]
    assert ids.index(plan['mesure_du_livre']) < ids.index(plan['id'])


def test_the_generator_knows_the_document_and_the_role(corpus):
    constat = source_context(next(r for r in PLANS if r['role'] == 'constat'))
    assert 'plan thématique' in constat['document'] and constat['nature'] == 'constat' and 'source_url' not in constat
    book = source_context(corpus.by_id['p1c01-ss01-m001'])
    assert 'livre-programme' in book['document'] and 'nature' not in book
    source = corpus.public_source(PLANS[0]['id'])
    assert source['document'] == 'plan' and source['document_label'].startswith('Plan ')


def test_a_plan_is_found_by_its_name(retriever):
    assert any(i.startswith('pl-sante-') for i in retriever.lexical('plan santé psychiatrie', count=10))
