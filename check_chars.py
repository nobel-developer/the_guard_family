from pathlib import Path
p = Path('c:/Users/HP1/Downloads/the_guard_family/src/i18n/translations.js')
c = p.read_text(encoding='utf8')
ch = sorted(set(ord(x) for x in c if ord(x) > 127))
print(ch)
