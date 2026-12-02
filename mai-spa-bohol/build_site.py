#!/usr/bin/env python3
"""Build the Korean and English editions of the Mai Spa Bohol site into dist/.

    python3 build_site.py            # writes ./dist
    python3 build_site.py OUT_DIR    # writes OUT_DIR

dist/index.html  Korean edition
dist/en.html     English edition (English text written into the HTML itself)
dist/assets/     shared CSS, JS, data and photos

Only the Python standard library is used.
"""
import os
import re
import shutil
import sys

ROOT = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, 'dist'))

URLS = "{ ko: 'index.html', en: 'en.html' }"
EN_TITLE = 'MAI SPA PREMIUM · Bohol — A Garden Sanctuary Spa in Panglao'
EN_DESC = ('Mai Spa Bohol in Alona Town Center, Panglao. Rated 5.0 on Google (126 reviews). '
           'Body scrub, aromatic jacuzzi, aroma and hot stone massage, and a koi pond garden.')


def read(path):
    with open(os.path.join(ROOT, path), encoding='utf-8') as f:
        return f.read()


def english_strings(main_js):
    """Pull the `en: { 'key': 'value', ... }` table out of assets/js/main.js."""
    m = re.search(r"\n    en: \{(.*?)\n    \},\n    zh: \{", main_js, re.S)
    if not m:
        sys.exit('could not find the English strings in assets/js/main.js')
    table = {}
    for key, val in re.findall(r"'([\w.]+)':\s*'((?:[^'\\]|\\.)*)'", m.group(1)):
        table[key] = val.replace("\\'", "'")
    return table


def site_script(lang):
    return '<script>window.MAI_SITE = { lang: \'%s\', urls: %s };</script>\n' % (lang, URLS)


def add_alternates(html):
    links = ('<link rel="alternate" hreflang="ko" href="index.html">\n'
             '<link rel="alternate" hreflang="en" href="en.html">\n')
    return html.replace('<link rel="stylesheet"', links + '<link rel="stylesheet"', 1)


def build_korean(html):
    html = add_alternates(html)
    return html.replace('<script src="assets/js/data.js"></script>',
                        site_script('ko') + '<script src="assets/js/data.js"></script>', 1)


def build_english(html, en):
    missing = []

    def swap(m):
        key = m.group(3)
        if key not in en:
            if re.search('[가-힣]', m.group(4)):   # Korean with no English counterpart
                missing.append(key)
            return m.group(0)
        return '<%s%s>%s</%s>' % (m.group(1), m.group(2), en[key], m.group(1))

    # <tag ... data-i18n="key" ...>inner</tag>  (inner may hold <br>/<small>, never the same tag)
    html = re.sub(r'<(\w+)((?:\s[^>]*?)?\sdata-i18n="([\w.]+)"[^>]*)>(.*?)</\1>', swap, html, flags=re.S)
    if missing:
        sys.exit('English text missing for: ' + ', '.join(sorted(set(missing))))
    html = html.replace('<html lang="ko">', '<html lang="en">', 1)
    html = re.sub(r'<title>.*?</title>', '<title>%s</title>' % EN_TITLE, html, count=1)
    html = re.sub(r'<meta name="description" content="[^"]*">',
                  '<meta name="description" content="%s">' % EN_DESC, html, count=1)
    html = add_alternates(html)
    return html.replace('<script src="assets/js/data.js"></script>',
                        site_script('en') + '<script src="assets/js/data.js"></script>', 1)


def main():
    html = read('index.html')
    en = english_strings(read('assets/js/main.js'))

    if os.path.isdir(OUT):
        shutil.rmtree(os.path.join(OUT, 'assets'), ignore_errors=True)
    os.makedirs(OUT, exist_ok=True)
    shutil.copytree(os.path.join(ROOT, 'assets'), os.path.join(OUT, 'assets'))

    with open(os.path.join(OUT, 'index.html'), 'w', encoding='utf-8') as f:
        f.write(build_korean(html))
    with open(os.path.join(OUT, 'en.html'), 'w', encoding='utf-8') as f:
        f.write(build_english(html, en))
    print('built', OUT, '(index.html = 한국어, en.html = English)')


if __name__ == '__main__':
    main()
