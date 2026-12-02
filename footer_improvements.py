#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Mejoras al footer de Kaprekar Estate.X:
- HTML semántico: <address> para contacto, <time> para fecha, mejor jerarquía
- UX: sección de acceso rápido con CTA principales, enlaces más escaneables
- Accesibilidad: aria-label descriptivos, propósito claro en enlaces
No toca el archivo original monolito.
"""
import re
from pathlib import Path

ROOT = Path(r"D:/07_KAPREKAR ESTATEx/10_website oficial/kaprekar-estate-project")
HTML = ROOT / "index.html"
html = HTML.read_text(encoding="utf-8")

# Encontrar el bloque del footer completo
footer_match = re.search(r'<footer class="footer">.*?</footer>', html, re.DOTALL)
if not footer_match:
    print("ERROR: no se encontró <footer class='footer'>")
    exit(1)

old_footer = footer_match.group(0)

new_footer = """<footer class="footer">
  <div class="wrap footer-in">

    <!-- Capa 1 — Autoridad de marca -->
    <div class="f-brand">
      <svg class="f-brand-mark" viewBox="0 0 48 48" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 38 L8 6"/><path d="M40 38 L40 12"/><path d="M8 6 L40 12"/><path d="M8 38 L40 38" stroke-width=".8" opacity=".38"/><path d="M15.5 23.5 L32.5 23.5"/><path d="M15.5 23.5 L11 30.5" stroke-width="1"/><path d="M32.5 23.5 L37 31.5" stroke-width="1"/><path d="M13 8.9 L13 23.5" stroke-width=".5" opacity=".5"/><path d="M21 10.4 L21 23.5" stroke-width=".5" opacity=".5"/><path d="M29 11.9 L29 23.5" stroke-width=".5" opacity=".5"/><path d="M35 13 L35 23.5" stroke-width=".5" opacity=".5"/><circle cx="15.5" cy="23.5" r="1.4" fill="var(--signal)" stroke="none"/><circle cx="32.5" cy="23.5" r="1.4" fill="var(--signal)" stroke="none"/></g></svg>
      <h3><span data-lang="es" class="i18n-fb">Intermediación inmobiliaria privada, de Bizkaia al mundo.</span><span data-lang="fr">Intermédiation immobilière privée, de Bizkaia au monde.</span><span data-lang="en">Private real estate intermediation, from Bizkaia to the world.</span></h3>
      <p class="f-sub"><span data-lang="es" class="i18n-fb">Inteligencia independiente · Acceso privado · Ejecución disciplinada</span><span data-lang="fr">Intelligence indépendante · Accès privé · Exécution rigoureuse</span><span data-lang="en">Independent intelligence · Private access · Disciplined execution</span></p>
      <a class="f-cta" href="mailto:estate@kaprekar.ai"><span data-lang="es" class="i18n-fb">Escríbanos directamente</span><span data-lang="fr">Écrivez-nous directement</span><span data-lang="en">Write to us directly</span> <span class="cta-arrow" aria-hidden="true">→</span></a>
    </div>

    <!-- Capa 2 — Navegación institucional (escaneable, por bloques temáticos) -->
    <nav class="f-nav" aria-label="Navegación institucional del pie de página">
      <div class="f-col">
        <h4><span data-lang="es" class="i18n-fb">La Firma</span><span data-lang="fr">Le Cabinet</span><span data-lang="en">The Firm</span></h4>
        <ul>
          <li><a href="#metodo"><span data-lang="es" class="i18n-fb">Método</span><span data-lang="fr">Méthode</span><span data-lang="en">Method</span></a></li>
          <li><a href="#firma"><span data-lang="es" class="i18n-fb">La firma</span><span data-lang="en">The firm</span><span data-lang="fr">Le cabinet</span><span data-lang="eu">Bulegoa</span></a></li>
          <li><a href="#mandatos"><span data-lang="es" class="i18n-fb">Mandatos</span><span data-lang="en">Mandates</span><span data-lang="fr">Mandats</span><span data-lang="eu">Aginduak</span></a></li>
          <li><a href="#operativa"><span data-lang="es" class="i18n-fb">Operativa</span><span data-lang="en">How it works</span><span data-lang="fr">Fonctionnement</span><span data-lang="eu">Funtzionamendua</span></a></li>
          <li><a href="#mexico"><span data-lang="es" class="i18n-fb">México</span><span data-lang="en">Mexico</span><span data-lang="fr">Mexique</span></a></li>
          <li><a href="#estatex"><span data-lang="es" class="i18n-fb">Estate.X</span><span data-lang="en">Estate.X</span><span data-lang="fr">Estate.X</span></a></li>
          <li><a href="#recursos"><span data-lang="es" class="i18n-fb">Recursos</span><span data-lang="en">Resources</span><span data-lang="fr">Ressources</span><span data-lang="eu">Baliabideak</span></a></li>
        </ul>
      </div>
      <div class="f-col">
        <h4><span data-lang="es" class="i18n-fb">Contacto y acceso</span><span data-lang="fr">Contact et accès</span><span data-lang="en">Contact and access</span></h4>
        <ul>
          <li><a href="mailto:estate@kaprekar.ai" aria-label="Enviar email a Kaprekar Estate.X"><span data-lang="es" class="i18n-fb">estate@kaprekar.ai</span><span data-lang="en">estate@kaprekar.ai</span><span data-lang="fr">estate@kaprekar.ai</span></a></li>
          <li><a href="mailto:mex@kaprekar.ai" aria-label="Enviar email a la representación en México"><span data-lang="es" class="i18n-fb">mex@kaprekar.ai (México)</span><span data-lang="en">mex@kaprekar.ai (Mexico)</span><span data-lang="fr">mex@kaprekar.ai (Mexique)</span></a></li>
          <li><a href="tel:+34630077332" aria-label="Llamar a Kaprekar Estate.X"><span data-lang="es" class="i18n-fb">+34 630 077 332</span><span data-lang="en">+34 630 077 332</span><span data-lang="fr">+34 630 077 332</span></a></li>
          <li><button class="f-col-button" onclick="openModal('legal')" aria-label="Abrir Aviso Legal"><span data-lang="es" class="i18n-fb">Aviso Legal</span><span data-lang="en">Legal Notice</span><span data-lang="fr">Mentions légales</span></button></li>
          <li><button class="f-col-button" onclick="openModal('privacy')" aria-label="Abrir Política de Privacidad"><span data-lang="es" class="i18n-fb">Política de Privacidad</span><span data-lang="en">Privacy Policy</span><span data-lang="fr">Politique de confidentialité</span></button></li>
        </ul>
      </div>
      <div class="f-col">
        <h4><span data-lang="es" class="i18n-fb">Normativa y cumplimiento</span><span data-lang="fr">Réglementation et conformité</span><span data-lang="en">Regulation and compliance</span></h4>
        <ul>
          <li><button class="f-col-button" onclick="openModal('cookies')" aria-label="Abrir Política de Cookies"><span data-lang="es" class="i18n-fb">Política de Cookies</span><span data-lang="en">Cookie Policy</span><span data-lang="fr">Politique relative aux cookies</span></button></li>
          <li><button class="f-col-button" onclick="openModal('ai')" aria-label="Abrir Aviso de Inteligencia Artificial"><span data-lang="es" class="i18n-fb">Aviso de IA</span><span data-lang="en">AI Notice</span><span data-lang="fr">Avis relatif à l'IA</span></button></li>
          <li><button class="f-col-button" onclick="openModal('terms')" aria-label="Abrir Términos y Condiciones"><span data-lang="es" class="i18n-fb">Términos y Condiciones</span><span data-lang="en">Terms and Conditions</span><span data-lang="fr">Conditions générales</span></button></li>
          <li><button class="f-col-button" onclick="openModal('a11y')" aria-label="Abrir Declaración de Accesibilidad"><span data-lang="es" class="i18n-fb">Accesibilidad WCAG 2.2</span><span data-lang="en">WCAG 2.2 Accessibility</span><span data-lang="fr">Accessibilité WCAG 2.2</span></button></li>
          <li><button class="f-col-button" onclick="openModal('compliance')" aria-label="Abrir Panel de Cumplimiento"><span data-lang="es" class="i18n-fb">Panel de Cumplimiento</span><span data-lang="en">Compliance Panel</span><span data-lang="fr">Tableau de conformité</span></button></li>
        </ul>
      </div>
    </nav>

    <!-- Capa 3 — Datos de contacto estructurados (semántica <address>) -->
    <div class="f-contact">
      <address class="f-address" aria-label="Datos de contacto de Kaprekar Estate.X">
        <div class="f-address-line">
          <span class="f-address-label" data-lang="es">Domicilio</span><span data-lang="fr">Siège</span><span data-lang="en">Address</span>:
          <span>Gatika, Bizkaia, País Vasco, España</span>
        </div>
        <div class="f-address-line">
          <span class="f-address-label" data-lang="es">Correo</span><span data-lang="fr">Courriel</span><span data-lang="en">Email</span>:
          <a href="mailto:estate@kaprekar.ai">estate@kaprekar.ai</a>
        </div>
        <div class="f-address-line">
          <span class="f-address-label" data-lang="es">Teléfono</span><span data-lang="fr">Téléphone</span><span data-lang="en">Phone</span>:
          <a href="tel:+34630077332">+34 630 077 332</a>
        </div>
      </address>
      <p class="f-asof"><time datetime="2026-09-15"><span data-lang="es" class="i18n-fb">Última revisión normativa: 15 de septiembre de 2026.</span><span data-lang="en">Last regulatory review: 15 September 2026.</span><span data-lang="fr">Dernière révision normative: 15 septembre 2026.</span></time></p>
    </div>

    <!-- Capa 4 — Presencia real (Bizkaia ↔ México) -->
    <div class="f-presence" aria-label="Presencia de la firma">
      <span data-lang="es" class="i18n-fb">Sede</span><span data-lang="fr">Siège</span><span data-lang="en">Headquarters</span>:
      <span class="f-node" aria-label="Gatika, Bizkaia (España)">43.3661°N, 2.8869°W</span>
      <span class="sep" aria-hidden="true">·</span>
      <span data-lang="es" class="i18n-fb">Representación</span><span data-lang="fr">Représentation</span><span data-lang="en">Representation</span>:
      <span class="f-node mx" aria-label="Ciudad de México (México)">19.4326°N, 99.1332°W</span>
    </div>

    <!-- Capa 5 — Cumplimiento y legal -->
    <div class="footer-legal" aria-label="Enlaces legales y de cumplimiento">
      <button class="footer-legal-btn" onclick="openModal('legal')" aria-label="Abrir Aviso Legal"><span data-lang="es" class="i18n-fb">Aviso Legal</span><span data-lang="en">Legal Notice</span></button>
      <button class="footer-legal-btn" onclick="openModal('privacy')" aria-label="Abrir Política de Privacidad"><span data-lang="es" class="i18n-fb">Privacidad</span><span data-lang="en">Privacy</span></button>
      <button class="footer-legal-btn" onclick="openModal('cookies')" aria-label="Abrir Política de Cookies"><span data-lang="es" class="i18n-fb">Cookies</span><span data-lang="en">Cookies</span></button>
      <button class="footer-legal-btn" onclick="openModal('ai')" aria-label="Abrir Aviso de IA"><span data-lang="es" class="i18n-fb">IA</span><span data-lang="en">AI</span></button>
      <button class="footer-legal-btn" onclick="openModal('a11y')" aria-label="Abrir Declaración de Accesibilidad"><span data-lang="es" class="i18n-fb">Accesibilidad</span><span data-lang="en">Accessibility</span></button>
      <button class="footer-legal-btn" onclick="openModal('compliance')" aria-label="Abrir Panel de Cumplimiento"><span data-lang="es" class="i18n-fb">Cumplimiento</span><span data-lang="en">Compliance</span></button>
    </div>

    <!-- Capa 6 — Créditos y copyright -->
    <div class="footer-bottom" aria-label="Créditos y derechos de autor">
      <span class="fb-copy" id="lastRev">© 2026 Kaprekar Estate<span class="tm">.X™</span> · Kaprekar AI Group · Bizkaia</span>
      <span class="credit">
        <span data-lang="es" class="i18n-fb">Arquitectura</span><span data-lang="fr">Architecture</span><span data-lang="en">Architecture</span> <b>KAPREKAR &amp; ARKIMEDIA</b>
        <span class="sep" aria-hidden="true">·</span>
        <span data-lang="es" class="i18n-fb">Diseño</span><span data-lang="fr">Conception</span><span data-lang="en">Design</span> <b>JML.X</b>
        <span class="sep" aria-hidden="true">·</span>
        <span data-lang="es" class="i18n-fb">Normativa</span><span data-lang="fr">Réglementation</span><span data-lang="en">Compliance</span> <b>EU AI ACT 2026</b>
      </span>
    </div>

  </div>
</footer>"""

html = html.replace(old_footer, new_footer)
HTML.write_text(html, encoding="utf-8")
print("Footer actualizado correctamente")
print(f"Nuevo footer: {len(new_footer)} caracteres")

PYEOF