#!/usr/bin/env python3
"""Check the GoatCounter tag on every published page.

    python tools/check_site.py

A page fails if it has no GoatCounter tag, more than one tag, a tag for an
account other than calculatorpro, a tag outside <head>, a loader that is not
https://gc.zgo.at/count.js, or no query-string filter line (the line that keeps
?utm_source out of the counts). The script prints every problem and exits
non-zero when it finds one.
"""

import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ACCOUNT = 'https://calculatorpro.goatcounter.com/count'
# tools/fixtures and node_modules hold HTML that is not published.
SKIP_DIRS = {'.git', 'node_modules', 'tools'}
# Google Search Console verification files end in .html but hold only a
# plain-text token, not a public page.
VERIFY_FILE = re.compile(r'^google[0-9a-f]+\.html$', re.I)
LOADER = 'https://gc.zgo.at/count.js'
# A tag counts if it carries data-goatcounter or loads the GoatCounter script,
# so a second copy of count.js cannot slip through.
TAG = re.compile(r'<script\b[^>]*data-goatcounter=[^>]*>|<script\b[^>]*gc\.zgo\.at/count\.js[^>]*>', re.I)
DATA = re.compile(r'data-goatcounter\s*=\s*"([^"]*)"', re.I)
HEAD_START = re.compile(r'<head\b', re.I)
HEAD_END = re.compile(r'</head\s*>', re.I)

problems = []


def pages():
    for folder, dirs, files in os.walk(ROOT):
        dirs[:] = [d for d in dirs if d not in SKIP_DIRS]
        for name in sorted(files):
            if name.endswith('.html') and not VERIFY_FILE.match(name):
                yield os.path.join(folder, name)


def has_filter(head):
    """True when a line in head drops ?query and #fragment from the path."""
    for line in head.splitlines():
        if ('window.goatcounter' in line and 'path' in line
                and 'split' in line and '?' in line and '#' in line):
            return True
    return False


def check_analytics():
    count = 0
    for path in pages():
        count += 1
        name = os.path.relpath(path, ROOT).replace(os.sep, '/')
        with open(path, encoding='utf-8', newline='') as handle:
            source = handle.read()
        start = HEAD_START.search(source)
        end = HEAD_END.search(source)
        if not start or not end:
            problems.append('%s: no <head>...</head>' % name)
            continue
        head = source[start.end():end.start()]
        tags = list(TAG.finditer(source))
        if len(tags) != 1:
            problems.append('%s: has %d GoatCounter tags (expected 1)' % (name, len(tags)))
            continue
        tag = tags[0]
        found = DATA.search(tag.group(0))
        if not found:
            problems.append('%s: GoatCounter tag does not name an account' % name)
        elif found.group(1) != ACCOUNT:
            problems.append('%s: GoatCounter account is %s (expected %s)'
                            % (name, found.group(1), ACCOUNT))
        if not re.search(r'src\s*=\s*"' + re.escape(LOADER) + r'"', tag.group(0), re.I):
            problems.append('%s: GoatCounter loader is not %s' % (name, LOADER))
        if not start.end() <= tag.start() < end.start():
            line = source.count('\n', 0, tag.start()) + 1
            problems.append('%s: GoatCounter tag is outside <head> (line %d)'
                            % (name, line))
        if not has_filter(head):
            problems.append('%s: query-string filter line is missing' % name)
    return count


def main():
    count = check_analytics()
    if problems:
        print('\n'.join(problems))
        print('\n%d problem(s)' % len(problems))
        sys.exit(1)
    print('all GoatCounter tags are correct (%d pages)' % count)


if __name__ == '__main__':
    main()
