#!/usr/bin/env python3
"""Parse the 281 gameta.gg Standout per-variant pages fetched into pages/
into research.json (one record per variant).

Usage:
    python3 tools/parse-standout-pages.py

Inputs:
    standout-list.json  — the 281 cards parsed off /gta6/vehicles/standout/
    pages/<slug>.html   — one fetched per-variant page each

Output:
    research.json — per-variant parse (page fields, intro, spots, base link)

Field rules (mirroring the base lane's vocabulary-scoped parse):
- name/group: the list card AND the page's own fields must agree; a
  mismatch is recorded, not silently resolved.
- maker: the page's "Maker" fact (its img alt, else the text).
- baseName/baseSlug: the page's "Based on" link (href + text). A
  standout with no "Based on" link is recorded with baseSlug null.
- whereToFind: the "Where to find the X" line paragraph, verbatim.
- parkedSpots: the "is parked at N spot(s)" count.
- ogImage: the page's og:image (== hero img src).
- The pages publish NO money paragraph: no sell value, no
  registration fee, no "Can't register" line. registerable is NOT
  parsed here — it is derived from the base model in the catalogue
  build step (see build-standout-catalogue.mjs) and flagged there.
"""
import json
import os
import re
import html as H

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)


def clean(text):
    text = re.sub(r'<[^>]+>', '', text)
    text = H.unescape(text)
    text = text.replace('<!---->', '')
    return ' '.join(text.split()).strip()


def fact(html, label):
    """Value of a <dt>label</dt><dd>...</dd> fact, raw inner HTML."""
    m = re.search(
        r'<dt[^>]*>' + re.escape(label) + r'</dt>\s*<dd[^>]*>(.*?)</dd>',
        html, re.S)
    return m.group(1) if m else None


def fact_text(html, label):
    raw = fact(html, label)
    return clean(raw) if raw is not None else None


def main():
    items = json.load(open(os.path.join(ROOT, 'standout-list.json')))
    out = []
    problems = []
    for item in items:
        slug = item['slug']
        path = os.path.join(ROOT, 'pages', f'{slug}.html')
        if not os.path.exists(path):
            problems.append(f'{slug}: page not fetched')
            continue
        h = open(path, encoding='utf-8', errors='replace').read()
        og = re.search(
            r'<meta property="og:image" content="([^"]+)"', h)
        og_image = og.group(1) if og else None
        page_name = None
        m = re.search(r'<meta property="og:title" content="([^"]+)"', h)
        if m:
            page_name = H.unescape(m.group(1))
            page_name = re.sub(r' (Location and Stats|Location|Stats)$', '', page_name)
            page_name = re.sub(r'^GTA 6 ', '', page_name)
        based_raw = fact(h, 'Based on')
        base_name = base_slug = None
        if based_raw is not None:
            link = re.search(
                r'href="/gta6/vehicles/([^"/]+)/"[^>]*>([^<]+)</a>', based_raw)
            if link:
                base_slug, base_name = link.group(1), clean(link.group(2))
            else:
                base_name = clean(based_raw)
        # The find line is the page's first <p class="line"> (exact
        # class — the intro sentence is <p class="line ans">, a
        # different element). The section head reads "Where to find
        # the X" on most pages but "Where to find X" (no "the") on
        # some, and a few pages (mostly aircraft/boats) carry no find
        # section at all: for those the ans intro line is the
        # where-to-find text, and its source is recorded so the
        # catalogue never pretends it is a location sentence.
        find = re.search(r'<p class="line"[^>]*>(.*?)</p>', h, re.S)
        where_source = 'find-line'
        if not find:
            find = re.search(r'<p class="line ans"[^>]*>(.*?)</p>', h, re.S)
            where_source = 'intro-line'
        where = clean(find.group(1)) if find else None
        # Two phrasings: "is parked at N spot" / "The map shows the
        # X at N spot", with the number sometimes in a <b> and
        # sometimes plain text in the lead paragraph. Some pages have
        # no map section at all — a null parkedSpots is an honest
        # null, not a missed parse.
        parked = re.search(r'<b[^>]*>(\d+)</b>\s*<!--\[-->spot', h)
        lead_text = None
        if not parked:
            lead = re.search(r'<p class="lead"[^>]*>(.*?)</p>', h, re.S)
            if lead:
                lead_text = clean(lead.group(1))
                parked = re.search(
                    r'(?:parked at|at) (\d+) spots?(?: on the map)?\.?',
                    lead_text)
        if not parked:
            parked = re.search(
                r'aria-label="Map of the (\d+) spots? where', h)
        parked_spots = int(parked.group(1)) if parked else None
        # The map lead ("Somewhere in Port Vice City.") is the only
        # position hint on pages with no spot count — recorded, not
        # used as a pin (a vague area is not a position).
        maker = fact_text(h, 'Maker')
        group = fact_text(h, 'Class')
        # Registration: the "Getting it" table carries a Registration
        # row ONLY when the answer is No ("Can't register this
        # vehicle") — 15 pages. The other 266 pages carry no row, so
        # registerable is derived from the base model in the catalogue
        # build step (and the 15 explicit-No pages all agree with
        # their base: 15/15 — see COVERAGE.md).
        registration = fact_text(h, 'Registration')
        rec = {
            'slug': slug,
            'name': item['name'],
            'pageName': page_name,
            'group': item['group'],
            'pageGroup': group,
            'maker': maker,
            'listMaker': item['maker'],
            'baseName': base_name,
            'baseSlug': base_slug,
            'era': fact_text(h, 'Era'),
            'modelYear': fact_text(h, 'Model year'),
            'seats': fact_text(h, 'Seats'),
            'driveTrain': fact_text(h, 'Drive train'),
            'weight': fact_text(h, 'Weight'),
            'gears': fact_text(h, 'Gears'),
            'tracker': fact_text(h, 'Tracker'),
            'security': fact_text(h, 'Security'),
            'registration': registration,
            'whereToFind': where,
            'whereToFindSource': where_source if where else None,
            'mapLead': lead_text,
            'parkedSpots': parked_spots,
            'ogImage': og_image,
            'sourcePage': f'https://gameta.gg/gta6/vehicles/{slug}/',
            'image': item['image'],
        }
        out.append(rec)
        if page_name and page_name != item['name']:
            problems.append(f"{slug}: list name {item['name']!r} != page name {page_name!r}")
        if group and group != item['group']:
            problems.append(f"{slug}: list group {item['group']!r} != page group {group!r}")
        if not og_image:
            problems.append(f'{slug}: no og:image')
        if og_image and og_image != f'https://gameta.gg/{item["image"]}':
            problems.append(f"{slug}: og:image {og_image} != list image {item['image']}")
        if not where:
            problems.append(f'{slug}: no where-to-find line')
        if parked_spots is None:
            problems.append(f'{slug}: no parked-spot count')
        if not base_slug:
            problems.append(f'{slug}: no Based-on link (baseName={base_name!r})')
        if not maker:
            problems.append(f'{slug}: no Maker fact')
    json.dump(out, open(os.path.join(ROOT, 'research.json'), 'w'), indent=1)
    print(f'parsed {len(out)} of {len(items)}')
    print(f'problems: {len(problems)}')
    for p in problems:
        print(' -', p)


if __name__ == '__main__':
    main()
