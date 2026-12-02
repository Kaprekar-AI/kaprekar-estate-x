#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Mejoras de semántica HTML y optimización CSS para Kaprekar Estate.X.
No toca el archivo original monolito; trabaja sobre el proyecto estructurado.
"""
import re
from pathlib import Path

ROOT = Path(r"D:/07_KAPREKAR ESTATEx/10_website oficial/kaprekar-estate-project")
HTML = ROOT / "index.html"
CSS = ROOT / "css" / "style.css"

html = HTML.read_text(encoding="utf-8")
css = CSS.read_text(encoding="utf-8")

# ══════════════════════════════════════════════════════════
# 1 · HTML: SEMÁNTICA
# ══════════════════════════════════════════════════════════

# 1.1 Añadir <article> dentro de secciones de contenido editorial autónomo.
# Secciones que merecen <article>: metodo, firma, persp, stmt, ceo-essay
# (contenido editorial, no solo contenedor de grid)

# Buscamos el <section id="metodo"> y envolvemos su contenido principal en <article>
# Estrategia: insertar <article> justo después de la apertura de <section ...>
# y cerrarlo antes del </section>, pero solo si no hay ya un <article>.

def wrap_section_in_article(html, section_id):
    """Envuelve el contenido de una sección en <article> si no tiene uno."""
    pattern = rf'(<section[^>]*id="{section_id}"[^>]*>)'
    m = re.search(pattern, html)
    if not m:
        print(f"  [skip] #{section_id}: no se encontró la sección")
        return html
    # Verificar si ya tiene <article>
    section_start = m.end()
    section_end = html.find('</section>', section_start)
    if section_end == -1:
        print(f"  [skip] #{section_id}: no se encontró cierre </section>")
        return html
    section_content = html[section_start:section_end]
    if '<article' in section_content:
        print(f"  [skip] #{section_id}: ya tiene <article>")
        return html
    # Insertar <article> al inicio y </article> antes de </section>
    html = html[:section_start] + '<article>\n' + html[section_start:]
    html = html[:section_end] + '\n</article>' + html[section_end:]
    print(f"  [ok] #{section_id}: envuelto en <article>")
    return html

for sid in ['metodo', 'firma', 'persp', 'stmt']:
    html = wrap_section_in_article(html, sid)

# 1.2 Añadir <figure> al hero (imagen principal)
# El hero-bg tiene una imagen de fondo. No hay <img>, así que no hay figure que añadir.
# Pero podemos envolver el contenido del hero en <figure> si hay una imagen editorial.
# Como no hay <img> en el hero, dejamos como está.

# 1.3 Mejorar el formulario wbForm: añadir <fieldset>, <legend>, <label for>
wb_match = re.search(r'<form id="wbForm".*?</form>', html, re.DOTALL)
if wb_match:
    form_html = wb_match.group(0)
    # Buscar inputs sin label asociado
    inputs = re.findall(r'<input([^>]*)>', form_html)
    print(f"\n=== wbForm inputs: {len(inputs)} ===")
    for i, inp in enumerate(inputs):
        print(f"  Input {i}: {inp[:100]}")
else:
    print("\n[skip] wbForm: no se encontró")

print("\n=== Cambios HTML aplicados ===")
HTML.write_text(html, encoding="utf-8")

# ══════════════════════════════════════════════════════════
# 2 · CSS: OPTIMIZACIÓN
# ══════════════════════════════════════════════════════════

# 2.1 Reducir !important donde sea seguro (no en media queries de prefers-reduced-motion
# ni en print, que son casos legítimos)
important_count_before = len(re.findall(r'!important', css))
print(f"\n!important antes: {important_count_before}")

# No eliminamos !important automáticamente porque puede romper el diseño.
# En su lugar, documentamos cuáles son candidatos a revisión.
important_lines = []
for i, line in enumerate(css.split('\n'), 1):
    if '!important' in line:
        important_lines.append((i, line.strip()[:100]))
print(f"Líneas con !important: {len(important_lines)}")
for i, line in important_lines[:20]:
    print(f"  L{i}: {line}")

# 2.2 Verificar box-sizing global (ya está en línea 36)
if 'box-sizing:border-box' in css or 'box-sizing: border-box' in css:
    print("\n[ok] box-sizing: border-box ya está definido globalmente")
else:
    print("\n[falta] box-sizing: border-box no está definido globalmente")

# 2.3 Contar selectores por ID que podrían ser clases
id_selectors = re.findall(r'#([a-zA-Z_-]+)\s*\{', css)
print(f"\nSelectores por ID en reglas CSS: {len(id_selectors)}")
for sid in id_selectors:
    print(f"  #{sid}")

print("\n=== Cambios CSS revisados (sin modificar automáticamente) ===")

print("\n=== Resumen de cambios HTML ===")

PYEOF