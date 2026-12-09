#!/usr/bin/env python3
"""Check the GoatCounter tag on every published page.

    python tools/check_site.py

A page fails if it has no GoatCounter tag, more than one tag, or a tag for
an account other than calculatorpro. The script prints every problem and
exits non-zero when it finds one.
"""

import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ACCOUNT = 'https://calculatorpro.goatcounter.com/count'
# tools/fixtures and node_modules hold HTML that is not published.
SKIP_DIRS = {'.git', 'node_modules', 'tools'}
# A tag counts if it carries data-goatcounter or loads the GoatCounter script,
# so a second copy of count.js cannot slip through.
TAG = re.compile(r'<script\b[^>]*data-goatcounter=[^>]*>|<script\b[^>]*gc\.zgo\.at/count\.js[^>]*>', re.I)
DATA = re.compile(r'data-goatcounter\s*=\s*"([^"]*)"', re.I)

problems = []


def pages():
    for folder, dirs, files in os.walk(ROOT):
        dirs[:] = [d for d in dirs if d not in SKIP_DIRS]
        for name in sorted(files):
            if name.endswith('.html'):
                yield os.path.join(folder, name)


def check_analytics():
    count = 0
    for path in pages():
        count += 1
        name = os.path.relpath(path, ROOT).replace(os.sep, '/')
        with open(path, encoding='utf-8', newline='') as handle:
            source = handle.read()
        tags = TAG.findall(source)
        if len(tags) != 1:
            problems.append('%s: has %d GoatCounter tags (expected 1)' % (name, len(tags)))
            continue
        found = DATA.search(tags[0])
        if not found:
            problems.append('%s: GoatCounter tag does not name an account' % name)
        elif found.group(1) != ACCOUNT:
            problems.append('%s: GoatCounter account is %s (expected %s)'
                            % (name, found.group(1), ACCOUNT))
        if source.find('</head>') == -1:
            problems.append('%s: no </head>' % name)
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
