"""Validate the static portfolio without a network connection."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[1]
PAGES = {'index.html','projects.html','about.html','achievements.html','contact.html','resume.html'}
files = {f.relative_to(ROOT).as_posix() for f in ROOT.rglob('*') if f.is_file() and '.git' not in f.parts}

class Check(HTMLParser):
    def __init__(self, name):
        super().__init__()
        self.name = name
        self.links = set()
        self.h1 = self.current = 0

    def handle_starttag(self, tag, attrs):
        attr = dict(attrs)
        if tag == 'h1':
            self.h1 += 1
        if tag == 'img':
            assert 'alt' in attr, attr
        if attr.get('aria-current') == 'page':
            self.current += 1
            assert attr['href'] == ('projects.html' if self.name == 'abet.html' else self.name)
        for field in ('href', 'src', 'poster'):
            if field not in attr:
                continue
            url = urlsplit(attr[field])
            if url.scheme:
                assert url.scheme in {'https','mailto','tel'}, url
            elif url.path:
                path = unquote(url.path)
                assert path in files, (self.name, path)
                self.links.add(path)

for name in sorted(PAGES | {'abet.html'}):
    source = (ROOT/name).read_text(encoding='utf-8')
    assert source.lower().startswith('<!doctype html>') and source.strip().endswith('</html>'), name
    assert chr(96)*3 not in source and 'instragram' not in source.lower(), name
    if name in {'about.html', 'resume.html'}:
        assert 'A.A.S. in Computer Programming and Systems Development' in source
        assert 'Spring 2027' in source
    if name in {'index.html', 'projects.html'}:
        assert 'href="abet.html"' in source
    if name in {'abet.html', 'projects.html'}:
        assert 'href="https://github.com/Shyed/abet-assessment-portal"' in source
    if name == 'abet.html':
        assert source.count('data-step=') == 18
        assert all(f'href="#{role}"' in source for role in ['faculty','coordinator','evaluator','administrator'])
        assert 'videos/abet-portal.mp4' in source and 'playsinline' in source
    check = Check(name)
    check.feed(source)
    assert check.h1 == check.current == 1, name
    assert PAGES <= check.links, (name, PAGES - check.links)
    print('OK', name, len(check.links), 'local links and assets')
