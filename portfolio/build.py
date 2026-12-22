#!/usr/bin/env python3
"""Generate the static portfolio. Run: python3 portfolio/build.py."""
import json
import html
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parent

def esc(value):
    return html.escape(str(value), quote=True)

def build():
    content = json.loads((ROOT / 'content.json').read_text())
    works = content['works']
    categories = list(dict.fromkeys(work['medium'] for work in works))
    cards = []
    for index, work in enumerate(works):
        source = Path(work['image'])
        image = (ROOT / source).resolve()
        if source.is_absolute() or not image.is_relative_to((ROOT / 'assets').resolve()) or not image.is_file():
            raise ValueError(f'Artwork image must exist under portfolio/assets: {source}')
        if not work.get('alt') or not work.get('title'):
            raise ValueError('Every artwork needs a title and meaningful alt text')
        post = work.get('url', '')
        if post and (urlparse(post).scheme != 'https' or urlparse(post).hostname not in ('www.instagram.com', 'instagram.com')):
            raise ValueError('Artwork source links must be Instagram HTTPS URLs')
        cards.append(f'''<article class="work reveal" data-medium="{esc(work['medium'])}">
          <a class="artwork" href="{esc(work['image'])}" data-title="{esc(work['title'])}" data-medium="{esc(work['medium'])}" data-description="{esc(work.get('description', ''))}" data-post="{esc(post)}" aria-label="View {esc(work['title'])}">
            <img src="{esc(work['image'])}" alt="{esc(work['alt'])}" loading="lazy" decoding="async"><span class="view-work">Take a closer look</span>
          </a><div class="work-caption"><h3>{esc(work['title'])}</h3><p>{esc(work['medium'])}</p></div>
          <p class="work-description">{esc(work.get('description', ''))}</p></article>''')
    filters = '' if not works else '<div class="filters" role="group" aria-label="Filter artwork" hidden><button type="button" data-filter="all" aria-pressed="true">All work</button>' + ''.join(f'<button type="button" data-filter="{esc(c)}" aria-pressed="false">{esc(c)}</button>' for c in categories) + '</div>'
    gallery = '<div class="work-grid">' + ''.join(cards) + '</div>' if works else '''<div class="instagram-invitation"><div><p class="eyebrow">THE STUDIO JOURNAL</p><h3>See what’s taking shape.</h3><p>Finished pieces, experiments, and work in progress live on Instagram.</p></div><a class="button" href="https://www.instagram.com/bennington_crafts/">Explore @bennington_crafts</a></div>'''
    template = (ROOT / 'template.html').read_text()
    replacements = {'NAME': esc(content['name']), 'STUDIO': esc(content['studio']), 'INSTAGRAM': esc(content['instagram']), 'INTRO': esc(content['intro']), 'ABOUT': esc(content['about']), 'FILTERS': filters, 'GALLERY': gallery, 'WORK_HEADING': 'Selected work' if works else 'From the workshop'}
    for key, value in replacements.items():
        template = template.replace('{{' + key + '}}', value)
    if '{{' in template:
        raise ValueError('Unresolved template token')
    (ROOT / 'index.html').write_text(template)
    print(f'Generated portfolio/index.html with {len(works)} artwork entries.')

if __name__ == '__main__':
    build()
