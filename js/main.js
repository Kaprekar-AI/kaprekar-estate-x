
/* ═══════════ THEME ═══════════ */
const root=document.documentElement, themeBtn=document.getElementById('themeBtn');
function setTheme(t){root.setAttribute('data-theme',t);themeBtn.textContent=t==='dark'?'☀':'☾';document.querySelector('meta[name=theme-color]').setAttribute('content',t==='dark'?'#08090A':'#F7F5EE');try{localStorage.setItem('kpk_theme',t)}catch(e){}}
themeBtn.addEventListener('click',()=>withTransition(()=>{const nt=root.getAttribute('data-theme')==='dark'?'light':'dark';setTheme(nt);KPK.emit('theme_change',{to:nt})}));

/* ═══════════ LANG ═══════════ */
const langBtn=document.getElementById('langBtn');
const LANGS=['es','en','fr','eu'];
const LANG_LABEL={es:'ES',en:'EN',fr:'FR',eu:'EU'};
function nextLang(cur){return LANGS[(LANGS.indexOf(cur)+1)%LANGS.length]}
function setLang(l){if(!LANGS.includes(l))l='es';root.setAttribute('lang',l);langBtn.textContent=LANG_LABEL[l];try{localStorage.setItem('kpk_lang',l)}catch(e){};if(currentModal)renderModal(currentModal);
  const es=l==='es';
  langBtn.setAttribute('aria-label',es?'Idioma':'Language');
  themeBtn.setAttribute('aria-label',es?'Tema':'Theme');
  const cb=document.getElementById('copyBtn');cb.setAttribute('aria-label',es?'Copiar email':'Copy email');cb.setAttribute('title',es?'Copiar':'Copy');
}
// Transición de vista: si el navegador la soporta, el cambio se disuelve;
// si no, se aplica directamente. Mejora progresiva pura.
function withTransition(fn){
  if(document.startViewTransition&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
    document.startViewTransition(fn);
  } else { fn(); }
}
/* Selector desplegable: un clic desde cualquier idioma a cualquier idioma.
   El botón cíclico obligaba a 3 pulsaciones para llegar al euskera. */
const langMenu=document.getElementById('langMenu');
function closeLangMenu(){langMenu.classList.remove('open');langBtn.setAttribute('aria-expanded','false')}
langBtn.addEventListener('click',e=>{
  e.stopPropagation();
  const abierto=langMenu.classList.toggle('open');
  langBtn.setAttribute('aria-expanded',abierto?'true':'false');
  if(abierto)langMenu.querySelectorAll('button').forEach(b=>
    b.setAttribute('aria-current', b.dataset.setlang===root.getAttribute('lang')?'true':'false'));
});
langMenu.addEventListener('click',e=>{
  const b=e.target.closest('button[data-setlang]'); if(!b)return;
  const nl=b.dataset.setlang;
  closeLangMenu();
  withTransition(()=>{setLang(nl);KPK.emit('lang_change',{to:nl})});
});
document.addEventListener('click',closeLangMenu);
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeLangMenu()});

/* ═══════════ NAV + parallax + progreso de lectura + volver arriba ═══════════ */
const heroBg=document.getElementById('heroBg');
const navEl=document.getElementById('nav'),progressBar=document.getElementById('progressBar'),toTopBtn=document.getElementById('toTop');
const philNum=document.querySelector('.phil-num'),philSection=document.getElementById('metodo');
// Profundidad reactiva: fondo y contenido se desplazan en sentidos opuestos y a
// distinta amplitud, generando paralaje real de dos capas. Interpolado para que
// el movimiento tenga inercia en lugar de seguir al puntero de forma rígida.
let heroMX=0,heroMY=0,hmTX=0,hmTY=0,heroDepthRaf=null;
const heroCopy=document.querySelector('.hero-in');
function heroDepthLoop(){
  heroMX+=(hmTX-heroMX)*0.06; heroMY+=(hmTY-heroMY)*0.06;
  if(heroBg&&window.scrollY<window.innerHeight){
    heroBg.style.transform=`scale(1.08) translate(${heroMX.toFixed(2)}px, ${(window.scrollY*0.04+heroMY).toFixed(2)}px)`;
  }
  if(heroCopy)heroCopy.style.translate=`${(-heroMX*0.42).toFixed(2)}px ${(-heroMY*0.42).toFixed(2)}px`;
  heroDepthRaf=(Math.abs(hmTX-heroMX)>0.1||Math.abs(hmTY-heroMY)>0.1)?requestAnimationFrame(heroDepthLoop):null;
}
if(matchMedia('(hover:hover) and (pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  window.addEventListener('mousemove',e=>{
    if(window.scrollY>window.innerHeight)return;
    hmTX=((e.clientX/window.innerWidth)-0.5)*26;
    hmTY=((e.clientY/window.innerHeight)-0.5)*18;
    if(!heroDepthRaf)heroDepthRaf=requestAnimationFrame(heroDepthLoop);
  },{passive:true});
}
const toNextBtn=document.getElementById('toNext'),heroEl=document.querySelector('.hero');
// Anclas de navegación en orden documental
const SECTIONS=['top','metodo','firma','mandatos','mexico','partners','noresidente','operativa','persp','estatex','recursos','contacto'];

// Breadcrumbs: jerarquía por sección
const BREADCRUMBS_MAP={
  top:['Inicio'],
  metodo:['Inicio','Método'],
  firma:['Inicio','La firma'],
  mandatos:['Inicio','Mandatos'],
  mexico:['Inicio','México'],
  partners:['Inicio','Partners'],
  noresidente:['Inicio','No residentes'],
  operativa:['Inicio','Operativa'],
  persp:['Inicio','Perspectiva'],
  stmt:['Inicio','Declaración'],
  estatex:['Inicio','Estate.X'],
  recursos:['Inicio','Recursos'],
  contacto:['Inicio','Contacto'],
};
const BREADCRUMB_LABELS={
  es:{top:'Inicio',metodo:'Método',firma:'La firma',mandatos:'Mandatos',mexico:'México',partners:'Partners',noresidente:'No residentes',operativa:'Operativa',persp:'Perspectiva',stmt:'Declaración',estatex:'Estate.X',recursos:'Recursos',contacto:'Contacto'},
  en:{top:'Home',metodo:'Method',firma:'The firm',mandatos:'Mandates',mexico:'Mexico',partners:'Partners',noresidente:'Non-residents',operativa:'How it works',persp:'Perspective',stmt:'Statement',estatex:'Estate.X',recursos:'Resources',contacto:'Contact'},
  fr:{top:'Accueil',metodo:'Méthode',firma:'Le cabinet',mandatos:'Mandats',mexico:'Mexique',partners:'Partners',noresidente:'Non-résidents',operativa:'Fonctionnement',persp:'Perspective',stmt:'Déclaration',estatex:'Estate.X',recursos:'Ressources',contacto:'Contact'},
  eu:{top:'Hasiera',metodo:'Metodoa',firma:'Entitatea',mandatos:'Mandatuak',mexico:'Mexiko',partners:'Batzordeak',noresidente:'Ez den inbertitzaileak',operativa:'Nola egiten dugu',persp:'Ikuspegia',stmt:'Deklarazioa',estatex:'Estate.X',recursos:'Baliabideak',contacto:'Harremanetan'},
};
function getBreadcrumbLabel(sectionId,lang){
  const l=BREADCRUMB_LABELS[lang]||BREADCRUMB_LABELS.es;
  return l[sectionId]||sectionId;
}
function updateBreadcrumbs(activeId){
  const nav=document.querySelector('.breadcrumbs');
  const ol=document.querySelector('.breadcrumbs-list');
  if(!nav||!ol)return;
  const lang=document.documentElement.getAttribute('lang')||'es';
  const path=BREADCRUMBS_MAP[activeId]||['Inicio'];
  ol.innerHTML='';
  path.forEach((id,i)=>{
    const li=document.createElement('li');
    li.className='breadcrumb-item'+(i===path.length-1?' breadcrumb-current':'');
    if(i===path.length-1){
      li.setAttribute('aria-current','page');
      li.textContent=getBreadcrumbLabel(id,lang);
    }else{
      const a=document.createElement('a');
      a.href='#'+id;
      a.textContent=getBreadcrumbLabel(id,lang);
      li.appendChild(a);
      const sep=document.createElement('span');
      sep.className='breadcrumb-separator';
      sep.setAttribute('aria-hidden','true');
      sep.textContent='›';
      li.appendChild(sep);
    }
    ol.appendChild(li);
  });
}
function goToSection(dir){
  const y=window.scrollY,vh=window.innerHeight,smooth=!matchMedia('(prefers-reduced-motion: reduce)').matches;
  const tops=SECTIONS.map(id=>{
    const el=document.getElementById(id);
    return el?Math.max(0,el.getBoundingClientRect().top+y-(id==='top'?0:88)):0;
  });
  let target;
  if(dir>0){ target=tops.find(t=>t>y+12); if(target===undefined)target=document.documentElement.scrollHeight-vh; }
  else { const prev=tops.filter(t=>t<y-12); target=prev.length?prev[prev.length-1]:0; }
  window.scrollTo({top:target,behavior:smooth?'smooth':'auto'});
}
const navGondola=document.querySelector('.brand-mark .nav-gondola');
const prefersReducedMotionQuery=matchMedia('(prefers-reduced-motion: reduce)');
let scrollRaf=null;
function onScrollFrame(){
  const y=window.scrollY;
  navEl.classList.toggle('is-scrolled',y>30);
  if(heroBg && y<window.innerHeight){heroBg.style.transform=`scale(1.08) translate(${heroMX}px, ${y*0.04 + heroMY}px)`}
  if(progressBar){
    const max=document.documentElement.scrollHeight-window.innerHeight;
    progressBar.style.transform='scaleX('+(max>0?Math.min(1,y/max):0)+')';
  }
  // Navegación por secciones: el par de flechas aparece tras el hero y se
  // desactiva en los extremos, para no ofrecer un salto que no existe.
  if(toTopBtn)toTopBtn.classList.toggle('show',y>window.innerHeight*0.6);
  if(toNextBtn){
    const atEnd=y+window.innerHeight>=document.documentElement.scrollHeight-40;
    toNextBtn.classList.toggle('show',!atEnd);
  }
  if(heroEl)heroEl.classList.toggle('scrolled',y>90);
  // La góndola del logotipo avanza por el puente según el progreso de lectura
  if(navGondola){
    const max=document.documentElement.scrollHeight-window.innerHeight;
    const k=max>0?Math.min(1,y/max):0;
    navGondola.style.translate=(k*17).toFixed(2)+'px 0';
  }
  // Paralaje diferencial de la marca de agua 6174: se mueve a menor velocidad que
  // el scroll, generando profundidad. Solo cuando la sección está en vista.
  if(philNum && !prefersReducedMotionQuery.matches){
    const r=philSection.getBoundingClientRect();
    if(r.bottom>0 && r.top<window.innerHeight){
      const progress=(window.innerHeight-r.top)/(window.innerHeight+r.height);
      philNum.style.transform=`translate(-50%,calc(-50% + ${(progress-0.5)*70}px))`;
    }
  }
  // Actualizar breadcrumbs según sección activa en viewport
  let activeId='top';
  for(const id of SECTIONS){
    const el=document.getElementById(id);
    if(el){
      const r=el.getBoundingClientRect();
      if(r.top<=window.innerHeight*0.35 && r.bottom>=window.innerHeight*0.35){
        activeId=id;break;
      }
    }
  }
  updateBreadcrumbs(activeId);

  scrollRaf=null;
}
window.addEventListener('scroll',()=>{if(!scrollRaf)scrollRaf=requestAnimationFrame(onScrollFrame)},{passive:true});
onScrollFrame();
/* UI/UX 2026 · 3 — Navegación entre secciones con transición de vista.
   El salto deja de ser un corte y pasa a ser una disolución continua. */
if(toTopBtn)toTopBtn.addEventListener('click',()=>withTransition(()=>goToSection(-1)));
if(toNextBtn)toNextBtn.addEventListener('click',()=>withTransition(()=>goToSection(1)));
document.querySelectorAll('.nav-right a.ct[href^="#"]').forEach(a=>{
  a.addEventListener('click',e=>{
    const dest=document.getElementById(a.getAttribute('href').slice(1));
    if(!dest)return;
    e.preventDefault();
    withTransition(()=>{
      const y=dest.getBoundingClientRect().top+window.scrollY-88;
      window.scrollTo({top:Math.max(0,y),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
      history.replaceState(null,'',a.getAttribute('href'));
    });
  });
});

/* ═══════════ EMAIL COPY ═══════════ */
document.getElementById('copyBtn').addEventListener('click',async(e)=>{
  e.preventDefault();
  const es=root.getAttribute('lang')==='es',msg=document.getElementById('copyMsg');
  try{await navigator.clipboard.writeText('estate@kaprekar.ai');msg.textContent=es?'✓ copiado':'✓ copied'}
  catch(err){msg.textContent=es?'estate@kaprekar.ai':'estate@kaprekar.ai'}
  setTimeout(()=>msg.textContent='',2200);
});

/* ═══════════ PUNTOS DE EXTENSIÓN ═══════════
   Capa de eventos para integraciones futuras (CRM, automatizaciones, analítica
   propia, agentes de IA). No hace nada por sí sola: solo emite eventos del DOM
   que un script externo puede escuchar SIN tocar este archivo.

   Uso desde un script propio:
     document.addEventListener('kpk:event', e => {
       // e.detail = { type, meta, ts, lang, path }
       // p. ej. enviar a un CRM, a n8n/Make, o a un endpoint propio
     });

   Eventos emitidos: 'modal_open', 'template_download', 'email_copy',
   'lang_change', 'theme_change', 'whistleblower_submit', 'section_view'.

   Nota de cumplimiento: NO se emite ningún dato personal. Si en el futuro se
   conecta un destino externo, deberá declararse en la Política de Privacidad,
   condicionarse al consentimiento analítico y añadirse al Registro del art. 30. */
window.KPK = window.KPK || {};
KPK.emit = function(type, meta){
  try{
    document.dispatchEvent(new CustomEvent('kpk:event',{detail:{
      type: type,
      meta: meta || null,
      ts: new Date().toISOString(),
      lang: document.documentElement.getAttribute('lang'),
      path: location.pathname + location.hash
    }}));
  }catch(e){}
};
KPK.version = '1.0';
KPK.consent = function(){ try{ return JSON.parse(localStorage.getItem('kaprekar_cookie_consent')||'null'); }catch(e){ return null; } };

/* ═══════════ CONFIG (CTO layer, ready for future backend) ═══════════ */
window.KAPREKAR_CONFIG={
  env:"production",
  /* Sin base de datos ni proveedor externo: la arquitectura no persiste datos
     personales (art. 25 RGPD). Cualquier integración futura debe declararse en
     la Política de Privacidad y en el Registro del art. 30 antes de activarse. */
  endpoints:{whistleblower:"/.netlify/functions/whistleblower"}
};
/**
 * Envía un payload (p.ej. el canal de denuncias) al backend configurado.
 * Sin compilador que lo garantice, la forma del valor devuelto es la única
 * fuente de verdad para quien llame a esta función — de ahí el JSDoc.
 * @param {string} kind - clave del endpoint en KAPREKAR_CONFIG.endpoints (p.ej. 'whistleblower')
 * @param {object} payload - cuerpo a enviar, serializado tal cual con JSON.stringify
 * @returns {Promise<{ok:true}|{ok:true,demo:true}|{ok:false,error:string}>}
 *   - {ok:true} el backend confirmó la entrega real
 *   - {ok:true,demo:true} no hay backend configurado (desarrollo local/file://); nunca ocurre en producción real
 *   - {ok:false,error} el backend respondió con error o fue inalcanzable — nunca se enmascara como éxito
 */
async function kpkSubmit(kind,payload){
  const cfg=window.KAPREKAR_CONFIG;
  const url=cfg.endpoints?.[kind];
  if(url && cfg.env==='production' && location.protocol!=='file:'){
    try{
      const r=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});
      if(r.ok)return{ok:true};
      return{ok:false,error:'http_'+r.status}; // la función respondió, pero con error — NO se enmascara como éxito
    }catch(e){
      return{ok:false,error:'network'}; // endpoint inalcanzable — NO se enmascara como éxito
    }
  }
  // Solo llega aquí si no hay backend configurado en absoluto (desarrollo local / file://) — modo demo explícito, nunca en producción real
  console.info(`[Kaprekar demo] ${kind} submission:`,payload);
  return{ok:true,demo:true};
}

/* ═══════════ COOKIES (AEPD) ═══════════ */
const CK='kaprekar_cookie_consent';
function getConsent(){try{return JSON.parse(localStorage.getItem(CK))}catch(e){return null}}
function saveConsent(o){o.ts=new Date().toISOString();try{localStorage.setItem(CK,JSON.stringify(o))}catch(e){}}
const banner=document.getElementById('cookieBanner');
function showBanner(){banner.classList.add('show')}
function hideBanner(){banner.classList.remove('show')}
document.getElementById('ckAccept').addEventListener('click',()=>{saveConsent({essential:true,analytics:true});hideBanner()});
document.getElementById('ckReject').addEventListener('click',()=>{saveConsent({essential:true,analytics:false});hideBanner()});
document.getElementById('ckConfig').addEventListener('click',()=>{hideBanner();openCookiePrefs()});
function openCookiePrefs(){const c=getConsent()||{essential:true,analytics:false};renderModal('cookieprefs',c)}

/* ═══════════ LEGAL CONTENT (ES/EN) — revisión 21 julio 2026 ═══════════ */
const L={
 legal:{es:{t:'Aviso Legal',h:`<h4>1. Datos identificativos</h4><p>En cumplimiento del art. 10 de la Ley 34/2002 (LSSI-CE), este sitio es titularidad de <strong>Kaprekar Estate.X</strong>, sociedad del holding Kaprekar.AI dedicada a la intermediación inmobiliaria, con domicilio en Gatika, Bizkaia, País Vasco (España). Contacto: estate@kaprekar.ai · +34 630 077 332. CEO: D. Aitor Atxurra Peña · CFO: D. Carlos Valentín Antón Quintana · CIO: D. Jesús Manuel Landaluce Domínguez.</p><p>Kaprekar Estate.X opera bajo <strong>normativa foral de Bizkaia</strong>, en virtud del Concierto Económico con la Comunidad Autónoma del País Vasco. Sus obligaciones tributarias y censales corresponden a la <strong>Hacienda Foral de Bizkaia (Diputación Foral de Bizkaia)</strong>, incluidas las derivadas del sistema <strong>Batuz/TicketBAI</strong> de facturación y registro de operaciones económicas, cuando resulten aplicables a su actividad. El NIF y los datos de inscripción registral se facilitarán a requerimiento y se incorporarán a este apartado conforme al art. 10 de la LSSI-CE.</p><h4>2. Objeto</h4><p>Kaprekar Estate.X actúa como intermediario inmobiliario de alto nivel ("real estate bridger") entre patrimonio y oportunidad, a escala internacional. El acceso a la información sobre operaciones o activos concretos se concede de forma individual, por mandato, contacto directo o recomendación; este sitio no constituye catálogo, portal ni oferta pública. Kaprekar Estate.X cuenta con un socio de representación en Ciudad de México (contacto: mex@kaprekar.ai) para consultas relativas a México; dicho socio opera bajo su propia responsabilidad jurídica y no constituye sucursal ni establecimiento permanente de Kaprekar Estate.X en México.</p><h4>3. Naturaleza de la actividad y ámbito regulatorio</h4><p>Kaprekar Estate.X presta exclusivamente servicios de <strong>intermediación inmobiliaria</strong>. No es una empresa de servicios de inversión, sociedad gestora ni entidad financiera, y no está autorizada ni supervisada por la <strong>Comisión Nacional del Mercado de Valores (CNMV)</strong> ni por el Banco de España. No presta servicios sujetos a la Directiva MiFID II ni a la Ley del Mercado de Valores, ni ofrece asesoramiento de inversión, gestión de carteras o colocación de instrumentos financieros. Las referencias a "método", "equilibrio" o a la constante matemática de Kaprekar son metodológicas y descriptivas de nuestro enfoque analítico aplicado a operaciones inmobiliarias; en ningún caso constituyen promesa, previsión de rentabilidad ni oferta de producto financiero. Este sitio tampoco presta servicios de intermediación de contenidos de terceros, alojamiento, mercado en línea ni motor de búsqueda; por tanto, el Reglamento (UE) 2022/2065 de Servicios Digitales (DSA) no le resulta aplicable.</p><h4>4. Condiciones de uso</h4><p>El acceso a este sitio atribuye la condición de usuario e implica la aceptación de las presentes condiciones. El usuario se compromete a usar el sitio conforme a la ley, la buena fe y el orden público.</p><h4>5. Propiedad intelectual e industrial</h4><p>Todos los contenidos (textos, diseño, código, marcas) son titularidad de Kaprekar Estate.X o de terceros que han autorizado su uso, protegidos por la normativa de propiedad intelectual e industrial. Diseño web: Arkimedia Marketing.</p><h4>6. Responsabilidad</h4><p>La información de este sitio tiene carácter orientativo y no constituye oferta vinculante ni asesoramiento financiero, fiscal o legal personalizado.</p><h4>7. Legislación y jurisdicción</h4><p>Estas condiciones se rigen por la legislación española. Para cualquier controversia, las partes se someten a los juzgados y tribunales de Bizkaia, salvo norma imperativa en contrario.</p><h4>8. Canal de denuncias</h4><p>Kaprekar Estate.X dispone de un Sistema Interno de Información conforme a la Ley 2/2023. Responsable del Sistema: D. Aitor Atxurra Peña (CEO). Accesible desde el pie de página, con acuse en 7 días y resolución en 3 meses.</p><h4>9. Uso aceptable y seguridad</h4><p>Queda prohibido cualquier uso que comprometa la seguridad o disponibilidad del sitio: intrusión, inyección de código, scraping no autorizado o uso fraudulento de los canales de contacto. Se aplican medidas conforme al art. 32 RGPD y se colabora con INCIBE-CERT ante incidentes.</p><h4>10. Consumidores y accesibilidad</h4><p>Los consumidores radicados en Euskadi pueden dirigirse a Kontsumobide – Instituto Vasco de Consumo. Este sitio procura la conformidad con WCAG 2.2 nivel AA; si detecta una barrera de acceso, escriba a estate@kaprekar.ai.</p><p style="margin-block-start:18px;font-size:.76rem;color:var(--muted)">Última revisión normativa: 15 de septiembre de 2026.</p>`},
   en:{t:'Legal Notice',h:`<h4>1. Identification</h4><p>Pursuant to art. 10 of Spanish Law 34/2002 (LSSI-CE), this site is owned by <strong>Kaprekar Estate.X</strong>, the a company within the Kaprekar.AI holding, dedicated to real estate intermediation, domiciled in Gatika, Bizkaia, Basque Country (Spain). Contact: estate@kaprekar.ai · +34 630 077 332. CEO: Mr. Aitor Atxurra Peña.</p><p>Kaprekar Estate.X operates under the <strong>foral (provincial) tax regime of Bizkaia</strong>, pursuant to the Economic Agreement with the Basque Autonomous Community. Its tax and census obligations fall to the <strong>Bizkaia Provincial Tax Authority (Diputación Foral de Bizkaia)</strong>, including those arising from the <strong>Batuz/TicketBAI</strong> invoicing and economic-transaction recording system, where applicable to its activity. The tax identification number and commercial registry details will be provided on request and added to this section in accordance with art. 10 LSSI-CE.</p><h4>2. Purpose</h4><p>Kaprekar Estate.X acts as a high-level real estate intermediary ("real estate bridger") between wealth and opportunity, internationally. Access to information on specific deals or assets is granted individually, by mandate, direct contact, or referral; this site is not a catalogue, portal or public offer. Kaprekar Estate.X has a representation partner in Mexico City (contact: mex@kaprekar.ai) for Mexico-related enquiries; this partner operates under its own legal responsibility and does not constitute a branch or permanent establishment of Kaprekar Estate.X in Mexico.</p><h4>3. Nature of the activity and regulatory scope</h4><p>Kaprekar Estate.X provides exclusively <strong>real estate intermediation</strong> services. It is not an investment services firm, management company or financial entity, and is not authorised or supervised by the <strong>Spanish National Securities Market Commission (CNMV)</strong> or the Bank of Spain. It does not provide services subject to the MiFID II Directive or the Spanish Securities Market Law, nor does it offer investment advice, portfolio management or placement of financial instruments. References to "method", "equilibrium" or the Kaprekar mathematical constant are methodological and descriptive of our analytical approach to real estate transactions; they do not constitute a promise, a return forecast, or an offer of a financial product. This site does not provide third-party content intermediation, hosting, online marketplace or search engine services; Regulation (EU) 2022/2065 on Digital Services (DSA) therefore does not apply to it.</p><h4>4. Terms of use</h4><p>Accessing this site grants user status and implies acceptance of these terms. Users agree to use the site lawfully and in good faith.</p><h4>5. Intellectual property</h4><p>All content (text, design, code, trademarks) belongs to Kaprekar Estate.X or duly authorising third parties. Web design: Arkimedia Marketing.</p><h4>6. Liability</h4><p>Information herein is indicative and constitutes neither a binding offer nor personalised financial, tax or legal advice.</p><h4>7. Law & jurisdiction</h4><p>These terms are governed by Spanish law. Disputes are submitted to the courts of Bizkaia, save for mandatory rules.</p><h4>8. Whistleblower channel</h4><p>Kaprekar Estate.X operates an Internal Reporting System under Spanish Law 2/2023. System Officer: Mr. Aitor Atxurra Peña (CEO). Accessible from the footer, with acknowledgement within 7 days and resolution within 3 months.</p><h4>9. Acceptable use & security</h4><p>Any use compromising site security or availability is prohibited: intrusion, code injection, unauthorised scraping, or fraudulent use of contact channels. Measures under art. 32 GDPR apply, with INCIBE-CERT cooperation on incidents.</p><h4>10. Consumers & accessibility</h4><p>Consumers based in the Basque Country may contact Kontsumobide. This site strives for WCAG 2.2 AA; report access barriers to estate@kaprekar.ai.</p><p style="margin-block-start:18px;font-size:.76rem;color:var(--muted)">Last regulatory review: 15 September 2026.</p>`}},
 privacy:{es:{t:'Política de Privacidad',h:`<h4>Responsable del tratamiento</h4><p><strong>Kaprekar Estate.X</strong> (Grupo Kaprekar AI) · Gatika, Bizkaia (España) · estate@kaprekar.ai.</p><h4>Finalidad</h4><p>Este sitio no dispone de formulario público. Cuando usted nos escribe directamente por correo, tratamos su dirección de email y el contenido del mensaje para: (a) atender su solicitud de contacto; (b) valorar y, en su caso, dar curso a la relación u operación planteada; (c) cumplir obligaciones legales, incluida la diligencia debida en prevención de blanqueo de capitales (Ley 10/2010) si la relación prospera.</p><h4>Base jurídica</h4><p>Medidas precontractuales a petición del interesado (art. 6.1.b RGPD) e interés legítimo en gestionar la correspondencia recibida (art. 6.1.f); obligación legal (art. 6.1.c) para las obligaciones de PBC y fiscales si procede.</p><h4>Conservación</h4><p>Los correos recibidos que no originen relación profesional se suprimen en un plazo máximo de <strong>90 días</strong> desde la última comunicación. No se mantiene base de contactos ni lista de difusión alguna. Si se formaliza una relación, rigen los plazos legales aplicables: <strong>10 años</strong> para la documentación sujeta a la Ley 10/2010 de prevención del blanqueo de capitales, transcurridos los cuales se destruye de forma certificada.</p><h4>Destinatarios</h4><p>No se ceden datos a terceros salvo obligación legal (SEPBLAC, autoridades fiscales) o encargados de tratamiento estrictamente necesarios, con las debidas garantías. No se realizan transferencias internacionales sin garantías adecuadas.</p><h4>Recursos de terceros: tipografías</h4><p>Este sitio carga las tipografias Cormorant Garamond, Inter y JetBrains Mono desde los servidores de <strong>Google Fonts</strong> (fonts.googleapis.com / fonts.gstatic.com). Esta carga implica que su direccion IP se transmite a Google como parte de la solicitud tecnica del recurso, con base en el interes legitimo en la correcta presentacion tipografica del sitio (art. 6.1.f RGPD). Google actua aqui como encargado tecnico de entrega de contenido; no se han detectado cookies propias de seguimiento asociadas a este servicio en su configuracion actual. Puede evitar esta transmision bloqueando estos dominios mediante extensiones del navegador, sin que ello afecte a la funcionalidad esencial del sitio.</p><h4>Enlaces externos</h4><p>Este sitio incluye enlaces a recursos de terceros con fines informativos (por ejemplo, en el panel Estate.X: Banco de Espana, BCE, INE, Federal Reserve Bank of New York, CME Group, FRED, Yardeni Research, Investor.gov). Estos enlaces requieren una accion explicita del usuario (clic) y no implican transmision automatica de datos por nuestra parte. Kaprekar Estate.X no controla ni se responsabiliza de las politicas de privacidad de los sitios enlazados.</p><h4>Decisiones automatizadas e IA</h4><p>No se adoptan decisiones automatizadas con efectos jurídicos basadas únicamente en IA. Toda valoración es realizada por una persona (Reglamento UE 2024/1689).</p><h4>Sus derechos</h4><p>Puede ejercer los derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad escribiendo a estate@kaprekar.ai, acreditando su identidad. Responderemos en el plazo máximo de un mes (art. 12 RGPD).</p><h4>Autoridad de control</h4><p>La autoridad competente es la <strong>Agencia Española de Protección de Datos (AEPD)</strong> — www.aepd.es, C/ Jorge Juan 6, 28001 Madrid. La Agencia Vasca de Protección de Datos (AVPD/DBEB) ejerce competencias sobre el sector público vasco.</p><h4>Seguridad de la información</h4><p>Aplicamos medidas conforme al art. 32 RGPD: cifrado TLS, minimización, control de acceso y registro de actividad, con NIS2 (UE 2022/2555) y el Esquema Nacional de Seguridad como referencia de buenas prácticas. Las violaciones de seguridad se notificarán a la AEPD en 72 horas cuando proceda (art. 33 RGPD).</p><p style="margin-block-start:18px;font-size:.76rem;color:var(--muted)">Última revisión normativa: 15 de septiembre de 2026.</p>`},
   en:{t:'Privacy Policy',h:`<h4>Data controller</h4><p><strong>Kaprekar Estate.X</strong> (Kaprekar AI Group) · Gatika, Bizkaia (Spain) · estate@kaprekar.ai.</p><h4>Purpose</h4><p>This site has no public form. When you write to us directly by email, we process your email address and message content to: (a) handle your enquiry; (b) assess and, where applicable, progress the relationship or deal raised; (c) comply with legal obligations, including AML due diligence (Law 10/2010) should the relationship proceed.</p><h4>Legal basis</h4><p>Pre-contractual measures at the data subject’s request (art. 6.1.b GDPR) and legitimate interest in handling received correspondence (art. 6.1.f); legal obligation (art. 6.1.c) for AML and tax duties where applicable.</p><h4>Retention</h4><p>Emails that do not lead to a professional relationship are deleted within a maximum of <strong>90 days</strong> from the last communication. No contact database or mailing list is maintained. Where a relationship is formalised, applicable legal retention periods apply: <strong>10 years</strong> for documentation subject to Spanish Law 10/2010 on the prevention of money laundering, after which it is destroyed under certification.</p><h4>Recipients</h4><p>No data is shared except by legal obligation (SEPBLAC, tax authorities) or with strictly necessary processors under contractual safeguards. No international transfers without adequate guarantees.</p><h4>Third-party resources: web fonts</h4><p>This site loads the Cormorant Garamond, Inter and JetBrains Mono typefaces from <strong>Google Fonts</strong> servers (fonts.googleapis.com / fonts.gstatic.com). This causes your IP address to be transmitted to Google as part of the technical resource request, based on legitimate interest in correct typographic rendering (art. 6.1.f GDPR). Google acts here as a technical content-delivery processor; no proprietary tracking cookies from this service have been detected in its current configuration. You may prevent this transmission by blocking these domains via browser extensions, without affecting the site’s essential functionality.</p><h4>External links</h4><p>This site includes links to third-party resources for informational purposes (for example, in the Estate.X panel: Banco de Espana, ECB, INE, Federal Reserve Bank of New York, CME Group, FRED, Yardeni Research, Investor.gov). These links require an explicit user action (a click) and do not involve automatic data transmission on our part. Kaprekar Estate.X does not control and is not responsible for the privacy policies of linked sites.</p><h4>Automated decisions & AI</h4><p>No automated decisions with legal effects are made solely by AI. Every assessment is made by a person (EU Regulation 2024/1689).</p><h4>Your rights</h4><p>You may exercise access, rectification, erasure, objection, restriction and portability rights at estate@kaprekar.ai, providing proof of identity. We respond within one month (art. 12 GDPR).</p><h4>Supervisory authority</h4><p>The competent authority is the <strong>Spanish Data Protection Agency (AEPD)</strong> — www.aepd.es, C/ Jorge Juan 6, 28001 Madrid. The Basque Data Protection Authority (AVPD/DBEB) holds competence over the Basque public sector.</p><h4>Information security</h4><p>We apply measures under art. 32 GDPR: TLS encryption, minimisation, access control and activity logging, aligned with NIS2 (EU 2022/2555) and Spain’s National Security Framework (ENS). Security breaches are notified to the AEPD within 72 hours where required (art. 33 GDPR).</p><p style="margin-block-start:18px;font-size:.76rem;color:var(--muted)">Last regulatory review: 15 September 2026.</p>`}},
 cookies:{es:{t:'Política de Cookies',h:`<h4>¿Qué son?</h4><p>Pequeños archivos que se almacenan en su dispositivo al navegar. Conforme al art. 22.2 LSSI-CE y a la guía de la AEPD, solo instalamos cookies no esenciales con su consentimiento.</p><h4>Tipos que utilizamos</h4><table><tr><th>Cookie</th><th>Tipo</th><th>Finalidad</th><th>Duración</th></tr><tr><td>kaprekar_cookie_consent</td><td>Técnica (exenta)</td><td>Recordar su elección de cookies</td><td>12 meses</td></tr><tr><td>kpk_theme / kpk_lang</td><td>Técnica (exenta)</td><td>Preferencia de tema e idioma</td><td>Persistente</td></tr><tr><td>_analytics_*</td><td>Análisis (consentimiento)</td><td>Medición agregada de uso</td><td>13 meses</td></tr></table><h4>Gestión del consentimiento</h4><p>Puede aceptar, rechazar o configurar las cookies en cualquier momento mediante <strong>Preferencias de Cookies</strong> (pie de página). Las de análisis permanecen bloqueadas hasta que usted las acepta.</p><h4>Revocación</h4><p>Puede retirar su consentimiento en cualquier momento sin afectar a la licitud del tratamiento previo.</p><h4>Marco normativo</h4><p>Art. 22.2 LSSI-CE, Directiva ePrivacy 2002/58/CE, RGPD y la Guía de cookies de la AEPD (mayo 2024, Directrices 03/2022 CEPD sobre patrones engañosos): aceptar y rechazar se presentan al mismo nivel. La reforma europea del régimen de cookies sigue en tramitación.</p><p style="margin-block-start:18px;font-size:.76rem;color:var(--muted)">Última revisión normativa: 15 de septiembre de 2026.</p>`},
   en:{t:'Cookie Policy',h:`<h4>What are they?</h4><p>Small files stored on your device while browsing. Under art. 22.2 LSSI-CE and AEPD guidance, we only install non-essential cookies with your consent.</p><h4>Types we use</h4><table><tr><th>Cookie</th><th>Type</th><th>Purpose</th><th>Duration</th></tr><tr><td>kaprekar_cookie_consent</td><td>Technical (exempt)</td><td>Remember your cookie choice</td><td>12 months</td></tr><tr><td>kpk_theme / kpk_lang</td><td>Technical (exempt)</td><td>Theme and language preference</td><td>Persistent</td></tr><tr><td>_analytics_*</td><td>Analytics (consent)</td><td>Aggregated usage measurement</td><td>13 months</td></tr></table><h4>Consent management</h4><p>You may accept, reject or configure cookies anytime via <strong>Cookie Preferences</strong> (footer). Analytics cookies stay blocked until accepted.</p><h4>Withdrawal</h4><p>You may withdraw consent anytime without affecting prior lawful processing.</p><h4>Regulatory framework</h4><p>Art. 22.2 LSSI-CE, ePrivacy Directive 2002/58/EC, GDPR and the AEPD cookie guide (May 2024, EDPB Guidelines 03/2022): accept and reject at the same level. The EU cookie-regime reform remains under legislative procedure.</p><p style="margin-block-start:18px;font-size:.76rem;color:var(--muted)">Last regulatory review: 15 September 2026.</p>`}},
 ai:{es:{t:'Aviso de Inteligencia Artificial',h:`<h4>Transparencia</h4><p>Cuando empleamos herramientas de inteligencia artificial del Grupo Kaprekar AI como apoyo analítico interno, lo hacemos conforme al Reglamento (UE) 2024/1689.</p><h4>Uso responsable</h4><ul><li>La IA se utiliza como <strong>apoyo interno</strong>; no sustituye el criterio profesional.</li><li><strong>No se adoptan decisiones automatizadas</strong> con efectos jurídicos o significativos sobre las personas basadas únicamente en IA.</li><li>Toda valoración de una solicitud o proyecto es <strong>revisada por una persona</strong> antes de cualquier respuesta.</li></ul><h4>Estado normativo</h4><p>El Reglamento (UE) 2024/1689 ha sido reformado por el <strong>Reglamento (UE) 2026/1744 — "Ómnibus Digital sobre IA"</strong>, publicado en el Diario Oficial de la UE el 24 de julio de 2026 y <strong>en vigor desde el 27 de julio de 2026</strong>. La fecha general de aplicación del 2 de agosto de 2026 se mantiene para lo que no tiene calendario específico, incluidas las obligaciones de transparencia del artículo 50 (identificación de contenido generado por IA), que <strong>no se han aplazado</strong>. Lo que sí cambia: las obligaciones de los sistemas de alto riesgo del Anexo III (RRHH, scoring, seguros, educación, biometría) se trasladan del 2 de agosto de 2026 al <strong>2 de diciembre de 2027</strong>; los del Anexo I (IA integrada en productos regulados — dispositivos médicos, maquinaria, juguetes) pasan al 2 de agosto de 2028. El plazo transitorio para el marcado de contenido sintético (art. 50.2) se reduce de seis a tres meses, con nueva fecha límite el 2 de diciembre de 2026 para sistemas ya en el mercado antes del 2 de agosto de 2026. El Ómnibus añade además dos nuevas prácticas prohibidas —contenido íntimo no consentido y material de abuso sexual infantil generado por IA—, aplicables desde el 2 de diciembre de 2026; ninguna resulta pertinente a nuestra actividad. Nuestro compromiso no depende de estos calendarios: no operamos sistemas de alto riesgo (ni del Anexo I ni del Anexo III) y mantenemos supervisión humana efectiva en todo momento.</p><p style="margin-block-start:18px;font-size:.76rem;color:var(--muted)">Última revisión normativa: 17 de octubre de 2026.</p><h4>Calendario de aplicación</h4><table class="ai-cal"><caption>Reglamento (UE) 2024/1689, reformado por (UE) 2026/1744 · verificado a 17 de octubre de 2026</caption><thead><tr><th>Hito</th><th>Fecha</th><th>Estado</th></tr></thead><tbody>
<tr><td>Alfabetización en IA (art. 4)</td><td>2 feb 2025</td><td class="st vig">En vigor</td></tr>
<tr><td>Modelos de uso general (GPAI)</td><td>2 ago 2025</td><td class="st vig">En vigor</td></tr>
<tr><td>Transparencia (art. 50) — supervisa AESIA</td><td>2 ago 2026</td><td class="st vig">En vigor</td></tr>
<tr><td>Marcado técnico legible por máquina (art. 50.2)</td><td>2 dic 2026</td><td class="st tra">Transitorio</td></tr>
<tr><td>Alto riesgo — Anexo III</td><td>2 dic 2027</td><td class="st apl">Aplazado</td></tr>
<tr><td>Alto riesgo — Anexo I</td><td>2 ago 2028</td><td class="st apl">Aplazado</td></tr>
</tbody></table><p>La autoridad de vigilancia en España es la <strong>AESIA</strong> (Agencia Española de Supervisión de la Inteligencia Artificial), con sede en A Coruña, en coordinación con la AEPD para lo relativo a datos personales. Kaprekar Estate.X no opera sistemas de los Anexos I ni III, por lo que los dos últimos hitos no le resultan aplicables; las obligaciones de transparencia del artículo 50, sí, y se cumplen mediante este aviso y la supervisión humana descrita más arriba.</p>`},
   en:{t:'Artificial Intelligence Notice',h:`<h4>Transparency</h4><p>Where we use Kaprekar AI Group’s artificial intelligence tools as internal analytical support, we do so under Regulation (EU) 2024/1689.</p><h4>Responsible use</h4><ul><li>AI is used as <strong>internal support</strong>; it does not replace professional judgment.</li><li><strong>No automated decisions</strong> with legal or significant effects on individuals are made solely by AI.</li><li>Every assessment of an enquiry or project is <strong>reviewed by a person</strong> before any response.</li></ul><h4>Regulatory status</h4><p>Regulation (EU) 2024/1689 has been amended by <strong>Regulation (EU) 2026/1744 — the "Digital Omnibus on AI"</strong>, published in the Official Journal of the EU on 24 July 2026 and <strong>in force since 27 July 2026</strong>. The general application date of 2 August 2026 remains for matters without a specific timeline, including the Article 50 transparency obligations (identifying AI-generated content), which have <strong>not</strong> been postponed. What does change: Annex III high-risk obligations (HR, scoring, insurance, education, biometrics) move from 2 August 2026 to <strong>2 December 2027</strong>; Annex I high-risk systems (AI embedded in regulated products — medical devices, machinery, toys) move to 2 August 2028. The transitional period for marking synthetic content (art. 50.2) is shortened from six to three months, with a new deadline of 2 December 2026 for systems already on the market before 2 August 2026. The Omnibus also adds two new prohibited practices — non-consensual intimate content and AI-generated child sexual abuse material — applicable from 2 December 2026; neither is relevant to our activity. Our commitment does not depend on these timelines: we do not operate high-risk systems (Annex I or Annex III) and maintain effective human oversight at all times.</p><p style="margin-block-start:18px;font-size:.76rem;color:var(--muted)">Last regulatory review: 17 October 2026.</p><h4>Application timeline</h4><table class="ai-cal"><caption>Regulation (EU) 2024/1689, amended by (EU) 2026/1744 · verified 17 October 2026</caption><thead><tr><th>Milestone</th><th>Date</th><th>Status</th></tr></thead><tbody>
<tr><td>AI literacy (art. 4)</td><td>2 Feb 2025</td><td class="st vig">In force</td></tr>
<tr><td>General-purpose AI models (GPAI)</td><td>2 Aug 2025</td><td class="st vig">In force</td></tr>
<tr><td>Transparency (art. 50) — supervised by AESIA</td><td>2 Aug 2026</td><td class="st vig">In force</td></tr>
<tr><td>Machine-readable marking (art. 50.2)</td><td>2 Dec 2026</td><td class="st tra">Transitional</td></tr>
<tr><td>High-risk — Annex III</td><td>2 Dec 2027</td><td class="st apl">Postponed</td></tr>
<tr><td>High-risk — Annex I</td><td>2 Aug 2028</td><td class="st apl">Postponed</td></tr>
</tbody></table><p>The supervisory authority in Spain is <strong>AESIA</strong> (Spanish Agency for the Supervision of Artificial Intelligence), based in A Coruña, coordinating with the AEPD on personal data matters. Kaprekar Estate.X operates no Annex I or Annex III systems, so the final two milestones do not apply to it; the Article 50 transparency obligations do apply, and are met through this notice and the human oversight described above.</p>`}},
 prep:{es:{t:'Antes de escribir',h:`<p>No es un cuestionario ni una evaluación. Es, simplemente, lo que normalmente conviene tener a mano antes de iniciar una conversación seria — para que su primer correo avance más rápido.</p><h4>Identificación del principal</h4><p>Persona física o entidad en cuyo nombre se actúa. Si escribe en representación de un tercero, mandato o carta de representación.</p><h4>Origen de fondos</h4><p>Una narrativa clara del origen del capital — no cifras públicas, una explicación coherente que su propio banco o gestora ya le habrá pedido antes.</p><h4>Residencia fiscal</h4><p>A efectos de intercambio internacional de información, si resulta aplicable a su situación.</p><h4>Documentación KYC estándar</h4><p>La que su entidad, banco privado o gestora ya utilice habitualmente. No sustituye asesoramiento legal ni fiscal propio.</p><h4>Lo que esto NO es</h4><p>Kaprekar Estate.X <strong>no recopila, procesa ni almacena</strong> ninguna información a través de esta lista — no hay formulario detrás. Esta guía no constituye admisión, evaluación, cribado ni preaprobación de ningún tipo. No somos sujeto obligado de CRS (Common Reporting Standard) como intermediarios inmobiliarios; la diligencia debida formal, cuando proceda, se realiza tras el contacto directo, conforme a la Ley 10/2010.</p>`},
   en:{t:'Before you write',h:`<p>This is not a questionnaire or an assessment. It is simply what is usually worth having ready before starting a serious conversation — so your first email moves faster.</p><h4>Principal identification</h4><p>The individual or entity on whose behalf you are acting. If writing on behalf of a third party, mandate or letter of representation.</p><h4>Source of funds</h4><p>A clear narrative of the capital’s origin — not public figures, a coherent explanation your own bank or wealth manager will already have asked for.</p><h4>Tax residency</h4><p>For purposes of international information exchange, where applicable to your situation.</p><h4>Standard KYC documentation</h4><p>Whatever your entity, private bank or wealth manager already routinely uses. This does not replace your own legal or tax advice.</p><h4>What this is NOT</h4><p>Kaprekar Estate.X does <strong>not collect, process or store</strong> any information through this list — there is no form behind it. This guide does not constitute admission, screening or pre-approval of any kind. We are not a CRS (Common Reporting Standard) reporting entity as a real estate intermediary; formal due diligence, where applicable, takes place after direct contact, under Spanish Law 10/2010.</p>`}},
 templates:{es:{t:'Plantillas documentales',h:`<p>Tres borradores de uso interno, en formato de texto plano y editable. Son <strong>puntos de partida</strong> para preparar una conversación, no documentos vinculantes ni asesoramiento jurídico.</p>
  <div class="tpl-grid">
   <div class="tpl-card">
     <span class="tag">01 · NDA</span>
     <h5>Acuerdo de confidencialidad</h5>
     <p>Bilateral y genérico. Define información confidencial, plazo, excepciones y devolución. Sin cláusulas de no-elusión ni comisiones.</p>
     <button class="tpl-dl" type="button" data-tpl="nda">Descargar .txt</button>
   </div>
   <div class="tpl-card">
     <span class="tag">02 · Propuesta</span>
     <h5>Propuesta comercial</h5>
     <p>Estructura de una propuesta de encargo: alcance, exclusiones, plazos, honorarios y condiciones de aceptación.</p>
     <button class="tpl-dl" type="button" data-tpl="prop">Descargar .txt</button>
   </div>
   <div class="tpl-card">
     <span class="tag">03 · RFQ</span>
     <h5>Solicitud de oferta</h5>
     <p>Petición básica de condiciones a un proveedor o contraparte: objeto, requisitos, plazo de respuesta y criterios de valoración.</p>
     <button class="tpl-dl" type="button" data-tpl="rfq">Descargar .txt</button>
   </div>
   <div class="tpl-card">
     <span class="tag">04 · Checklist</span>
     <h5>Verificación de activo hotelero</h5>
     <p>Veinte puntos de comprobación antes de firmar: explotación, contrato, licencias, plantilla, obra y mercado. Lo que miramos nosotros.</p>
     <button class="tpl-dl" type="button" data-tpl="hotel">Descargar .txt</button>
   </div>
  </div>
  <p class="tpl-note"><strong>Antes de usarlas:</strong> son plantillas neutras, no adaptadas a su caso, jurisdicción ni operación. Requieren revisión por asesor jurídico propio antes de cualquier firma. Kaprekar Estate.X no asume responsabilidad por su uso, no las suscribe y su descarga no crea relación profesional alguna. Los campos entre corchetes deben completarse; los que no apliquen, eliminarse.</p>`},
   en:{t:'Document templates',h:`<p>Three internal-use drafts, in plain editable text. They are <strong>starting points</strong> for preparing a conversation, not binding documents or legal advice.</p>
  <div class="tpl-grid">
   <div class="tpl-card">
     <span class="tag">01 · NDA</span>
     <h5>Confidentiality agreement</h5>
     <p>Bilateral and generic. Defines confidential information, term, exceptions and return. No non-circumvention or fee clauses.</p>
     <button class="tpl-dl" type="button" data-tpl="nda">Download .txt</button>
   </div>
   <div class="tpl-card">
     <span class="tag">02 · Proposal</span>
     <h5>Commercial proposal</h5>
     <p>Structure of an engagement proposal: scope, exclusions, timeline, fees and acceptance terms.</p>
     <button class="tpl-dl" type="button" data-tpl="prop">Download .txt</button>
   </div>
   <div class="tpl-card">
     <span class="tag">03 · RFQ</span>
     <h5>Request for quotation</h5>
     <p>Basic request for terms from a supplier or counterparty: subject, requirements, response deadline and evaluation criteria.</p>
     <button class="tpl-dl" type="button" data-tpl="rfq">Download .txt</button>
   </div>
   <div class="tpl-card">
     <span class="tag">04 · Checklist</span>
     <h5>Hotel asset verification</h5>
     <p>Twenty checkpoints before signing: operations, contract, licences, staff, works and market. What we look at ourselves.</p>
     <button class="tpl-dl" type="button" data-tpl="hotel">Download .txt</button>
   </div>
  </div>
  <p class="tpl-note"><strong>Before use:</strong> these are neutral templates, not adapted to your case, jurisdiction or transaction. They require review by your own legal adviser before any signature. Kaprekar Estate.X assumes no liability for their use, does not endorse them, and downloading them creates no professional relationship. Bracketed fields must be completed; those that do not apply should be deleted.</p>`}},
 terms:{es:{t:'Términos y Condiciones',h:`<p>Estas condiciones regulan el uso de este sitio web y la relación previa a cualquier encargo. No sustituyen al contrato de mandato, que se formaliza por escrito y de forma individual.</p>
<h4>1. Naturaleza del servicio</h4><p>Kaprekar Estate.X presta servicios de <strong>intermediación y asesoramiento inmobiliario</strong>. No es una empresa de servicios de inversión, no gestiona carteras ni comercializa instrumentos financieros, y no está supervisada por la CNMV. Nada de lo publicado en este sitio constituye oferta, recomendación personalizada ni previsión de rentabilidad.</p>
<h4>2. Acceso y admisión</h4><p>El acceso a información sobre operaciones concretas <strong>no es un derecho del visitante</strong>: se concede de forma individual, por mandato, contacto directo o recomendación. Kaprekar Estate.X se reserva la facultad de no responder, no admitir un encargo o interrumpir una conversación en cualquier momento y sin obligación de motivar la decisión, salvo cuando la normativa exija lo contrario.</p>
<h4>3. Formalización del encargo</h4><p>Ninguna comunicación por correo electrónico, teléfono o mensaje constituye por sí sola un encargo vinculante. La relación profesional nace únicamente con un <strong>mandato o representación definidos por escrito</strong>, que fijará objeto, alcance, plazo y condiciones económicas antes de cualquier actuación.</p>
<h4>4. Diligencia debida</h4><p>Cuando resulte aplicable la Ley 10/2010 de prevención del blanqueo de capitales, la formalización queda condicionada a la verificación de identidad, titularidad real y origen de fondos. Es un <strong>requisito legal</strong>, no una condición discrecional, y su incumplimiento impide continuar.</p>
<h4>5. Confidencialidad recíproca</h4><p>La información intercambiada en el marco de una conversación o encargo es confidencial para ambas partes. Kaprekar Estate.X no divulga la identidad de sus contrapartes ni la existencia de operaciones; se espera reciprocidad.</p>
<h4>6. Contenido de Estate.X</h4><p>El panel Estate.X reproduce datos de fuentes públicas oficiales con su fecha de corte visible. Se ofrece <strong>a título informativo</strong>; no constituye asesoramiento de inversión ni garantía de vigencia. Verifique siempre la fecha antes de utilizarlo y contraste con la fuente original.</p>
<h4>7. Propiedad intelectual</h4><p>Los textos, el diseño, la marca, el método divulgado y el código de este sitio pertenecen a Kaprekar Estate.X o a quienes lo han desarrollado bajo encargo. Se permite la cita con atribución; no se permite la reproducción total o la adaptación con fines comerciales sin autorización escrita.</p>
<h4>8. Responsabilidad</h4><p>Kaprekar Estate.X no responde de decisiones adoptadas por terceros a partir de información publicada en este sitio, ni de la disponibilidad continuada del servicio. Cuando exista mandato escrito, la responsabilidad se rige por lo pactado en él.</p>
<h4>9. Ley aplicable</h4><p>Estas condiciones se rigen por la legislación española y por la normativa foral de Bizkaia en lo que resulte aplicable. Para consumidores, será competente el fuero legalmente previsto; en relaciones entre profesionales, los Juzgados y Tribunales de Bilbao (Bizkaia).</p>
<p style="margin-top:18px;font-size:.76rem;color:var(--muted)">Última revisión: 15 de septiembre de 2026.</p>`},
   en:{t:'Terms and Conditions',h:`<p>These terms govern the use of this website and the relationship prior to any engagement. They do not replace the mandate agreement, which is formalised in writing on an individual basis.</p>
<h4>1. Nature of the service</h4><p>Kaprekar Estate.X provides <strong>real estate intermediation and advisory</strong> services. It is not an investment services firm, does not manage portfolios or market financial instruments, and is not supervised by the CNMV. Nothing published on this site constitutes an offer, a personal recommendation, or a return forecast.</p>
<h4>2. Access and admission</h4><p>Access to information on specific transactions <strong>is not a visitor’s right</strong>: it is granted individually, by mandate, direct contact or referral. Kaprekar Estate.X reserves the right not to reply, not to accept an engagement, or to end a conversation at any time without any obligation to state reasons, except where the law requires otherwise.</p>
<h4>3. Formalising an engagement</h4><p>No email, phone call or message in itself constitutes a binding engagement. The professional relationship arises solely from a <strong>written mandate or defined representation</strong>, setting out subject matter, scope, timeline and commercial terms before any action is taken.</p>
<h4>4. Due diligence</h4><p>Where Spanish Law 10/2010 on the prevention of money laundering applies, formalisation is conditional upon verification of identity, beneficial ownership and source of funds. This is a <strong>legal requirement</strong>, not a discretionary condition, and non-compliance prevents continuation.</p>
<h4>5. Mutual confidentiality</h4><p>Information exchanged within a conversation or engagement is confidential for both parties. Kaprekar Estate.X does not disclose the identity of its counterparties or the existence of transactions; reciprocity is expected.</p>
<h4>6. Estate.X content</h4><p>The Estate.X panel reproduces data from official public sources with its as-of date visible. It is provided <strong>for information purposes</strong>; it is not investment advice nor a guarantee of currency. Always check the date before use and verify against the original source.</p>
<h4>7. Intellectual property</h4><p>The texts, design, brand, disclosed method and code of this site belong to Kaprekar Estate.X or to those who developed it under commission. Citation with attribution is permitted; full reproduction or commercial adaptation without written authorisation is not.</p>
<h4>8. Liability</h4><p>Kaprekar Estate.X is not liable for decisions taken by third parties based on information published on this site, nor for continuous availability of the service. Where a written mandate exists, liability is governed by its terms.</p>
<h4>9. Governing law</h4><p>These terms are governed by Spanish law and by the foral (provincial) regulations of Bizkaia where applicable. For consumers, the legally established venue applies; in business-to-business relations, the Courts of Bilbao (Bizkaia).</p>
<p style="margin-top:18px;font-size:.76rem;color:var(--muted)">Last reviewed: 15 September 2026.</p>`}},
 a11y:{es:{t:'Declaración de Accesibilidad',h:`<p>Kaprekar Estate.X se compromete a que este sitio sea accesible conforme a la norma <strong>UNE-EN 301 549:2019</strong> y a las Pautas de Accesibilidad para el Contenido Web <strong>WCAG 2.2, nivel AA</strong>.</p>
<h4>Situación de cumplimiento</h4><p>Este sitio es <strong>parcialmente conforme</strong> con WCAG 2.2 nivel AA. "Parcialmente conforme" significa que se cumplen la mayoría de los requisitos, con las excepciones que se detallan más abajo. La declaración se basa en una <strong>autoevaluación</strong> realizada por el equipo de desarrollo, no en una auditoría de tercero independiente.</p>
<h4>Medidas verificadas</h4><ul>
<li><strong>Contraste:</strong> todos los tokens de color de texto funcional superan la ratio 4,5:1 exigida, con margen de seguridad, verificados por cálculo directo de luminancia relativa en ambos temas (claro y oscuro).</li>
<li><strong>Navegación por teclado:</strong> enlace de salto al contenido principal, foco visible mediante <em>:focus-visible</em>, y captura de foco (<em>focus trap</em>) bidireccional en las ventanas modales con restauración al elemento de origen.</li>
<li><strong>Estructura semántica:</strong> puntos de referencia HTML5 (<em>header</em>, <em>nav</em>, <em>main</em>, <em>footer</em>), jerarquía de encabezados correcta y etiquetas asociadas a todos los campos de formulario.</li>
<li><strong>Movimiento:</strong> se respeta <em>prefers-reduced-motion</em>; la secuencia de apertura, el cursor de precisión y las animaciones decorativas se desactivan automáticamente.</li>
<li><strong>Sin dependencia del color:</strong> ninguna información se transmite únicamente mediante color; los indicadores incorporan etiqueta textual.</li>
<li><strong>Compatibilidad:</strong> verificado en los motores Chromium, Gecko (Firefox) y WebKit (Safari), incluidos dispositivos móviles.</li>
</ul>
<h4>Criterios nuevos de WCAG 2.2</h4><ul>
<li><strong>2.5.8 Tamaño del objetivo (mínimo):</strong> se midió cada elemento interactivo del sitio. Los grupos de controles —navegación, enlaces del pie, canales de contacto y fuentes de datos— se ampliaron a un área activa mínima de 24×24&nbsp;px mediante relleno vertical, sin alterar la composición visual. Los enlaces integrados en frases quedan amparados por la excepción "en línea" de la propia norma.</li>
<li><strong>2.4.11 Foco no oscurecido (mínimo):</strong> la barra de navegación fija no oculta el elemento enfocado; los destinos de ancla reservan margen superior suficiente.</li>
<li><strong>2.5.7 Movimientos de arrastre:</strong> no aplica — el sitio no incorpora ninguna interacción que requiera arrastrar.</li>
<li><strong>3.2.6 Ayuda coherente:</strong> los canales de contacto aparecen en la misma posición relativa en todas las vistas.</li>
<li><strong>3.3.7 Entrada redundante y 3.3.8 Autenticación accesible:</strong> no aplican — no existen formularios de varios pasos ni sistema de autenticación.</li>
</ul>
<h4>Contenido no accesible</h4><ul>
<li>La fotografía del encabezado es decorativa y se marca como tal; no transmite información necesaria para el uso del sitio.</li>
<li>Los elementos ornamentales de baja visibilidad (marca de agua "6174", reloj de coordenadas) están ocultos a los productos de apoyo mediante <em>aria-hidden</em>, por ser puramente estéticos.</li>
<li>No se ha realizado prueba con usuarios reales de productos de apoyo ni auditoría externa certificada. Si detecta una barrera, le pedimos que nos la comunique.</li>
</ul>
<h4>Vía de reclamación y contacto</h4><p>Puede comunicar cualquier barrera de accesibilidad, solicitar contenido en formato alternativo o presentar una queja escribiendo a <strong>estate@kaprekar.ai</strong>. Nos comprometemos a responder en un plazo máximo de <strong>20 días hábiles</strong>. Si no obtiene respuesta satisfactoria, puede dirigirse a <strong>Kontsumobide — Instituto Vasco de Consumo</strong> o a la autoridad competente en materia de consumo.</p>
<p style="margin-top:18px;font-size:.76rem;color:var(--muted)">Declaración preparada mediante autoevaluación. Última revisión: 15 de septiembre de 2026 (actualizada de WCAG 2.1 a WCAG 2.2).</p>`},
   en:{t:'Accessibility Statement',h:`<p>Kaprekar Estate.X is committed to making this site accessible in accordance with standard <strong>EN 301 549:2019</strong> and the Web Content Accessibility Guidelines <strong>WCAG 2.2, level AA</strong>.</p>
<h4>Compliance status</h4><p>This site is <strong>partially conformant</strong> with WCAG 2.2 level AA. "Partially conformant" means most requirements are met, with the exceptions detailed below. This statement is based on a <strong>self-assessment</strong> carried out by the development team, not an independent third-party audit.</p>
<h4>Verified measures</h4><ul>
<li><strong>Contrast:</strong> every functional text colour token exceeds the required 4.5:1 ratio with a safety margin, verified by direct relative-luminance calculation in both themes (light and dark).</li>
<li><strong>Keyboard navigation:</strong> skip link to main content, visible focus via <em>:focus-visible</em>, and bidirectional focus trap in modal dialogs with focus restoration to the triggering element.</li>
<li><strong>Semantic structure:</strong> HTML5 landmarks (<em>header</em>, <em>nav</em>, <em>main</em>, <em>footer</em>), correct heading hierarchy, and labels associated with every form field.</li>
<li><strong>Motion:</strong> <em>prefers-reduced-motion</em> is respected; the opening sequence, precision cursor and decorative animations are disabled automatically.</li>
<li><strong>No reliance on colour:</strong> no information is conveyed by colour alone; indicators include a textual label.</li>
<li><strong>Compatibility:</strong> verified on the Chromium, Gecko (Firefox) and WebKit (Safari) engines, including mobile devices.</li>
</ul>
<h4>New WCAG 2.2 criteria</h4><ul>
<li><strong>2.5.8 Target Size (Minimum):</strong> every interactive element on the site was measured. Groups of controls — navigation, footer links, contact channels and data sources — were enlarged to a minimum 24×24&nbsp;px active area via vertical padding, without altering the visual composition. Links embedded in sentences fall under the standard’s own "inline" exception.</li>
<li><strong>2.4.11 Focus Not Obscured (Minimum):</strong> the fixed navigation bar does not hide the focused element; anchor targets reserve sufficient top margin.</li>
<li><strong>2.5.7 Dragging Movements:</strong> not applicable — the site includes no interaction requiring dragging.</li>
<li><strong>3.2.6 Consistent Help:</strong> contact channels appear in the same relative position across all views.</li>
<li><strong>3.3.7 Redundant Entry and 3.3.8 Accessible Authentication:</strong> not applicable — there are no multi-step forms or authentication system.</li>
</ul>
<h4>Non-accessible content</h4><ul>
<li>The header photograph is decorative and marked as such; it conveys no information needed to use the site.</li>
<li>Low-visibility ornamental elements (the "6174" watermark, the coordinates clock) are hidden from assistive technology via <em>aria-hidden</em>, being purely aesthetic.</li>
<li>No testing with real assistive-technology users or certified external audit has been carried out. If you encounter a barrier, please tell us.</li>
</ul>
<h4>Feedback and complaints</h4><p>You may report any accessibility barrier, request content in an alternative format, or file a complaint by writing to <strong>estate@kaprekar.ai</strong>. We undertake to respond within a maximum of <strong>20 working days</strong>. If you do not receive a satisfactory response, you may contact <strong>Kontsumobide — Basque Institute of Consumer Affairs</strong> or the competent consumer authority.</p>
<p style="margin-top:18px;font-size:.76rem;color:var(--muted)">Statement prepared by self-assessment. Last reviewed: 15 September 2026 (upgraded from WCAG 2.1 to WCAG 2.2).</p>`}},
 compliance:{es:{t:'Panel de Cumplimiento',h:`<p>Estado real, verificado, de las medidas de protección de datos e IA aplicadas a este sitio — no una declaración de intenciones. Última auditoría: 15 de septiembre de 2026.</p>
  <div class="compliance-grid">
   <div class="compliance-cell"><h5>RGPD</h5><ul>
    <li>Registro de Actividades de Tratamiento (Art. 30)</li>
    <li>Base jurídica documentada por actividad</li>
    <li>Derechos ARCO+ vía estate@kaprekar.ai</li>
    <li>Minimización: no hay formulario que recoja datos</li>
    <li>DPIA evaluada: no requerida (riesgo bajo)</li>
   </ul></div>
   <div class="compliance-cell"><h5>LOPDGDD · Ley 2/2023</h5><ul>
    <li>Sistema Interno de Información operativo</li>
    <li>Responsable: D. Aitor Atxurra Peña (CEO)</li>
    <li>Acuse en 7 días, resolución en 3 meses</li>
    <li>Confidencialidad y no represalia garantizadas</li>
   </ul></div>
   <div class="compliance-cell"><h5>LSSI-CE · Cookies</h5><ul>
    <li>Consentimiento previo, granular, sin dark patterns</li>
    <li>Aceptar/Rechazar al mismo nivel visual</li>
    <li>Bloqueo técnico antes del consentimiento</li>
    <li>Aviso Legal art. 10 completo</li>
   </ul></div>
   <div class="compliance-cell"><h5>Reglamento (UE) 2026/1744 — IA</h5><ul>
    <li>Aviso de IA con estado normativo vigente</li>
    <li>Supervisión humana en toda valoración</li>
    <li>Sin sistemas de alto riesgo (Anexo I ni III)</li>
    <li>Sin decisiones automatizadas con efecto legal</li>
   </ul></div>
  </div>
  <div class="export-box">
   <p><strong>Exportar mis datos:</strong> este sitio no tiene servidor propio ni base de datos — el único dato que existe sobre usted vive en su propio navegador (tema, idioma, consentimiento de cookies). Puede exportarlo ahora mismo, en formato legible.</p>
   <button class="btn btn-solid" id="exportDataBtn" type="button">Exportar mis preferencias (.json)</button>
   <span id="exportMsg"></span>
  </div>
  <p style="margin-top:18px;font-size:.72rem;color:var(--muted-aa);line-height:1.7">Este panel no sustituye el <button class="inline-link-btn" onclick="openModal('privacy')">Aviso de Privacidad</button> completo, que tiene valor legal prioritario en caso de discrepancia.</p>`},
   en:{t:'Compliance Panel',h:`<p>Real, verified status of the data protection and AI measures applied to this site — not a statement of intent. Last audit: 15 September 2026.</p>
  <div class="compliance-grid">
   <div class="compliance-cell"><h5>GDPR</h5><ul>
    <li>Record of Processing Activities (Art. 30)</li>
    <li>Legal basis documented per activity</li>
    <li>Rights of access etc. via estate@kaprekar.ai</li>
    <li>Minimisation: no form collects data</li>
    <li>DPIA assessed: not required (low risk)</li>
   </ul></div>
   <div class="compliance-cell"><h5>LOPDGDD · Law 2/2023</h5><ul>
    <li>Internal Reporting System operational</li>
    <li>Officer: Mr. Aitor Atxurra Peña (CEO)</li>
    <li>Acknowledged in 7 days, resolved in 3 months</li>
    <li>Confidentiality and non-retaliation guaranteed</li>
   </ul></div>
   <div class="compliance-cell"><h5>LSSI-CE · Cookies</h5><ul>
    <li>Prior, granular consent, no dark patterns</li>
    <li>Accept/Reject at equal visual weight</li>
    <li>Technical blocking before consent</li>
    <li>Full Legal Notice, art. 10</li>
   </ul></div>
   <div class="compliance-cell"><h5>Regulation (EU) 2026/1744 — AI</h5><ul>
    <li>AI Notice with current regulatory status</li>
    <li>Human oversight on every assessment</li>
    <li>No high-risk systems (Annex I or III)</li>
    <li>No automated decisions with legal effect</li>
   </ul></div>
  </div>
  <div class="export-box">
   <p><strong>Export my data:</strong> this site has no server or database of its own — the only data that exists about you lives in your own browser (theme, language, cookie consent). You can export it right now, in readable format.</p>
   <button class="btn btn-solid" id="exportDataBtn" type="button">Export my preferences (.json)</button>
   <span id="exportMsg"></span>
  </div>
  <p style="margin-top:18px;font-size:.72rem;color:var(--muted-aa);line-height:1.7">This panel does not replace the full <button class="inline-link-btn" onclick="openModal('privacy')">Privacy Notice</button>, which prevails in case of discrepancy.</p>`}}
};

/* ═══════════ MODAL ENGINE ═══════════ */
const overlay=document.getElementById('modalOverlay'),mTitle=document.getElementById('modalTitle'),mBody=document.getElementById('modalBody'),mFoot=document.getElementById('modalFoot');
let currentModal=null;

function renderModal(type,ckState){
  currentModal=type;const lang=(root.getAttribute('lang')==='en')?'en':'es',es=lang==='es';mFoot.style.display='none';mFoot.innerHTML='';

  if(type==='cookieprefs'){
    const c=ckState||getConsent()||{essential:true,analytics:false};
    mTitle.textContent=es?'Preferencias de Cookies':'Cookie Preferences';
    mBody.innerHTML=`<p>${es?'Configure sus cookies por finalidad. Puede cambiar esta decisión en cualquier momento.':'Configure your cookies by purpose. You can change this anytime.'}</p>
      <div class="ck-pref"><div class="ck-pref-tx"><strong>${es?'Técnicas (necesarias)':'Technical (necessary)'}</strong><span>${es?'Imprescindibles. Siempre activas.':'Essential. Always on.'}</span></div><label class="switch"><input type="checkbox" checked disabled aria-label="${es?'Cookies técnicas, necesarias, siempre activas':'Technical cookies, necessary, always on'}"><span class="slider-tog"></span></label></div>
      <div class="ck-pref"><div class="ck-pref-tx"><strong>${es?'Análisis':'Analytics'}</strong><span>${es?'Medición agregada y anónima.':'Aggregated, anonymous measurement.'}</span></div><label class="switch"><input type="checkbox" id="prefAnalytics" aria-label="${es?'Cookies de análisis':'Analytics cookies'}" ${c.analytics?'checked':''}><span class="slider-tog"></span></label></div>`;
    mFoot.style.display='flex';
    mFoot.innerHTML=`<button class="btn" id="prefReject">${es?'Rechazar todo':'Reject all'}</button><button class="btn btn-solid" id="prefSave">${es?'Guardar':'Save'}</button>`;
    openOverlay();
    document.getElementById('prefSave').onclick=()=>{saveConsent({essential:true,analytics:document.getElementById('prefAnalytics').checked});closeModal()};
    document.getElementById('prefReject').onclick=()=>{saveConsent({essential:true,analytics:false});closeModal()};
    return;
  }

  if(type==='templates'){
    const data=(L[type]&&L[type][lang])||L[type].es;mTitle.textContent=data.t;mBody.innerHTML=data.h;avisoIdioma();
    openOverlay();
    const HDR=(t)=>`${t}\n${'='.repeat(t.length)}\n\nBORRADOR DE USO INTERNO — NO VINCULANTE\nRequiere revision por asesor juridico propio antes de su firma.\nGenerado desde estate.kaprekar.ai · ${new Date().toISOString().slice(0,10)}\n\n`;
    const TPL={
      nda: HDR(es?'ACUERDO DE CONFIDENCIALIDAD (NDA) — BILATERAL':'CONFIDENTIALITY AGREEMENT (NDA) — MUTUAL')+(es?
`ENTRE:
  Parte A: [NOMBRE / RAZON SOCIAL], [NIF/CIF], domicilio en [DIRECCION]
  Parte B: [NOMBRE / RAZON SOCIAL], [NIF/CIF], domicilio en [DIRECCION]
Fecha: [FECHA]

1. OBJETO
Las partes desean intercambiar informacion confidencial en el marco de [DESCRIBIR
EL CONTEXTO: evaluacion preliminar de una operacion, negociacion, etc.].

2. INFORMACION CONFIDENCIAL
Toda informacion, en cualquier soporte, identificada como confidencial o que por su
naturaleza deba considerarse tal, incluyendo datos economicos, tecnicos, comerciales
y la propia existencia de las conversaciones.

3. OBLIGACIONES
Cada parte se compromete a: (a) no divulgar la informacion a terceros sin
autorizacion escrita; (b) usarla unicamente para la finalidad del apartado 1;
(c) limitar el acceso a quienes deban conocerla, quedando obligados en los mismos
terminos; (d) aplicar medidas de proteccion razonables.

4. EXCEPCIONES
No se considera confidencial la informacion que: (a) fuera publica antes de su
comunicacion o lo sea despues sin incumplimiento; (b) ya obrara licitamente en poder
del receptor; (c) haya sido desarrollada de forma independiente; (d) deba revelarse
por imperativo legal o requerimiento de autoridad competente, notificandolo
previamente a la otra parte cuando sea legalmente posible.

5. PLAZO
Vigencia: [N] anos desde la fecha. Las obligaciones de confidencialidad subsisten
[N] anos tras su terminacion.

6. DEVOLUCION O DESTRUCCION
A requerimiento de la parte emisora, la receptora devolvera o destruira la
informacion y sus copias, certificandolo por escrito, salvo copias exigidas por
obligacion legal de conservacion.

7. AUSENCIA DE OTRAS OBLIGACIONES
Este acuerdo no obliga a celebrar operacion alguna, no concede licencia sobre
derechos de propiedad intelectual ni establece exclusividad, representacion o
derecho a comision de ninguna clase.

8. PROTECCION DE DATOS
Los datos personales intercambiados se trataran conforme al RGPD (UE 2016/679) y
la LOPDGDD, unicamente para la finalidad del apartado 1.

9. LEY Y JURISDICCION
Legislacion espanola. Fuero: [CIUDAD], salvo norma imperativa en contrario.

Parte A: ____________________    Parte B: ____________________
Nombre:                          Nombre:
Cargo:                           Cargo:`
:
`BETWEEN:
  Party A: [NAME / ENTITY], [TAX ID], registered at [ADDRESS]
  Party B: [NAME / ENTITY], [TAX ID], registered at [ADDRESS]
Date: [DATE]

1. PURPOSE
The parties wish to exchange confidential information in the context of [DESCRIBE
CONTEXT: preliminary assessment of a transaction, negotiation, etc.].

2. CONFIDENTIAL INFORMATION
All information, in any medium, identified as confidential or which by its nature
should be treated as such, including economic, technical and commercial data and
the very existence of the discussions.

3. OBLIGATIONS
Each party undertakes to: (a) not disclose the information to third parties without
written authorisation; (b) use it solely for the purpose in clause 1; (c) limit
access to those who need to know, bound on the same terms; (d) apply reasonable
protective measures.

4. EXCEPTIONS
Information is not confidential where it: (a) was public before disclosure or
becomes so without breach; (b) was already lawfully held by the recipient;
(c) was independently developed; (d) must be disclosed by law or by a competent
authority, notifying the other party in advance where legally possible.

5. TERM
Term: [N] years from the date. Confidentiality obligations survive for [N] years
after termination.

6. RETURN OR DESTRUCTION
At the disclosing party’s request, the recipient shall return or destroy the
information and its copies, certifying this in writing, except copies required by
a legal retention obligation.

7. NO OTHER OBLIGATIONS
This agreement does not oblige either party to enter into any transaction, grants
no intellectual property licence, and establishes no exclusivity, representation or
entitlement to any commission whatsoever.

8. DATA PROTECTION
Personal data exchanged will be processed under the GDPR (EU 2016/679), solely for
the purpose in clause 1.

9. LAW AND JURISDICTION
Spanish law. Venue: [CITY], save for mandatory rules.

Party A: ____________________    Party B: ____________________
Name:                            Name:
Title:                           Title:`),

      prop: HDR(es?'PROPUESTA COMERCIAL':'COMMERCIAL PROPOSAL')+(es?
`Para:      [CLIENTE]
De:        [EMISOR]
Fecha:     [FECHA]
Ref.:      [REFERENCIA]
Validez:   [N] dias desde la fecha

1. CONTEXTO
[Resumen en 3-5 lineas de la situacion del cliente y del problema a resolver.
Escribalo con los datos que el cliente ya ha compartido, sin suposiciones.]

2. ALCANCE DEL ENCARGO
Se incluye:
  - [Entregable o actuacion 1]
  - [Entregable o actuacion 2]
  - [Entregable o actuacion 3]

3. FUERA DE ALCANCE
Expresamente NO se incluye:
  - [Exclusion 1: p. ej. asesoramiento fiscal o legal, que corresponde a asesores
    propios del cliente]
  - [Exclusion 2]

4. CALENDARIO
  Fase 1 — [Descripcion] — [plazo estimado]
  Fase 2 — [Descripcion] — [plazo estimado]
  Los plazos se cuentan desde la aceptacion y la entrega de la documentacion
  necesaria por parte del cliente.

5. HONORARIOS
  Base:      [importe o criterio de calculo]
  Exito:     [si aplica: porcentaje y base de calculo explicita]
  Terceros:  notaria, registro, tasacion y asesoria se repercuten a coste, con
             factura, sin margen.
  Impuestos: importes sin IVA/IGIC, que se anadira segun normativa aplicable.

6. CONDICIONES
  - La aceptacion de esta propuesta requiere firma o confirmacion escrita.
  - [Condicion de pago]
  - Esta propuesta no constituye compromiso de resultado.
  - Sujeta a verificacion de identidad y origen de fondos cuando resulte aplicable
    la Ley 10/2010.

7. ACEPTACION
Conforme, en [LUGAR], a [FECHA]

____________________
[CLIENTE]`
:
`To:        [CLIENT]
From:      [ISSUER]
Date:      [DATE]
Ref.:      [REFERENCE]
Valid for: [N] days from date

1. CONTEXT
[3-5 line summary of the client’s situation and the problem to solve. Write it
from data the client has already shared, without assumptions.]

2. SCOPE OF ENGAGEMENT
Included:
  - [Deliverable or action 1]
  - [Deliverable or action 2]
  - [Deliverable or action 3]

3. OUT OF SCOPE
Expressly NOT included:
  - [Exclusion 1: e.g. tax or legal advice, which belongs to the client’s own
    advisers]
  - [Exclusion 2]

4. TIMELINE
  Phase 1 — [Description] — [estimated period]
  Phase 2 — [Description] — [estimated period]
  Periods run from acceptance and from delivery of required client documentation.

5. FEES
  Base:        [amount or calculation basis]
  Success:     [if applicable: percentage and explicit calculation basis]
  Third party: notary, registry, valuation and advisory passed through at cost,
               with invoice, no margin.
  Taxes:       amounts exclude VAT, added per applicable rules.

6. TERMS
  - Acceptance requires signature or written confirmation.
  - [Payment terms]
  - This proposal is not a commitment as to outcome.
  - Subject to identity and source-of-funds verification where AML rules apply.

7. ACCEPTANCE
Agreed, at [PLACE], on [DATE]

____________________
[CLIENT]`),

      rfq: HDR(es?'SOLICITUD DE OFERTA (RFQ)':'REQUEST FOR QUOTATION (RFQ)')+(es?
`Ref.:            [REFERENCIA]
Emisor:          [ENTIDAD SOLICITANTE]
Destinatario:    [PROVEEDOR / CONTRAPARTE]
Fecha de envio:  [FECHA]
Fecha limite de respuesta: [FECHA] a las [HORA] ([ZONA HORARIA])

1. OBJETO
Se solicita oferta para: [DESCRIPCION PRECISA DEL BIEN, SERVICIO O ACTUACION].

2. REQUISITOS
  2.1 [Requisito tecnico o de servicio]
  2.2 [Requisito de plazo o disponibilidad]
  2.3 [Requisito documental: certificaciones, seguros, habilitaciones]

3. INFORMACION QUE DEBE INCLUIR LA OFERTA
  a) Precio desglosado e impuestos aplicables
  b) Plazo de ejecucion o entrega
  c) Periodo de validez de la oferta
  d) Condiciones de pago propuestas
  e) Referencias o experiencia comparable
  f) [Documentacion adicional requerida]

4. CRITERIOS DE VALORACION
  - [Criterio 1] — peso [%]
  - [Criterio 2] — peso [%]
  - [Criterio 3] — peso [%]
  La suma de pesos debe ser 100%.

5. CONDICIONES DEL PROCESO
  - Esta solicitud NO constituye oferta ni compromiso de contratacion.
  - El emisor puede declarar desierto el proceso sin obligacion de motivar.
  - Los costes de preparacion de la oferta corren por cuenta del ofertante.
  - La informacion intercambiada tiene caracter confidencial.

6. CONTACTO PARA ACLARACIONES
  [NOMBRE] — [EMAIL] — hasta [FECHA LIMITE DE CONSULTAS]`
:
`Ref.:              [REFERENCE]
Issuer:            [REQUESTING ENTITY]
Addressee:         [SUPPLIER / COUNTERPARTY]
Sent on:           [DATE]
Response deadline: [DATE] at [TIME] ([TIMEZONE])

1. SUBJECT
Quotation requested for: [PRECISE DESCRIPTION OF GOOD, SERVICE OR WORK].

2. REQUIREMENTS
  2.1 [Technical or service requirement]
  2.2 [Timeline or availability requirement]
  2.3 [Documentary requirement: certifications, insurance, licences]

3. INFORMATION THE QUOTATION MUST INCLUDE
  a) Itemised price and applicable taxes
  b) Delivery or execution period
  c) Validity period of the quotation
  d) Proposed payment terms
  e) References or comparable experience
  f) [Additional required documentation]

4. EVALUATION CRITERIA
  - [Criterion 1] — weight [%]
  - [Criterion 2] — weight [%]
  - [Criterion 3] — weight [%]
  Weights must total 100%.

5. PROCESS TERMS
  - This request is NOT an offer or a commitment to contract.
  - The issuer may declare the process void without stating reasons.
  - Costs of preparing the quotation are borne by the bidder.
  - Information exchanged is confidential.

6. CONTACT FOR CLARIFICATIONS
  [NAME] — [EMAIL] — until [QUESTION DEADLINE]`),
      hotel: HDR(es?'CHECKLIST DE VERIFICACION — ACTIVO HOTELERO':'CHECKLIST — HOTEL ASSET VERIFICATION')+(es?
`Veinte comprobaciones que realizamos antes de recomendar una operacion hotelera.
No sustituye a la diligencia debida de sus asesores: la ordena.

EXPLOTACION
  1. Cuenta de explotacion de los ultimos 3 ejercicios, no solo el ultimo.
  2. RevPAR y ADR mensuales: la media anual esconde la estacionalidad real.
  3. Ocupacion desglosada por canal (directo, OTA, corporativo, grupos).
  4. Concentracion de demanda: que porcentaje depende de un solo cliente
     o contrato, y cuando vence.
  5. GOP y margen: comparado con establecimientos equivalentes de la zona.

CONTRATO Y TITULARIDAD
  6. Regimen: propiedad, gestion, arrendamiento o franquicia. Cambia todo.
  7. Si hay operador: plazo restante, clausulas de salida y penalizaciones.
  8. Titularidad real y cargas en el Registro de la Propiedad.
  9. Servidumbres, derechos de tanteo y retracto, y afecciones fiscales.
 10. Situacion arrendaticia de locales interiores (restauracion, comercio).

LICENCIAS Y URBANISMO
 11. Licencia de actividad vigente y coincidente con el uso real.
 12. Clasificacion urbanistica y edificabilidad consumida frente a la permitida.
 13. Expedientes sancionadores o de disciplina urbanistica abiertos.
 14. Proteccion patrimonial del inmueble, si aplica, y sus limitaciones.

PERSONAL
 15. Plantilla, antiguedad y convenio aplicable.
 16. Subrogacion obligatoria: coste real de la masa salarial heredada.
 17. Pasivos laborales latentes (sentencias, reclamaciones, ERE previos).

OBRA Y MERCADO
 18. CAPEX diferido: que reforma se ha aplazado y cuanto cuesta hacerla.
 19. Estado de instalaciones criticas (climatizacion, ascensores, PCI, cocina).
 20. Oferta competidora en construccion o con licencia concedida en el entorno.

REGLA PRACTICA
Si el vendedor no puede documentar los puntos 1 a 10 en dos semanas, el
problema no es la documentacion: es el activo.`
:
`Twenty checks we perform before recommending a hotel transaction.
This does not replace your advisers' due diligence: it organises it.

OPERATIONS
  1. Profit and loss for the last 3 financial years, not just the latest.
  2. Monthly RevPAR and ADR: the annual average hides real seasonality.
  3. Occupancy broken down by channel (direct, OTA, corporate, groups).
  4. Demand concentration: what share depends on a single client or
     contract, and when it expires.
  5. GOP and margin: benchmarked against comparable local properties.

CONTRACT AND TITLE
  6. Regime: freehold, management, lease or franchise. It changes everything.
  7. If an operator is in place: remaining term, break clauses, penalties.
  8. Beneficial ownership and charges at the Land Registry.
  9. Easements, pre-emption and redemption rights, tax attachments.
 10. Lease status of internal units (F&B, retail).

LICENCES AND PLANNING
 11. Operating licence in force and matching actual use.
 12. Planning classification and buildability consumed versus permitted.
 13. Open enforcement or planning discipline proceedings.
 14. Heritage protection on the building, if applicable, and its limits.

STAFF
 15. Headcount, seniority and applicable collective agreement.
 16. Mandatory transfer of undertakings: real cost of the inherited payroll.
 17. Latent employment liabilities (rulings, claims, prior redundancies).

WORKS AND MARKET
 18. Deferred CAPEX: which refurbishment was postponed and what it costs.
 19. Condition of critical plant (HVAC, lifts, fire systems, kitchen).
 20. Competing supply under construction or already permitted nearby.

RULE OF THUMB
If the seller cannot document points 1 to 10 within two weeks, the problem
is not the documentation: it is the asset.`)
    };

    const NAMES={nda:'NDA', prop:es?'propuesta-comercial':'commercial-proposal', rfq:'RFQ', hotel:es?'checklist-hotelero':'hotel-checklist'};
    mBody.querySelectorAll('.tpl-dl').forEach(btn=>{
      btn.addEventListener('click',()=>{
        const k=btn.dataset.tpl;
        try{
          const blob=new Blob([TPL[k]],{type:'text/plain;charset=utf-8'});
          const url=URL.createObjectURL(blob);
          const a=document.createElement('a');
          a.href=url;a.download=`kaprekar-plantilla-${NAMES[k]}.txt`;
          document.body.appendChild(a);a.click();document.body.removeChild(a);
          setTimeout(()=>URL.revokeObjectURL(url),1000);
          btn.textContent=es?'✓ Descargado':'✓ Downloaded';
        }catch(e){btn.textContent=es?'Error':'Error'}
      });
    });
    return;
  }

  if(type==='compliance'){
    const data=(L[type]&&L[type][lang])||L[type].es;mTitle.textContent=data.t;mBody.innerHTML=data.h;avisoIdioma();
    openOverlay();
    document.getElementById('exportDataBtn').addEventListener('click',()=>{
      const msgEl=document.getElementById('exportMsg');
      try{
        const record={
          exported_at:new Date().toISOString(),
          source:'estate.kaprekar.ai (localStorage — no server-side storage exists)',
          theme:localStorage.getItem('kpk_theme'),
          language:localStorage.getItem('kpk_lang'),
          cookie_consent:JSON.parse(localStorage.getItem('kaprekar_cookie_consent')||'null'),
          returning_visitor:!!localStorage.getItem('kpk_seen')
        };
        const blob=new Blob([JSON.stringify(record,null,2)],{type:'application/json'});
        const url=URL.createObjectURL(blob);
        const a=document.createElement('a');
        a.href=url;a.download='kaprekar-estate-mis-datos.json';
        document.body.appendChild(a);a.click();document.body.removeChild(a);
        setTimeout(()=>URL.revokeObjectURL(url),1000);
        msgEl.textContent=es?'✓ Descargado.':'✓ Downloaded.';
      }catch(e){
        msgEl.textContent=es?'No se pudo generar el archivo.':'Could not generate the file.';
      }
    });
    return;
  }

  if(type==='whistle'){
    mTitle.textContent=es?'Canal de Denuncias':'Whistleblower Channel';
    mBody.innerHTML=`<p>${es?'Sistema Interno de Información conforme a la Ley 2/2023. Responsable: D. Aitor Atxurra Peña (CEO). Comunicación confidencial o anónima, sin represalias. Acuse en 7 días, resolución en 3 meses.':'Internal Reporting System under Spanish Law 2/2023. Officer: Mr. Aitor Atxurra Peña (CEO). Confidential or anonymous reporting, no retaliation. Acknowledgement within 7 days, resolution within 3 months.'}</p>
      <form id="wbForm">
      <fieldset style="border:0;padding:0;margin:0">
      <legend class="sr-only">${es?'Formulario del canal de denuncias':'Whistleblower channel form'}</legend>
      <div class="wb-field"><label for="wbType">${es?'Tipo de comunicación':'Report type'}</label>
        <select id="wbType"><option value="conf">${es?'Confidencial (me identifico)':'Confidential (I identify myself)'}</option><option value="anon">${es?'Anónima':'Anonymous'}</option></select>
      </div>
      <div class="wb-field" id="wbNameField"><label for="wbName">${es?'Nombre (opcional si anónima)':'Name (optional if anonymous)'}</label><input type="text" id="wbName" autocomplete="name"></div>
      <div class="wb-field"><label for="wbMsg">${es?'Descripción de los hechos':'Description of the facts'}</label><textarea id="wbMsg" required minlength="15" aria-describedby="wbResult"></textarea></div>
      </fieldset>
      <button class="btn btn-solid" id="wbSend" type="submit">${es?'Enviar Comunicación':'Submit Report'}</button>
      </form>
      <p id="wbResult" class="form-msg" role="status" aria-live="polite"></p>`;
    openOverlay();
    document.getElementById('wbForm').addEventListener('submit',async(e)=>{
      e.preventDefault();
      const wbMsgEl=document.getElementById('wbMsg');
      const msg=wbMsgEl.value.trim(),res=document.getElementById('wbResult'),btn=document.getElementById('wbSend');
      if(msg.length<15){wbMsgEl.setAttribute('aria-invalid','true');res.style.color='var(--gold)';res.textContent=es?'Describa los hechos con detalle suficiente.':'Please describe the facts in sufficient detail.';return}
      wbMsgEl.removeAttribute('aria-invalid');
      const ref='KPK-'+Date.now().toString(36).toUpperCase();
      btn.disabled=true;res.style.color='var(--muted-aa)';res.textContent=es?'Enviando…':'Sending…';
      const result=await kpkSubmit('whistleblower',{type:document.getElementById('wbType').value,name:document.getElementById('wbName').value.trim()||null,facts:msg,ref,ts:new Date().toISOString()});
      btn.disabled=false;
      if(result.ok && !result.demo){
        res.style.color='#5BBF8A';res.textContent=(es?'✓ Registrado. Código: ':'✓ Registered. Code: ')+ref;
        document.getElementById('wbMsg').value='';document.getElementById('wbName').value='';
      } else if(result.demo){
        /* Reserva operativa: se abre el correo del Responsable del Sistema con el
           código de seguimiento ya incluido. El canal cumple aunque la función
           serverless no esté desplegada. */
        const cod=result.code||('KPK-'+Date.now().toString(36).toUpperCase());
        const asunto=encodeURIComponent((es?'Canal de Denuncias — ':'Whistleblowing — ')+cod);
        const cuerpo=encodeURIComponent(
          (es?'Código de seguimiento: ':'Tracking code: ')+cod+'\n'+
          (es?'(guárdelo: es su referencia para consultar el estado)':'(keep it: it is your reference to check status)')+'\n\n'+
          (document.getElementById('wbName').value?((es?'Remitente: ':'From: ')+document.getElementById('wbName').value+'\n\n'):'')+
          document.getElementById('wbMsg').value);
        res.innerHTML='';
        const a=document.createElement('a');
        a.href='mailto:ceo@kaprekar.ai?subject='+asunto+'&body='+cuerpo;
        a.textContent=es?'Abrir su correo para enviarlo al Responsable del Sistema →':'Open your email client to send it to the System Officer →';
        a.style.color='var(--gold)';a.style.textDecoration='underline';
        const pre=document.createElement('span');
        pre.style.display='block';pre.style.marginBottom='8px';
        pre.textContent=(es?'Su código de seguimiento es ':'Your tracking code is ')+cod+'. '+
          (es?'Guárdelo antes de continuar.':'Save it before continuing.');
        res.style.color='var(--ink-soft)';res.appendChild(pre);res.appendChild(a);
      } else {
        res.style.color='var(--signal)';res.textContent=es?'No se pudo entregar la comunicación. Escriba directamente a estate@kaprekar.ai.':'Could not deliver the report. Please write directly to estate@kaprekar.ai.';
      }
    });
    return;
  }

  const data=(L[type]&&L[type][lang])||L[type].es;mTitle.textContent=data.t;mBody.innerHTML=data.h;avisoIdioma();
  if(type==='prep'){
    mFoot.style.display='flex';
    mFoot.innerHTML=`<button class="btn btn-solid" onclick="window.print()">${es?'Imprimir / Guardar como PDF':'Print / Save as PDF'}</button>`;
  }
  openOverlay();
}
L.nota={es:{t:'Nota técnica · La cuenta de explotación de un hotel',h:`
  
  
  <p class="lede" style="font-size:1rem;color:var(--ink-soft)">El precio de un hotel no está en el metro cuadrado: está en su cuenta de explotación. Y casi ningún comprador la lee del modo que debería.</p>

  <p>Cuando alguien compra un hotel no adquiere un inmueble, adquiere <strong>un negocio en funcionamiento</strong> con su clientela, su plantilla y sus compromisos. El edificio es el envase. Lo que determina el precio es lo que ocurre dentro, y eso vive en la cuenta de explotación.</p>

  <h4>1. Tres ejercicios, nunca uno</h4>
  <p>Un solo año no dice nada. Un ejercicio excelente puede deberse a un evento irrepetible —un congreso, una obra cercana que desplazó demanda— y uno malo, a una reforma que ya está pagada. <strong>Tres ejercicios muestran la tendencia</strong>, que es lo único que se compra.</p>

  <h4>2. El RevPAR medio anual engaña casi siempre</h4>
  <p>El RevPAR —ingreso por habitación disponible— es la métrica central del sector, pero su media anual <em>esconde</em> exactamente lo que importa. Un hotel con RevPAR medio de 90 € puede estar facturando 160 € en cuatro meses y 45 € en ocho.</p>
  <p>Esos dos hoteles valen cosas distintas: el estacional necesita tesorería para sobrevivir al invierno y el otro no. <strong>Pida siempre el desglose mensual.</strong> Si no se lo dan, ya sabe algo.</p>

  <h4>3. La ocupación por canal revela la fragilidad</h4>
  <p>No es lo mismo un 70% de ocupación construido con reserva directa que el mismo 70% dependiente de una plataforma que cobra el 18% de comisión. El primero es un activo; el segundo, una relación de dependencia con margen ajeno.</p>

  <div class="tpl-note">La pregunta que más veces cambia una valoración: <strong>¿qué porcentaje de la ocupación depende de un solo cliente o contrato, y cuándo vence?</strong> Un contrato corporativo que aporta el 40% y expira en catorce meses no es un ingreso: es un riesgo con fecha.</div>

  <h4>4. El GOP dice más que la facturación</h4>
  <p>El beneficio bruto de explotación (GOP) mide lo que el hotel genera antes de estructura financiera y amortizaciones. Comparado con establecimientos equivalentes de la zona, revela si el problema —cuando lo hay— está en los ingresos o en cómo se gestiona el gasto. Son dos compras muy distintas: la segunda es corregible.</p>

  <h4>5. El CAPEX diferido es el descuento que nadie menciona</h4>
  <p>Toda cuenta de explotación mejora si se deja de invertir. Climatización al límite, ascensores pendientes de sustitución, cocina sin renovar: cada reforma aplazada infla artificialmente el resultado de los últimos ejercicios.</p>
  <p><strong>Ese gasto no ha desaparecido: lo hereda el comprador.</strong> Cuantificarlo y restarlo del precio es la parte menos glamurosa de una diligencia y, con frecuencia, la más rentable.</p>

  <h4>6. La plantilla que viene incluida</h4>
  <p>En España, la subrogación de la plantilla suele ser obligatoria. El coste real no es el salario bruto: es la antigüedad acumulada, el convenio aplicable y los pasivos laborales latentes. Un equipo con veinte años de antigüedad media es un activo de conocimiento y, simultáneamente, una obligación considerable si más adelante hay que reestructurar.</p>

  <h4>La regla práctica</h4>
  <p>Si el vendedor no puede documentar estos seis puntos en dos semanas, el problema no es la documentación. <em>Es el activo.</em></p>

  <p class="end">Esta nota es divulgación técnica, no asesoramiento de inversión ni fiscal. Kaprekar Estate.X es una sociedad del holding Kaprekar.AI dedicada a la intermediación inmobiliaria; no está autorizada ni supervisada por la CNMV.<br><br>
  <a href="#contacto" onclick="closeModal()">Escribir sobre un mandato hotelero →</a></p>
`},en:{t:'Technical note · A hotel P&L',h:`
  
  
  <p class="lede" style="font-size:1rem;color:var(--ink-soft)">El precio de un hotel no está en el metro cuadrado: está en su cuenta de explotación. Y casi ningún comprador la lee del modo que debería.</p>

  <p>Cuando alguien compra un hotel no adquiere un inmueble, adquiere <strong>un negocio en funcionamiento</strong> con su clientela, su plantilla y sus compromisos. El edificio es el envase. Lo que determina el precio es lo que ocurre dentro, y eso vive en la cuenta de explotación.</p>

  <h4>1. Tres ejercicios, nunca uno</h4>
  <p>Un solo año no dice nada. Un ejercicio excelente puede deberse a un evento irrepetible —un congreso, una obra cercana que desplazó demanda— y uno malo, a una reforma que ya está pagada. <strong>Tres ejercicios muestran la tendencia</strong>, que es lo único que se compra.</p>

  <h4>2. El RevPAR medio anual engaña casi siempre</h4>
  <p>El RevPAR —ingreso por habitación disponible— es la métrica central del sector, pero su media anual <em>esconde</em> exactamente lo que importa. Un hotel con RevPAR medio de 90 € puede estar facturando 160 € en cuatro meses y 45 € en ocho.</p>
  <p>Esos dos hoteles valen cosas distintas: el estacional necesita tesorería para sobrevivir al invierno y el otro no. <strong>Pida siempre el desglose mensual.</strong> Si no se lo dan, ya sabe algo.</p>

  <h4>3. La ocupación por canal revela la fragilidad</h4>
  <p>No es lo mismo un 70% de ocupación construido con reserva directa que el mismo 70% dependiente de una plataforma que cobra el 18% de comisión. El primero es un activo; el segundo, una relación de dependencia con margen ajeno.</p>

  <div class="tpl-note">La pregunta que más veces cambia una valoración: <strong>¿qué porcentaje de la ocupación depende de un solo cliente o contrato, y cuándo vence?</strong> Un contrato corporativo que aporta el 40% y expira en catorce meses no es un ingreso: es un riesgo con fecha.</div>

  <h4>4. El GOP dice más que la facturación</h4>
  <p>El beneficio bruto de explotación (GOP) mide lo que el hotel genera antes de estructura financiera y amortizaciones. Comparado con establecimientos equivalentes de la zona, revela si el problema —cuando lo hay— está en los ingresos o en cómo se gestiona el gasto. Son dos compras muy distintas: la segunda es corregible.</p>

  <h4>5. El CAPEX diferido es el descuento que nadie menciona</h4>
  <p>Toda cuenta de explotación mejora si se deja de invertir. Climatización al límite, ascensores pendientes de sustitución, cocina sin renovar: cada reforma aplazada infla artificialmente el resultado de los últimos ejercicios.</p>
  <p><strong>Ese gasto no ha desaparecido: lo hereda el comprador.</strong> Cuantificarlo y restarlo del precio es la parte menos glamurosa de una diligencia y, con frecuencia, la más rentable.</p>

  <h4>6. La plantilla que viene incluida</h4>
  <p>En España, la subrogación de la plantilla suele ser obligatoria. El coste real no es el salario bruto: es la antigüedad acumulada, el convenio aplicable y los pasivos laborales latentes. Un equipo con veinte años de antigüedad media es un activo de conocimiento y, simultáneamente, una obligación considerable si más adelante hay que reestructurar.</p>

  <h4>La regla práctica</h4>
  <p>Si el vendedor no puede documentar estos seis puntos en dos semanas, el problema no es la documentación. <em>Es el activo.</em></p>

  <p class="end">Esta nota es divulgación técnica, no asesoramiento de inversión ni fiscal. Kaprekar Estate.X es una sociedad del holding Kaprekar.AI dedicada a la intermediación inmobiliaria; no está autorizada ni supervisada por la CNMV.<br><br>
  <a href="#contacto" onclick="closeModal()">Escribir sobre un mandato hotelero →</a></p>
`}};

L.p404={es:{t:'Página 404',h:`<iframe title="Página 404" srcdoc="&lt;!DOCTYPE html&gt;
&lt;html lang=&quot;es&quot;&gt;
&lt;head&gt;
&lt;meta charset=&quot;UTF-8&quot;&gt;
&lt;meta name=&quot;viewport&quot; content=&quot;width=device-width,initial-scale=1&quot;&gt;
&lt;title&gt;Ruta no encontrada — Kaprekar Estate.X&lt;/title&gt;
&lt;meta name=&quot;robots&quot; content=&quot;noindex,follow&quot;&gt;
&lt;meta name=&quot;theme-color&quot; content=&quot;#08090A&quot;&gt;
&lt;link rel=&quot;preconnect&quot; href=&quot;https://fonts.googleapis.com&quot;&gt;
&lt;link rel=&quot;preconnect&quot; href=&quot;https://fonts.gstatic.com&quot; crossorigin&gt;
&lt;link rel=&quot;stylesheet&quot; href=&quot;https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400..700;1,400..500&amp;family=Inter:wght@300..700&amp;family=JetBrains+Mono:wght@300..700&amp;display=swap&quot;&gt;
&lt;style&gt;
:root{
  /* ═══ MOTION SCALE — vocabulario de movimiento único, independiente de tema ═══ */
  --dur-instant:.2s;--dur-fast:.3s;--dur-base:.4s;--dur-slow:.5s;
  --dur-slower:.8s;--dur-cinematic:.9s;--dur-image:1.2s;--dur-reveal:1.05s;--dur-arrival:1.7s;
  --ease-standard:cubic-bezier(.2,.8,.2,1);   /* interacción directa: cursor, hover */
  --ease-soft:cubic-bezier(.2,.7,.2,1);        /* apariciones suaves: banner, fades */
  --ease-reveal:cubic-bezier(.16,.9,.2,1);     /* máscara de texto editorial */
  --ease-arrival:cubic-bezier(.4,0,.2,1);      /* telón de llegada */
  /* ═══ Z-INDEX SCALE — capas nombradas, sin números mágicos dispersos ═══ */
  --z-nav:100;--z-skip:200;--z-ambient:60;--z-arrival:500;--z-cursor:600;--z-signature:700;--z-banner:1000;--z-modal:1100;--z-progress:1101;
}
:root[data-theme=&quot;dark&quot;]{
  --bg:#08090A;--bg-2:#0C0D0D;--surface-solid:#101111;
  --ink:#ECE9E1;--ink-soft:#B9B6AC;--muted:#68675F;--muted-2:#5C5B54;--muted-aa:#7C7B71;
  --gold:#B99A66;--gold-bright:#D6B98A;--gold-dim:rgba(185,154,102,0.08);
  --border:rgba(185,154,102,0.14);--border-strong:rgba(185,154,102,0.28);
  --signal:#9E6B4C;
  --platinum:#D4D4D8;--platinum-dim:rgba(212,212,216,0.14);--platinum-border:rgba(212,212,216,0.22);
  --shadow:0 40px 100px -30px rgba(0,0,0,0.8);
}
*{margin:0;padding:0;box-sizing:border-box}
html{scroll-behavior:smooth}
body{min-height:100svh;min-height:100vh;background:var(--bg);color:var(--ink);
  font-family:&#x27;Inter&#x27;,system-ui,-apple-system,&#x27;Segoe UI&#x27;,Helvetica,Arial,sans-serif;font-weight:300;
  display:grid;place-items:center;padding:32px;position:relative;overflow-x:hidden;
  -webkit-font-smoothing:antialiased}
/* Rejilla de coordenadas: misma que el preloader y la sección Mandatos */
.grid{position:fixed;inset:0;z-index:0;opacity:.4;pointer-events:none;
  background-image:linear-gradient(var(--border) 1px,transparent 1px),linear-gradient(90deg,var(--border) 1px,transparent 1px);
  background-size:72px 72px;
  -webkit-mask-image:radial-gradient(ellipse 58% 62% at 50% 46%,#000 0%,transparent 72%);
  mask-image:radial-gradient(ellipse 58% 62% at 50% 46%,#000 0%,transparent 72%)}
.vig{position:fixed;inset:0;z-index:1;pointer-events:none;
  background:radial-gradient(ellipse 78% 72% at 50% 46%,transparent 42%,color-mix(in srgb,#000 26%,transparent) 100%)}
.in{position:relative;z-index:2;text-align:center;max-width:560px}
.mk{width:34px;height:34px;color:var(--gold);margin:0 auto 30px;display:block;
  opacity:0;animation:up .9s cubic-bezier(.16,1,.3,1) .1s forwards}
.code{font-family:&#x27;JetBrains Mono&#x27;,ui-monospace,monospace;font-size:9px;letter-spacing:.3em;
  text-transform:uppercase;color:var(--gold);display:block;margin-bottom:22px;
  opacity:0;animation:up .9s cubic-bezier(.16,1,.3,1) .22s forwards}
h1{font-family:&#x27;Cormorant Garamond&#x27;,Georgia,&#x27;Times New Roman&#x27;,serif;
  font-size:clamp(2rem,6vw,3.4rem);font-weight:500;line-height:1.1;letter-spacing:-.02em;
  margin-bottom:20px;opacity:0;animation:up 1s cubic-bezier(.16,1,.3,1) .32s forwards}
h1 em{font-style:italic;color:var(--gold)}
p{font-size:.98rem;color:var(--ink-soft);line-height:1.85;margin-bottom:38px;
  opacity:0;animation:up 1s cubic-bezier(.16,1,.3,1) .44s forwards}
.acts{display:flex;flex-wrap:wrap;gap:14px 30px;justify-content:center;
  opacity:0;animation:up 1s cubic-bezier(.16,1,.3,1) .56s forwards}
.acts a{position:relative;display:inline-flex;align-items:center;gap:9px;min-height:24px;
  font-family:&#x27;JetBrains Mono&#x27;,ui-monospace,monospace;font-size:10px;letter-spacing:.2em;
  text-transform:uppercase;color:var(--gold);text-decoration:none;padding-bottom:6px;
  transition:color .3s}
.acts a::before{content:&#x27;&#x27;;position:absolute;left:0;right:0;bottom:0;height:1px;background:var(--border-strong)}
.acts a::after{content:&#x27;&#x27;;position:absolute;left:0;right:0;bottom:0;height:1px;background:var(--gold);
  transform:scaleX(0);transform-origin:0 50%;transition:transform .4s cubic-bezier(.2,.8,.2,1)}
.acts a:hover{color:var(--gold-bright)}
.acts a:hover::after,.acts a:focus-visible::after{transform:scaleX(1)}
.acts a .ar{display:inline-block;transition:transform .3s cubic-bezier(.2,.8,.2,1)}
.acts a:hover .ar{transform:translateX(5px)}
.wm{position:fixed;right:26px;bottom:20px;z-index:1;font-family:&#x27;JetBrains Mono&#x27;,ui-monospace,monospace;
  font-size:9px;letter-spacing:.16em;color:var(--muted-2);pointer-events:none}
a:focus-visible{outline:2px solid var(--gold);outline-offset:4px}
@keyframes up{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;opacity:1!important;transform:none!important}}
&lt;/style&gt;
&lt;/head&gt;
&lt;body&gt;
&lt;div class=&quot;grid&quot; aria-hidden=&quot;true&quot;&gt;&lt;/div&gt;
&lt;div class=&quot;vig&quot; aria-hidden=&quot;true&quot;&gt;&lt;/div&gt;
&lt;main class=&quot;in&quot;&gt;
  &lt;svg class=&quot;mk&quot; viewBox=&quot;0 0 48 48&quot; aria-hidden=&quot;true&quot;&gt;&lt;g fill=&quot;none&quot; stroke=&quot;currentColor&quot; stroke-width=&quot;2&quot; stroke-linecap=&quot;round&quot; stroke-linejoin=&quot;round&quot;&gt;&lt;path d=&quot;M8 37 L8 6&quot;/&gt;&lt;path d=&quot;M40 37 L40 12&quot;/&gt;&lt;path d=&quot;M8 6 L40 12&quot;/&gt;&lt;path d=&quot;M15.5 23 L32.5 23&quot;/&gt;&lt;path d=&quot;M15.5 23 L11 30&quot; stroke-width=&quot;1.4&quot;/&gt;&lt;path d=&quot;M32.5 23 L37 31&quot; stroke-width=&quot;1.4&quot;/&gt;&lt;circle class=&quot;nav-gondola&quot; cx=&quot;15.5&quot; cy=&quot;23&quot; r=&quot;1.8&quot; fill=&quot;var(--signal)&quot; stroke=&quot;none&quot;/&gt;&lt;circle cx=&quot;32.5&quot; cy=&quot;23&quot; r=&quot;1.8&quot; fill=&quot;var(--signal)&quot; stroke=&quot;none&quot;/&gt;&lt;/g&gt;&lt;/svg&gt;
  &lt;span class=&quot;code&quot;&gt;Error 404&lt;/span&gt;
  &lt;h1&gt;Esta ruta no lleva a &lt;em&gt;ningún puente&lt;/em&gt;.&lt;/h1&gt;
  &lt;p&gt;La página que buscaba no existe o ha cambiado de sitio. Puede ir directamente a la sección que buscaba: Nuestras operaciones no se publican, pero el acceso sigue estando donde siempre: en un correo directo.&lt;/p&gt;
  &lt;nav class=&quot;acts&quot;&gt;
    &lt;a href=&quot;/#mandatos&quot;&gt;Mandatos &lt;span class=&quot;ar&quot; aria-hidden=&quot;true&quot;&gt;&amp;#8594;&lt;/span&gt;&lt;/a&gt;
    &lt;a href=&quot;/#operativa&quot;&gt;Operativa &lt;span class=&quot;ar&quot; aria-hidden=&quot;true&quot;&gt;&amp;#8594;&lt;/span&gt;&lt;/a&gt;
    &lt;a href=&quot;/#noresidente&quot;&gt;No residentes &lt;span class=&quot;ar&quot; aria-hidden=&quot;true&quot;&gt;&amp;#8594;&lt;/span&gt;&lt;/a&gt;
    &lt;a href=&quot;/#contacto&quot;&gt;Contacto &lt;span class=&quot;ar&quot; aria-hidden=&quot;true&quot;&gt;&amp;#8594;&lt;/span&gt;&lt;/a&gt;
  &lt;/nav&gt;
  &lt;nav class=&quot;acts&quot; style=&quot;margin-top:22px&quot;&gt;
    &lt;a href=&quot;/&quot;&gt;Volver al inicio &lt;span class=&quot;ar&quot; aria-hidden=&quot;true&quot;&gt;&amp;#8594;&lt;/span&gt;&lt;/a&gt;
    &lt;a href=&quot;mailto:estate@kaprekar.ai&quot;&gt;Escríbanos &lt;span class=&quot;ar&quot; aria-hidden=&quot;true&quot;&gt;&amp;#8594;&lt;/span&gt;&lt;/a&gt;
  &lt;/nav&gt;
&lt;/main&gt;
&lt;span class=&quot;wm&quot; aria-hidden=&quot;true&quot;&gt;K6174&lt;/span&gt;
&lt;script&gt;
(function(){try{var t=null;try{t=parent.document.documentElement.getAttribute(&#x27;data-theme&#x27;)}catch(x){}
if(t!==&#x27;dark&#x27;&amp;&amp;t!==&#x27;light&#x27;)t=matchMedia(&#x27;(prefers-color-scheme: dark)&#x27;).matches?&#x27;dark&#x27;:&#x27;light&#x27;;
document.documentElement.setAttribute(&#x27;data-theme&#x27;,t);
document.querySelector(&#x27;meta[name=theme-color]&#x27;).setAttribute(&#x27;content&#x27;,t===&#x27;dark&#x27;?&#x27;#08090A&#x27;:&#x27;#F7F5EE&#x27;);
}catch(e){}})();
&lt;/script&gt;
&lt;script&gt;document.addEventListener(&#x27;click&#x27;,function(e){var a=e.target.closest(&#x27;a&#x27;);if(!a)return;var h=a.getAttribute(&#x27;href&#x27;)||&#x27;&#x27;;if(h.indexOf(&#x27;mailto:&#x27;)===0)return;e.preventDefault();try{parent.postMessage({kpkGo:h===&#x27;/&#x27;?&#x27;&#x27;:h.replace(&#x27;/#&#x27;,&#x27;#&#x27;)},&#x27;*&#x27;)}catch(x){}});&lt;/script&gt;&lt;/body&gt;
&lt;/html&gt;" style="width:100%;height:min(70vh,560px);border:1px solid var(--border);display:block"></iframe><p style="margin-top:14px;font-size:.78rem;color:var(--muted)">Así se ve la página que recibe un visitante ante una ruta inexistente. En el hosting devuelve código 404 real.</p>`}};

window.addEventListener('message',function(e){var d=e.data;if(d&&typeof d==='object'&&typeof d.kpkGo==='string'){closeModal();var h=d.kpkGo;setTimeout(function(){if(h){location.hash=h}else{window.scrollTo({top:0,behavior:'smooth'});try{history.replaceState(null,'',location.pathname)}catch(x){}}},80)}});
const MODAL_HASH={p404:'pagina-404',nota:'nota-tecnica',legal:'aviso-legal',privacy:'privacidad',cookies:'cookies',ai:'aviso-ia',
  whistle:'canal-denuncias',prep:'antes-de-escribir',compliance:'cumplimiento',
  a11y:'accesibilidad',terms:'terminos',templates:'plantillas'};
const HASH_MODAL=Object.fromEntries(Object.entries(MODAL_HASH).map(([k,v])=>[v,k]));
function openModal(type){KPK.emit('modal_open',{modal:type});
  /* URL propia por documento: un abogado puede citar una cláusula por enlace,
     y las plantillas se pueden recomendar sin explicar dónde encontrarlas. */
  if(MODAL_HASH[type]){try{history.replaceState(null,'','#'+MODAL_HASH[type])}catch(e){}}renderModal(type)}
let lastFocused=null,trapHandler=null;
/* Los documentos legales solo existen en ES/EN. En FR/EU se advierte cuál es la
   versión vigente a efectos legales, en vez de servir otro idioma sin avisar. */
function avisoIdioma(){
  const lg=root.getAttribute('lang');
  const prev=mBody.querySelector('.legal-lang'); if(prev)prev.remove();
  if(lg!=='fr'&&lg!=='eu')return;
  const txt=lg==='fr'
    ?'Ce document est disponible en espagnol et en anglais. La version espagnole fait foi sur le plan juridique.'
    :'Dokumentu hau gaztelaniaz eta ingelesez dago eskuragarri. Gaztelaniazko bertsioa da baliozkoa ondorio juridikoetarako.';
  const p=document.createElement('p'); p.className='legal-lang'; p.textContent=txt;
  mBody.prepend(p);
}
function openOverlay(){
  lastFocused=document.activeElement;
  overlay.classList.add('show');document.body.classList.add('no-scroll','modal-open');
  mTitle.id='modalTitleTx';overlay.querySelector('.modal').setAttribute('aria-labelledby','modalTitleTx');
  const focusables=()=>[...overlay.querySelectorAll('button,a,input,select,textarea,[tabindex]:not([tabindex="-1"])')].filter(el=>!el.disabled&&el.offsetParent!==null);
  const f=focusables();if(f.length)f[0].focus();
  trapHandler=(e)=>{
    if(e.key!=='Tab')return;
    const els=focusables();if(!els.length)return;
    const first=els[0],last=els[els.length-1];
    if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
    else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
  };
  document.addEventListener('keydown',trapHandler);
}
function closeModal(){
  overlay.classList.remove('show');document.body.classList.remove('no-scroll','modal-open');currentModal=null;
  if(location.hash&&HASH_MODAL[location.hash.slice(1)]){try{history.replaceState(null,'',location.pathname)}catch(e){}}
  if(trapHandler){document.removeEventListener('keydown',trapHandler);trapHandler=null}
  if(lastFocused&&typeof lastFocused.focus==='function')lastFocused.focus();
  lastFocused=null;
}
overlay.addEventListener('click',e=>{if(e.target===overlay)closeModal()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&overlay.classList.contains('show'))closeModal()});

/* ═══════════ ARRIVAL: el hero se pinta de inmediato (LCP), el telón lo cubre visualmente ═══════════ */
(function(){
  let hasPainted=false,hasSeenIntro=false;
  function paintHero(){
    // Pinta el hero YA (contenido real, opacidad completa) para que LCP se mida sobre
    // el contenido verdadero, no sobre el telón. El telón opaco sigue tapándolo visualmente
    // hasta que termina su propia secuencia — el usuario nunca ve este pintado temprano.
    if(hasPainted)return;hasPainted=true;
    // Se pinta SIN transición: con ella, el navegador registra el LCP al terminar
    // la animación de 1,05 s, no al aparecer el texto. Se restaura acto seguido.
    const els=[];
    ['revEyebrow','revH1','revSub'].forEach(id=>{
      const el=document.getElementById(id);
      if(el)el.querySelectorAll('.reveal-line').forEach(l=>els.push(l));
    });
    const cta=document.getElementById('revCta');
    if(cta)els.push(cta);
    els.forEach(l=>{l.style.transition='none';l.classList.add('in')});
    requestAnimationFrame(()=>requestAnimationFrame(()=>els.forEach(l=>l.style.transition='')));
  }
  function markSeen(){
    if(hasSeenIntro)return;hasSeenIntro=true;
    try{localStorage.setItem('kpk_seen','1')}catch(e){}
  }
  // El hero se pinta en el primer frame disponible — sin esperar al telón
  requestAnimationFrame(()=>requestAnimationFrame(paintHero));

  const curtain=document.getElementById('curtain');
  if(curtain && root.classList.contains('js')){
    // Contador sincronizado con la animación CSS real (lee el ancho renderizado, no un temporizador paralelo
    // que podría desincronizarse si el navegador ralentiza las animaciones en pestañas de fondo).
    // ═══ Contador orgánico: incrementos y pausas irregulares, como una carga real ═══
    root.classList.add('pl-lock');   // requisito: bloquear UI mientras carga
    const plFill=document.getElementById('plFill'),plPct=document.getElementById('plPct'),plStage=document.getElementById('plStage');
    const isReturn=root.classList.contains('return-visit');
    const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
    let progress=0,counterTimer=null,hasExited=false;

    function releaseUI(){
      root.classList.remove('pl-lock');
      markSeen();
      // Enlace profundo: el bloqueo de scroll durante la carga anula el salto al ancla
      // que hace el navegador. Se reejecuta una vez liberada la interfaz, para que
      // un enlace compartido (…/#mandatos) aterrice donde debe.
      const hash=location.hash;
      /* Si el enlace apunta a un documento, se abre en lugar de buscar una sección. */
      if(hash&&HASH_MODAL[hash.slice(1)]){
        setTimeout(()=>openModal(HASH_MODAL[hash.slice(1)]),260);
        return;
      }
      if(hash&&hash.length>1){
        const dest=document.getElementById(hash.slice(1));
        // Se recalcula tras el reflow: las secciones crecen al revelarse y una
        // medición temprana deja el destino corto.
        if(dest){
          const jump=()=>{const y=dest.getBoundingClientRect().top+window.scrollY-88;
            window.scrollTo({top:Math.max(0,y),behavior:'auto'})};
          requestAnimationFrame(()=>requestAnimationFrame(jump));
          setTimeout(jump,260); setTimeout(jump,700);
        }
      }
    }
    // Salida en dos fases; al terminar, el nodo se retira del árbol para no bloquear nada
    function exitCurtain(){
      if(hasExited)return;hasExited=true;
      if(counterTimer)clearTimeout(counterTimer);
      curtain.classList.add('leaving');
      const done=()=>{curtain.style.display='none';releaseUI();const cv=document.getElementById('cineVig');if(cv)cv.classList.add('on')};
      curtain.addEventListener('animationend',e=>{if(e.target===curtain)done()},{once:true});
      setTimeout(done,reduced?300:1100);   // salvaguarda: la UI nunca queda bloqueada
    }

    if(plFill&&plPct&&plStage){
      const esLang=root.getAttribute('lang')==='es';
      const STAGES=esLang
        ?[[0,'Iniciando'],[18,'Verificando integridad'],[42,'Cargando índices'],[68,'Sincronizando Bizkaia'],[88,'Preparando acceso']]
        :[[0,'Initialising'],[18,'Verifying integrity'],[42,'Loading indices'],[68,'Syncing Bizkaia'],[88,'Preparing access']];
      const totalMs=isReturn?400:(reduced?300:1000);
      const step=()=>{
        // Incremento irregular: avanza a saltos, con una meseta cerca del 90% (sensación real de carga)
        const remaining=100-progress;
        const near=progress>88?0.35:1;
        const inc=Math.max(1,Math.round((Math.random()*7+2)*near));
        progress=Math.min(100,progress+inc);
        plFill.style.transform='scaleX('+(progress/100)+')';
        plPct.textContent=progress+'%';
        for(let i=STAGES.length-1;i>=0;i--){if(progress>=STAGES[i][0]){plStage.textContent=STAGES[i][1];break}}
        if(progress<100){
          const base=totalMs/28;
          counterTimer=setTimeout(step,base*(0.45+Math.random()*1.5));
        } else {
          counterTimer=setTimeout(exitCurtain,reduced?100:220);
        }
      };
      counterTimer=setTimeout(step,isReturn?60:340);
    } else {
      setTimeout(exitCurtain,600);
    }
    setTimeout(exitCurtain,isReturn?1200:2600);   // salvaguarda global

    // salto instantáneo: cualquier intención real de interactuar corta la secuencia con una salida rápida y elegante
    const SKIP_EVENTS=['click','keydown','touchstart','wheel'];
    let hasSkipped=false;
    function skip(){
      if(hasSkipped)return;hasSkipped=true;
      exitCurtain();
      SKIP_EVENTS.forEach(ev=>document.removeEventListener(ev,skip));
    }
    SKIP_EVENTS.forEach(ev=>document.addEventListener(ev,skip,{once:false,passive:true}));
  } else {
    markSeen();
  }
})();

/* ═══════════ EDITORIAL REVEAL bajo scroll (filosofía, contacto) ═══════════ */
(function(){
  const targets=['revPhil','revAccessEyebrow','revAccessH2'];
  const io=new IntersectionObserver(entries=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        e.target.querySelectorAll('.reveal-line').forEach(l=>l.classList.add('in'));
        io.unobserve(e.target);
      }
    });
  },{threshold:.35});
  targets.forEach(id=>{const el=document.getElementById(id);if(el)io.observe(el)});

  const fadeTargets=['revAccessP','revPillars','revReach','revEstxHead','revEstxFrame','revCeoEssay','revMethod','revProof','revAfter','revTpl','revNota','revCust','revEng','revDecline'];
  const io2=new IntersectionObserver(entries=>{
    entries.forEach(e=>{
      if(e.isIntersecting){e.target.classList.add('in');io2.unobserve(e.target)}
    });
  },{threshold:.3});
  fadeTargets.forEach(id=>{const el=document.getElementById(id);if(el)io2.observe(el)});

  // Contador del gauge: los datos se "calculan" al entrar en vista, no aparecen ya hechos
  const gv=document.getElementById('gaugeValue');
  if(gv && !matchMedia('(prefers-reduced-motion: reduce)').matches){
    const target=parseInt(gv.dataset.target,10);
    const ioG=new IntersectionObserver(es=>{
      es.forEach(e=>{
        if(!e.isIntersecting)return;
        ioG.unobserve(e.target);
        const t0=performance.now(),dur=1400;
        const step=now=>{
          const k=Math.min(1,(now-t0)/dur);
          const eased=1-Math.pow(1-k,3);
          gv.textContent=Math.round(target*eased)+'%';
          if(k<1)requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
    },{threshold:.4});
    ioG.observe(gv);
  }

  // Banda editorial: reutiliza el activo del hero sin duplicar los 144 KB en el archivo
  /* La banda editorial ya no repite el hero: usa su propia escena, tratada con
     la misma receta de color (Kaprekar Editorial Collection). */
  const edImg=document.querySelector('.ed-band .ed-img');
  if(edImg)edImg.style.backgroundImage="url('data:image/webp;base64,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OJtxE2MycGEuYWN0aW9ucy52MgAAAAAYYzJzaMambNxrOJvY21opY1dm6GQAAAGZY2JvcqJnYWN0aW9uc4KiZmFjdGlvbmtjMnBhLm9wZW5lZGpwYXJhbWV0ZXJzoWtpbmdyZWRpZW50c4GiY3VybHgtc2VsZiNqdW1iZj1jMnBhLmFzc2VydGlvbnMvYzJwYS5pbmdyZWRpZW50LnYzZGhhc2hYINbc2YyKSMujjL0RkiMIKEyIpftwGp0sodWcYP6R2qqDpGZhY3Rpb254HWNvbS5hbnRocm9waWMuY2xhdWRlLnByb3ZpZGVkanBhcmFtZXRlcnOheB9jb20uYW50aHJvcGljLm9yaWdpbi1jb25maWRlbmNlZ3Vua25vd25rZGVzY3JpcHRpb254ZkNsYXVkZSBwcm92aWRlZCB0aGlzIGZpbGUgYXQgdGhlIHJlcXVlc3Qgb2YgYSB1c2VyIGFuZCBtYXkgaGF2ZSBjcmVhdGVkIG9yIG1vZGlmaWVkIHRoZSBmaWxlIGNvbnRlbnRzLm1zb2Z0d2FyZUFnZW50oWRuYW1lZkNsYXVkZXJhbGxBY3Rpb25zSW5jbHVkZWT1AAAAyGp1bWIAAABAanVtZGNib3IAEQAQgAAAqgA4m3ETYzJwYS5oYXNoLmRhdGEAAAAAGGMyc2h/7j2OQeivANzawSSQblr/AAAAgGNib3KlY2FsZ2ZzaGEyNTZjcGFkSgAAAAAAAAAAAABkaGFzaFggO9ZXIz8ZN+5GOGI/Yz0ZM6GlAi+yTuKCCwZ+v8L6PaVkbmFtZW5qdW1iZiBtYW5pZmVzdGpleGNsdXNpb25zgaJlc3RhcnQaAAEz3GZsZW5ndGgZFocAAAI+anVtYgAAACdqdW1kYzJjbAARABCAAACqADibcQNjMnBhLmNsYWltLnYyAAAAAg9jYm9ypWNhbGdmc2hhMjU2aXNpZ25hdHVyZXhNc2VsZiNqdW1iZj0vYzJwYS91cm46YzJwYTplNmQ3MTNkZS1jNDQ0LTRhZTEtOWJkMS02MDMyNDc5ZjVlNTYvYzJwYS5zaWduYXR1cmVqaW5zdGFuY2VJRHgseG1wOmlpZDo4NjI0YmM5YS1lNTNjLTRkYTYtYmE2YS1iOWQwOTEzNWY4MGZyY3JlYXRlZF9hc3NlcnRpb25zg6JjdXJseC1zZWxmI2p1bWJmPWMycGEuYXNzZXJ0aW9ucy9jMnBhLmluZ3JlZGllbnQudjNkaGFzaFgg1tzZjIpIy6OMvRGSIwgoTIil+3AanSyh1Zxg/pHaqoOiY3VybHgqc2VsZiNqdW1iZj1jMnBhLmFzc2VydGlvbnMvYzJwYS5hY3Rpb25zLnYyZGhhc2hYIFp+OHwca3uGRmoq+ZZDc0hjeOl8n2Mjzws3ULYEsTc0omN1cmx4KXNlbGYjanVtYmY9YzJwYS5hc3NlcnRpb25zL2MycGEuaGFzaC5kYXRhZGhhc2hYIDFM3k+A19cKLZFYeg6tJxXZEaJnTbQJfjlK8DSXhUUddGNsYWltX2dlbmVyYXRvcl9pbmZvo2RuYW1lb0FudGhyb3BpYyBGaWxlc2d2ZXJzaW9uZTEuMC4wa3NwZWNWZXJzaW9uZTIuNC4wAAAQOGp1bWIAAAAoanVtZGMyY3MAEQAQgAAAqgA4m3EDYzJwYS5zaWduYXR1cmUAAAAQCGNib3LShFkCEqIBJhghWQIKMIICBjCCAY2gAwIBAgIUQOWgCu7COdC+uIP6BkIFPWdVEwAwCgYIKoZIzj0EAwMwSTEXMBUGA1UEChMOQW50aHJvcGljLCBQQkMxLjAsBgNVBAMTJUFudGhyb3BpYyBDb250ZW50IENyZWRlbnRpYWxzIFJvb3QgQ0EwHhcNMjYwODA3MTg0MzU2WhcNMjgwODA2MTk0MzU2WjBEMRcwFQYDVQQKEw5BbnRocm9waWMsIFBCQzEpMCcGA1UEAxMgQW50aHJvcGljIENsYXVkZSBDb250ZW50IFNpZ25pbmcwWTATBgcqhkjOPQIBBggqhkjOPQMBBwNCAASYegpry1AYBRTVNL1CpTlbROnY3dey+UrsF9C3phYrATN3ZHf93Mo8RQN0KOUuOn19P4oWNFWe5n2/She9N7eTo1gwVjAOBgNVHQ8BAf8EBAMCB4AwFQYDVR0lBA4wDAYKKwYBBAGD6F4CATAMBgNVHRMBAf8EAjAAMB8GA1UdIwQYMBaAFM5R4gSBTmRbI/jjxM+aPpzB11zCMAoGCCqGSM49BAMDA2cAMGQCMDFzHRSeAXrSy1WOzkbhPZ6Km2wGTmZ/2gK18k8BQGXyqz88Rdrz6CTX9flAnYNVxgIwcF9c3fVhqmJKpi+UhasNUMko69cyX6STPfta3Q8EjyzDjzoyrol46FP6VFHhvUcJoWNwYWRZDZ4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD2WEDcMCJwa1GMFXWCc0fScUylXe3stpvwjp5NLHYMv99xlXkUL1WGClyovXZ9evjyNmXE8IKshga6NDF1yrzLxXmPAA==')";
  document.querySelectorAll('.truss').forEach(t=>{
    const ioT=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');ioT.unobserve(e.target)}})},{threshold:0});
    ioT.observe(t);
  });
  /* Luz rasante: se registra la posición del puntero como variables CSS.
     Solo en dispositivos con puntero fino; en táctil no se instala nada. */
  if(matchMedia('(hover:hover) and (pointer:fine)').matches){
    let lightRaf=null;
    document.querySelectorAll('.mand-card,.ptn-c,.nres-s,.how-cell,.firm-cell').forEach(c=>{
      c.addEventListener('pointermove',e=>{
        if(lightRaf)return;
        lightRaf=requestAnimationFrame(()=>{
          const r=c.getBoundingClientRect();
          c.style.setProperty('--mx',((e.clientX-r.left)/r.width*100).toFixed(1)+'%');
          c.style.setProperty('--my',((e.clientY-r.top)/r.height*100).toFixed(1)+'%');
          lightRaf=null;
        });
      },{passive:true});
    });
  }
  /* W4 · máscara de luz en titulares: registra la posición del puntero */
  if(matchMedia('(hover:hover) and (pointer:fine)').matches){
    let hRaf=null;
    document.querySelectorAll('.mand-head h2,.ptn-head h2,.nres-head h2,.how-head h2,.firm-head h2,.persp-head h2').forEach(t=>{
      t.addEventListener('pointermove',e=>{
        if(hRaf)return;
        hRaf=requestAnimationFrame(()=>{
          const r=t.getBoundingClientRect();
          t.style.setProperty('--tx',((e.clientX-r.left)/r.width*100).toFixed(1)+'%');
          t.style.setProperty('--ty',((e.clientY-r.top)/r.height*100).toFixed(1)+'%');
          hRaf=null;
        });
      },{passive:true});
    });
  }
  const ptnEl=document.getElementById('partners');
  if(ptnEl){const ioP2=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');ioP2.unobserve(e.target)}})},{threshold:.14});ioP2.observe(ptnEl);}
  const nrEl=document.getElementById('noresidente');
  if(nrEl){const ioN=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');ioN.unobserve(e.target)}})},{threshold:.14});ioN.observe(nrEl);}
  const howEl=document.getElementById('operativa');
  if(howEl){
    const ioH=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');ioH.unobserve(e.target)}})},{threshold:.14});
    ioH.observe(howEl);
  }
  const firmEl=document.getElementById('firma');
  if(firmEl){
    const ioF=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');ioF.unobserve(e.target)}})},{threshold:.15});
    ioF.observe(firmEl);
  }
  const mandEl=document.getElementById('mandatos');
  if(mandEl){
    const ioM=new IntersectionObserver(es=>{
      es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');ioM.unobserve(e.target)}});
    },{threshold:.15});
    ioM.observe(mandEl);
  }
  const perspEl=document.getElementById('persp');
  if(perspEl){
    const ioP=new IntersectionObserver(es=>{
      es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');ioP.unobserve(e.target)}});
    },{threshold:.15});
    ioP.observe(perspEl);
  }
  /* Caducidad de Estate.X: la fecha se declara una sola vez, aquí. Al actualizar
     los datos (ver MANUAL_ACTUALIZACION_DATOS.md) debe cambiarse también. */
  const ESTATEX_ASOF='2026-10-17';
  /* Señal de vida: fecha de última revisión en el pie, del mismo dato que el aviso. */
  (function(){const e=document.getElementById('lastRev');if(!e)return;
    const d=new Date(ESTATEX_ASOF+'T00:00:00Z'),lg=root.getAttribute('lang')||'es';
    const loc={es:'es-ES',en:'en-GB',fr:'fr-FR',eu:'eu-ES'}[lg]||'es-ES';
    const txt={es:'Última revisión',en:'Last reviewed',fr:'Dernière révision',eu:'Azken berrikuspena'}[lg];
    const sp=document.createElement('span');
    sp.textContent=' · '+txt+': '+d.toLocaleDateString(loc,{day:'numeric',month:'long',year:'numeric'});
    e.appendChild(sp);})();
  (function(){
    const w=document.getElementById('staleWarn');
    if(!w)return;
    const dias=Math.floor((Date.now()-new Date(ESTATEX_ASOF+'T00:00:00Z').getTime())/86400000);
    if(dias>60)w.classList.add('on');
  })();

  /* Curva 10A–2A en vivo (FRED, vía función de servidor /.netlify/functions/macro).
     Solo se intenta en http(s) real; si falla o no está configurada, se conservan los valores
     fechados del HTML. La clave de FRED nunca llega al navegador. */
  (function(){
    if(!/^https?:$/.test(location.protocol)||/^(localhost|127\.|\[::1\])/.test(location.hostname))return;
    const q=k=>document.querySelector('[data-live="'+k+'"]');
    const vEls=document.querySelectorAll('[data-live="curve-v"]');
    if(!vEls.length)return;
    fetch('/.netlify/functions/macro',{headers:{Accept:'application/json'}}).then(r=>r.ok?r.json():null).then(j=>{
      if(!j||!j.ok||!j.curve||!isFinite(j.curve.value))return;
      const v=j.curve.value,neg=v<0,abs=Math.abs(v).toFixed(2),sg=neg?'−':'+';
      const dt=new Date(j.curve.date+'T00:00:00Z');
      const f=(lg)=>dt.toLocaleDateString(lg,{day:'numeric',month:'short',timeZone:'UTC'});
      const sp=(lg,txt,fb)=>'<span data-lang="'+lg+'"'+(fb?' class="i18n-fb"':'')+'>'+txt+'</span>';
      const num=sg+abs.replace('.',',')+'%', numEn=sg+abs+'%', numFr=sg+abs.replace('.',',')+'\u00A0%';
      const val=sp('es',num,1)+sp('fr',numFr)+sp('en',numEn);
      vEls.forEach(e=>{e.innerHTML=val;});
      const d=q('curve-d');
      if(d){
        const t=neg
          ?{es:'curva invertida',fr:'courbe inversée',en:'inverted curve'}
          :{es:'pendiente positiva · sin inversión',fr:'pente positive · sans inversion',en:'positive slope · not inverted'};
        d.innerHTML=sp('es',t.es+' · FRED, '+f('es-ES'),1)+sp('fr',t.fr+' · FRED, '+f('fr-FR'))+sp('en',t.en+' · FRED, '+f('en-GB'));
      }
      const dot=q('curve-dot'),st=q('curve-state');
      if(dot){dot.classList.remove('ok','warn');dot.classList.add(neg?'warn':'ok');}
      if(st){st.innerHTML=neg
        ?sp('es','Invertida',1)+sp('fr','Inversée')+sp('en','Inverted')
        :sp('es','Normal',1)+sp('fr','Normal')+sp('en','Normal');}
    }).catch(()=>{});
  })();

/* ═══════════ RECURSOS: pestañas, calculadoras, glosario, checklists ═══════════
   Todo el cálculo ocurre en el navegador: no se envía ni se guarda ningún dato. */
(function(){
  const sec=document.getElementById('recursos'); if(!sec)return;
  const root=document.documentElement;
  const $=(s,c)=>(c||sec).querySelector(s), $$=(s,c)=>[...(c||sec).querySelectorAll(s)];
  const LOC={es:'es-ES',en:'en-GB',fr:'fr-FR',eu:'es-ES'};
  const lang=()=>root.getAttribute('lang')||'es';
  const loc=()=>LOC[lang()]||'es-ES';

  /* Parámetros fiscales de Bizkaia (verificados el 17-oct-2026; ver MANUAL_ACTUALIZACION_DATOS.md).
     ITP: Norma Foral 1/2011 art. 13 (mod. NF 2/2025). AJD: art. 44. IVA: tipos del Concierto Económico (iguales a los estatales). */
  const RES_ASOF='2026-10-17';
  const TAX={itpVivienda:4,itpViviendaMas5:6,itpResto:7,ajd:0.5,ivaVivienda:10,ivaGeneral:21};

  /* ── formato y lectura de números según idioma ── */
  const nf=(o)=>new Intl.NumberFormat(loc(),o);
  const money=(v,d)=>isFinite(v)?nf({style:'currency',currency:'EUR',minimumFractionDigits:d||0,maximumFractionDigits:d||0}).format(v):'—';
  const pct=(v,d)=>isFinite(v)?nf({style:'percent',minimumFractionDigits:d==null?2:d,maximumFractionDigits:d==null?2:d}).format(v/100):'—';
  const num=(v,d)=>isFinite(v)?nf({minimumFractionDigits:0,maximumFractionDigits:d==null?2:d}).format(v):'—';
  const mult=(v)=>isFinite(v)?nf({minimumFractionDigits:2,maximumFractionDigits:2}).format(v)+'×':'—';
  function parseNum(str,kind){
    if(str==null)return NaN;
    let t=String(str).replace(/[\s  €%]/g,'').replace(/−/g,'-');
    if(!t)return NaN;
    const neg=t.charAt(0)==='-';
    t=t.replace(/[^\d.,]/g,'');
    if(!/\d/.test(t))return NaN;
    const d=t.lastIndexOf('.'), c=t.lastIndexOf(','); let dec=-1;
    if(d>-1&&c>-1)dec=Math.max(d,c);
    else if(d>-1||c>-1){
      const sep=d>-1?'.':',', idx=Math.max(d,c), cnt=t.split(sep).length-1, after=t.length-idx-1;
      if(cnt===1&&(kind==='pct'||after!==3||idx>3))dec=idx;
    }
    let ip=dec>-1?t.slice(0,dec):t, fp=dec>-1?t.slice(dec+1):'';
    ip=ip.replace(/[.,]/g,''); fp=fp.replace(/[.,]/g,'');
    const v=parseFloat((ip||'0')+(fp?'.'+fp:''));
    return isFinite(v)?(neg?-v:v):NaN;
  }
  /* campos numéricos: guardan el valor en data-v y lo muestran con el formato del idioma */
  function fieldVal(el){const v=parseNum(el.value,el.dataset.kind);return isFinite(v)?v:NaN}
  function showField(el){
    const v=el.dataset.v===''||el.dataset.v==null?NaN:parseFloat(el.dataset.v);
    if(!isFinite(v)){return}
    el.value=el.dataset.kind==='pct'?num(v,4):num(v,el.dataset.kind==='years'?2:2);
  }
  function setField(id,v){const el=document.getElementById(id); if(!el)return; el.dataset.v=isFinite(v)?String(v):''; if(isFinite(v))showField(el); else el.value=''; el.setAttribute('aria-invalid','false')}
  function getV(id){const el=document.getElementById(id); if(!el)return NaN; const v=fieldVal(el); return v}
  const nz=(v)=>isFinite(v)?v:0;

  /* ── pestañas principales ── */
  const TABS=['calculadoras','glosario','normativa','checklists','faq'];
  const tabBtns=$$('.res-tab');
  function activate(tab,focus,scroll){
    if(TABS.indexOf(tab)<0)tab='calculadoras';
    tabBtns.forEach(b=>{const on=b.dataset.tab===tab;b.setAttribute('aria-selected',on?'true':'false');b.tabIndex=on?0:-1;if(on&&focus)b.focus()});
    $$('.res-panel').forEach(p=>{p.hidden=p.id!=='res-p-'+tab});
    if(scroll){
      const t=document.getElementById('recursos-tabs'); if(!t)return;
      t.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});
      /* las secciones superiores terminan de calcular su altura después del salto: reajustar hasta que se estabilice */
      [1400,2800].forEach(ms=>setTimeout(()=>{const r=t.getBoundingClientRect().top; if(Math.abs(r-96)>80)t.scrollIntoView({behavior:'auto',block:'start'})},ms));
    }
  }
  tabBtns.forEach((b,i)=>{
    b.addEventListener('click',()=>{activate(b.dataset.tab,false,false);try{history.replaceState(null,'','#'+b.dataset.tab)}catch(e){}});
    b.addEventListener('keydown',e=>{
      let j=-1; if(e.key==='ArrowRight')j=(i+1)%tabBtns.length; else if(e.key==='ArrowLeft')j=(i-1+tabBtns.length)%tabBtns.length; else if(e.key==='Home')j=0; else if(e.key==='End')j=tabBtns.length-1;
      if(j>-1){e.preventDefault();activate(tabBtns[j].dataset.tab,true,false)}
    });
  });
  function fromHash(scroll){const h=(location.hash||'').slice(1); if(TABS.indexOf(h)>-1){activate(h,false,scroll);return true} if(h==='recursos'){return false} return false}
  window.addEventListener('hashchange',()=>fromHash(true));

  /* ── selector de calculadora ── */
  const swBtns=$$('.res-sw');
  function showCalc(id){
    swBtns.forEach(b=>b.setAttribute('aria-pressed',b.dataset.calc===id?'true':'false'));
    $$('.calc').forEach(c=>{c.hidden=c.id!=='calc-'+id});
  }
  swBtns.forEach(b=>b.addEventListener('click',()=>showCalc(b.dataset.calc)));

  /* ── opciones de <select> con etiqueta por idioma ── */
  function relabel(){
    const lg=lang(), key=(lg==='en'||lg==='fr')?lg:'es';
    $$('option[data-es]').forEach(o=>{o.textContent=o.getAttribute('data-'+key)||o.getAttribute('data-es')});
    $$('[data-ph-es]').forEach(e=>{const t=e.getAttribute('data-ph-'+key)||e.getAttribute('data-ph-es');e.placeholder=t;e.setAttribute('aria-label',t)});
  }

  /* ═══ 1 · COSTES DE ADQUISICIÓN ═══ */
  function calc1(){
    const price=getV('c1-price'), reg=document.getElementById('c1-reg').value;
    const over5=document.getElementById('c1-over5').checked, rec=document.getElementById('c1-rec').checked;
    const other=nz(getV('c1-other'));
    const isItp=reg==='itp-viv'||reg==='itp-res', isViv=reg==='itp-viv';
    document.getElementById('c1-over5-w').hidden=!isViv;
    document.getElementById('c1-rec-w').hidden=isItp;
    const empty=$('#calc-costes .calc-empty'), body=$('#c1-body');
    if(!(price>0)){empty.hidden=false;body.hidden=true;return}
    empty.hidden=true;body.hidden=false;
    let itp=0,iva=0,ajd=0,itpRate=0,ivaRate=0;
    if(reg==='itp-viv'){itpRate=over5?TAX.itpViviendaMas5:TAX.itpVivienda;itp=price*itpRate/100}
    else if(reg==='itp-res'){itpRate=TAX.itpResto;itp=price*itpRate/100}
    else{ivaRate=reg==='iva10'?TAX.ivaVivienda:TAX.ivaGeneral;iva=price*ivaRate/100;ajd=price*TAX.ajd/100}
    const taxes=itp+iva+ajd, total=price+taxes+other;
    const set=(k,v)=>{const e=$('[data-o="c1-'+k+'"]');if(e)e.textContent=v};
    const row=(k,on)=>{const e=$('[data-row="c1-'+k+'"]');if(e)e.hidden=!on};
    set('price',money(price));
    row('itp',isItp);set('itp',money(itp));set('itp-r',pct(itpRate,1));
    row('iva',!isItp);set('iva',money(iva));set('iva-r',pct(ivaRate,0));
    row('ajd',!isItp);set('ajd',money(ajd));set('ajd-r',pct(TAX.ajd,1));
    set('taxes',money(taxes));
    row('other',other>0);set('other',money(other));
    set('total',money(total));
    set('over',pct(taxes/price*100+other/price*100,2));
    const showRec=!isItp&&rec;
    row('rec',showRec);row('net',showRec);
    set('rec','−'+money(iva));set('net',money(total-iva));
  }

  /* ═══ 2 · FINANCIACIÓN ═══ */
  const pmt=(P,r,n)=>r===0?P/n:P*r/(1-Math.pow(1+r,-n));
  function calc2(){
    const P=getV('c2-loan'), rate=getV('c2-rate'), yrs=getV('c2-years'), val=getV('c2-value');
    const sys=document.getElementById('c2-sys').value;
    const empty=$('#calc-financiacion .calc-empty'), err=$('#calc-financiacion .calc-err'), body=$('#c2-body');
    const bad=!(P>0)||!isFinite(rate)||rate<0||rate>40||!(yrs>0)||yrs>50;
    const partial=!(P>0)&&!isFinite(rate)&&!(yrs>0);
    if(bad){body.hidden=true;empty.hidden=!partial;err.hidden=partial;return}
    empty.hidden=true;err.hidden=true;body.hidden=false;
    const n=Math.max(1,Math.round(yrs*12)), r=rate/100/12;
    const bullet=sys==='bullet';
    const pay=bullet?P*r:pmt(P,r,n);
    // cuadro anual
    let bal=P,rows=[],totInt=0;
    for(let y=1;y<=Math.ceil(n/12);y++){
      let it=0,pr=0;
      for(let m=(y-1)*12+1;m<=Math.min(y*12,n);m++){
        const i=bal*r; let p=bullet?0:pay-i; if(m===n&&bullet)p=bal;
        it+=i;pr+=p;bal-=p;
      }
      if(bal<0.005)bal=0;
      totInt+=it;rows.push([y,it,pr,bal]);
    }
    const set=(k,v)=>{const e=$('[data-o="c2-'+k+'"]');if(e)e.textContent=v};
    set('pay',money(pay,2));
    set('int',money(totInt));
    set('tot',money(P+totInt));
    set('cost',pct(totInt/P*100,2));
    set('ltv',isFinite(val)&&val>0?pct(P/val*100,2):'—'); const rl=$('[data-row="c2-ltv"]'); if(rl)rl.hidden=!(isFinite(val)&&val>0);
    const lastRow=$('[data-row="c2-bullet"]'); if(lastRow){lastRow.hidden=!bullet; const e=$('[data-o="c2-bullet"]'); if(e)e.textContent=money(P)}
    const tb=$('#c2-sched tbody'); tb.innerHTML='';
    rows.forEach(rw=>{const tr=document.createElement('tr');[String(rw[0]),money(rw[1]),money(rw[2]),money(rw[3])].forEach(t=>{const td=document.createElement('td');td.textContent=t;tr.appendChild(td)});tb.appendChild(tr)});
  }

  /* ═══ 3 · RENTABILIDAD ═══ */
  function irr(cf){
    const f=r=>cf.reduce((a,c,t)=>a+c/Math.pow(1+r,t),0);
    let lo=-0.99,hi=10,flo=f(lo),fhi=f(hi);
    if(!isFinite(flo)||!isFinite(fhi)||flo*fhi>0)return NaN;
    for(let i=0;i<300;i++){const m=(lo+hi)/2,fm=f(m); if(Math.abs(fm)<1e-7)return m; if(flo*fm<0){hi=m;fhi=fm}else{lo=m;flo=fm}}
    return (lo+hi)/2;
  }
  function calc3(){
    const price=getV('c3-price'), costs=nz(getV('c3-costs')), rent=getV('c3-rent'), vac=nz(getV('c3-vac')), opex=nz(getV('c3-opex'));
    const ltvIn=getV('c3-ltv'), rate=getV('c3-rate'), term=getV('c3-term');
    const N=Math.round(nz(getV('c3-hor'))), g=nz(getV('c3-g'))/100, rev=nz(getV('c3-rev'))/100, sc=nz(getV('c3-sc'))/100;
    const empty=$('#calc-rentabilidad .calc-empty'), err=$('#calc-rentabilidad .calc-err'), body=$('#c3-body');
    if(!(price>0)||!(rent>=0)||!isFinite(rent)){body.hidden=true;err.hidden=true;empty.hidden=false;return}
    if(vac<0||vac>100){body.hidden=true;empty.hidden=true;err.hidden=false;return}
    empty.hidden=true;err.hidden=true;body.hidden=false;
    const set=(k,v)=>{const e=$('[data-o="c3-'+k+'"]');if(e)e.textContent=v};
    const row=(k,on)=>{const e=$('[data-row="c3-'+k+'"]');if(e)e.hidden=!on};
    const noi=rent*(1-vac/100)-opex, cost=price+costs;
    set('gross',pct(rent/price*100,2)); set('noi',money(noi)); set('cap',pct(noi/price*100,2)); set('yoc',pct(noi/cost*100,2));
    // deuda
    const loan=isFinite(ltvIn)&&ltvIn>0?price*ltvIn/100:0;
    const hasDebt=loan>0&&isFinite(rate)&&rate>=0&&term>0;
    let ds=0; const r=hasDebt?rate/100/12:0, n=hasDebt?Math.max(1,Math.round(term*12)):0, payM=hasDebt?pmt(loan,r,n):0;
    const sysB=document.getElementById('c3-sys').value==='bullet';
    const payMon=hasDebt?(sysB?loan*r:payM):0;
    ds=payMon*12;
    row('dscr',hasDebt);row('coc',hasDebt);row('eq',hasDebt);row('irrl',hasDebt);row('ds',hasDebt);
    const equity=cost-(hasDebt?loan:0);
    set('ds',money(ds)); set('dscr',hasDebt&&ds>0?mult(noi/ds):'—');
    set('eq',money(equity)); set('coc',hasDebt&&equity>0?pct((noi-ds)/equity*100,2):'—');
    // flujos a N años
    const okH=N>=1&&N<=50;
    row('irru',okH);row('mult',okH);
    let irrU=NaN,irrL=NaN,mul=NaN;
    if(okH){
      let bal=hasDebt?loan:0; const cfU=[-cost], cfL=[-equity]; let dist=0;
      for(let t=1;t<=N;t++){
        const noiT=noi*Math.pow(1+g,t-1);
        let dsT=0;
        if(hasDebt){
          for(let m=(t-1)*12+1;m<=t*12;m++){
            if(m>n)break;
            const i=bal*r; let p=sysB?0:payM-i; if(m===n&&sysB)p=bal;
            dsT+=i+p; bal-=p;
          }
          if(bal<0.005)bal=0;
        }
        cfU.push(noiT); cfL.push(noiT-dsT); dist+=noiT-dsT;
      }
      const sale=price*Math.pow(1+rev,N)*(1-sc);
      cfU[N]+=sale; cfL[N]+=sale-bal; dist+=sale-bal;
      irrU=irr(cfU); irrL=hasDebt?irr(cfL):NaN;
      mul=equity>0?dist/equity:NaN;
    }
    set('irru',isFinite(irrU)?pct(irrU*100,2):'—'); set('irrl',isFinite(irrL)?pct(irrL*100,2):'—'); set('mult',mult(mul));
    const UY={es:'años',en:'yrs',fr:'ans',eu:'años'}[lang()]; const nTxt=okH?String(N)+'\u00A0'+UY:'—';
    set('n',nTxt); set('n2',nTxt);
  }

  /* ── cableado de campos ── */
  const CALCS={c1:calc1,c2:calc2,c3:calc3};
  $$('input.num').forEach(el=>{
    const run=CALCS[el.id.slice(0,2)];
    el.addEventListener('input',()=>{const v=fieldVal(el);el.dataset.v=isFinite(v)?String(v):'';el.setAttribute('aria-invalid',el.value.trim()!==''&&!isFinite(v)?'true':'false');run()});
    el.addEventListener('blur',()=>{if(el.dataset.v!==''&&el.dataset.v!=null)showField(el)});
  });
  $$('select.fsel,input.fchk').forEach(el=>el.addEventListener('change',()=>CALCS[el.id.slice(0,2)]()));

  /* importar costes de la calculadora 1 a la 3 y ejemplo */
  const imp=document.getElementById('c3-import');
  if(imp)imp.addEventListener('click',()=>{
    const price=getV('c1-price'); if(!(price>0))return;
    // costes = impuestos + otros costes (el IVA recuperable no se computa como coste)
    const reg=document.getElementById('c1-reg').value, rec=document.getElementById('c1-rec').checked, other=nz(getV('c1-other'));
    let costs=0; const isItp=reg==='itp-viv'||reg==='itp-res';
    if(reg==='itp-viv')costs=price*((document.getElementById('c1-over5').checked?TAX.itpViviendaMas5:TAX.itpVivienda)/100);
    else if(reg==='itp-res')costs=price*TAX.itpResto/100;
    else{const iva=price*(reg==='iva10'?TAX.ivaVivienda:TAX.ivaGeneral)/100; costs=price*TAX.ajd/100+(rec?0:iva)}
    setField('c3-price',price); setField('c3-costs',costs+other); calc3();
  });
  const ex=document.getElementById('c3-example');
  if(ex)ex.addEventListener('click',()=>{
    [['c3-price',6000000],['c3-costs',420000],['c3-rent',360000],['c3-vac',5],['c3-opex',60000],['c3-ltv',50],['c3-rate',4.5],['c3-term',20],['c3-hor',10],['c3-g',2],['c3-rev',2],['c3-sc',1]].forEach(a=>setField(a[0],a[1]));
    document.getElementById('c3-sys').value='french'; calc3();
  });
  $$('[data-clear]').forEach(b=>b.addEventListener('click',()=>{
    const calc=b.closest('.calc'); $$('input.num',calc).forEach(el=>{el.dataset.v='';el.value='';el.setAttribute('aria-invalid','false')});
    $$('input.fchk',calc).forEach(c=>c.checked=false); $$('select.fsel',calc).forEach(s=>s.selectedIndex=0);
    CALCS[b.dataset.clear]();
  }));

  /* ── glosario ── */
  const glItems=$$('.gl-item'), glQ=$('#gl-q'), glCnt=$('#gl-count'), glNone=$('#gl-none'), chips=$$('.gl-chip');
  let glCat='all'; const cache={};
  const norm=s=>s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
  function glText(it){
    const lg=lang(), k=(lg==='en'||lg==='fr')?lg:'es';
    const id=it.dataset.id+k; if(cache[id])return cache[id];
    const sp=[...it.querySelectorAll('[data-lang="'+k+'"]')]; const t=norm((sp.length?sp:[...it.querySelectorAll('[data-lang="es"]')]).map(e=>e.textContent).join(' '));
    return cache[id]=t;
  }
  function glFilter(){
    const q=norm(glQ.value.trim()); let n=0;
    glItems.forEach(it=>{
      const ok=(glCat==='all'||it.dataset.cat===glCat)&&(!q||glText(it).indexOf(q)>-1);
      it.hidden=!ok; if(ok)n++;
    });
    glNone.hidden=n>0;
    glCnt.querySelectorAll('[data-n]').forEach(e=>e.textContent=String(n));
  }
  glQ.addEventListener('input',glFilter);
  chips.forEach(c=>c.addEventListener('click',()=>{glCat=c.dataset.cat;chips.forEach(x=>x.setAttribute('aria-pressed',x===c?'true':'false'));glFilter()}));

  /* ── checklists (en memoria; no se guarda nada) ── */
  $$('.ck-card').forEach(card=>{
    const boxes=$$('input[type="checkbox"]',card), bar=$('.ck-bar i',card), cnt=$('[data-ck-n]',card), tot=$('[data-ck-t]',card);
    if(tot)tot.textContent=String(boxes.length);
    const upd=()=>{const d=boxes.filter(b=>b.checked).length; if(cnt)cnt.textContent=String(d); if(bar)bar.style.width=(boxes.length?d/boxes.length*100:0)+'%'};
    boxes.forEach(b=>b.addEventListener('change',upd)); upd();
    const rst=$('[data-ck-reset]',card); if(rst)rst.addEventListener('click',()=>{boxes.forEach(b=>b.checked=false);upd()});
  });

  /* ── fecha de verificación y caducidad ── */
  function asof(){
    const d=new Date(RES_ASOF+'T00:00:00Z'); const t=d.toLocaleDateString(loc(),{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'});
    $$('.res-asof-d').forEach(e=>e.textContent=t);
    const days=Math.floor((Date.now()-d.getTime())/86400000);
    $$('.res-note[data-tax]').forEach(e=>e.classList.toggle('is-stale',days>180));
  }

  function refresh(){relabel();$$('input.num').forEach(el=>{if(el.dataset.v!==''&&el.dataset.v!=null)showField(el)});calc1();calc2();calc3();asof();cacheReset()}
  function cacheReset(){for(const k in cache)delete cache[k];glFilter()}
  new MutationObserver(refresh).observe(root,{attributes:true,attributeFilter:['lang']});
  relabel(); calc1();calc2();calc3(); asof(); glFilter();
  showCalc('costes');
  if(!fromHash(false))activate('calculadoras',false,false);
  /* con #glosario, etc.: esperar a que termine el telón de llegada (bloquea el scroll) y desplazar */
  if(TABS.indexOf((location.hash||'').slice(1))>-1){
    const go=()=>setTimeout(()=>fromHash(true),150);
    if(!root.classList.contains('pl-lock'))go();
    else{const mo=new MutationObserver(()=>{if(!root.classList.contains('pl-lock')){mo.disconnect();go()}});mo.observe(root,{attributes:true,attributeFilter:['class']})}
  }
})();
  const stmtEl=document.getElementById('stmt');
  if(stmtEl){
    const ioS=new IntersectionObserver(es=>{
      es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');ioS.unobserve(e.target)}});
    },{threshold:.2});
    ioS.observe(stmtEl);
  }
  const edBand=document.getElementById('edBand');
  if(edBand){
    const ioE=new IntersectionObserver(es=>{
      es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');ioE.unobserve(e.target)}});
    },{threshold:.2});
    ioE.observe(edBand);
  }

  // Separadores de sección: la línea se dibuja desde el centro al entrar
  const rules=document.querySelectorAll('.sec-rule');
  if(rules.length){
    const ioR=new IntersectionObserver(es=>{
      es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');ioR.unobserve(e.target)}});
    },{threshold:0});
    rules.forEach(r=>ioR.observe(r));
  }

  // Panel de señales: revelado escalonado al entrar en vista
  const signalsEl=document.querySelector('.signals');
  if(signalsEl){
    // threshold 0 + rootMargin negativo: robusto ante saltos de scroll instantáneos
    // (con threshold alto, un salto sin frames intermedios puede no registrar la intersección)
    const io3=new IntersectionObserver(es=>{
      es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io3.unobserve(e.target)}});
    },{threshold:0});
    io3.observe(signalsEl);
  }
})();

/* ═══════════ CURSOR DE PRECISIÓN + MAGNETISMO ═══════════ */
(function(){
  const hasFinePointer=matchMedia('(hover:hover) and (pointer:fine)').matches;
  const prefersReducedMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!hasFinePointer || prefersReducedMotion)return;

  const cur=document.createElement('div');
  cur.className='kcursor hidden';
  document.body.appendChild(cur);
  const glow=document.createElement('div');
  glow.className='kglow';
  document.body.appendChild(glow);
  document.body.classList.add('kcursor-on');
  let raf=null,mx=0,my=0,gx=0,gy=0,glowRaf=null;
  // El halo persigue al puntero con interpolación: nunca lo alcanza del todo,
  // lo que produce una estela suave en lugar de un disco pegado al cursor.
  const glowLoop=()=>{
    gx+=(mx-gx)*0.085; gy+=(my-gy)*0.085;
    glow.style.translate=`calc(${gx.toFixed(1)}px - 50%) calc(${gy.toFixed(1)}px - 50%)`;
    glowRaf=requestAnimationFrame(glowLoop);
  };
  document.addEventListener('mousemove',e=>{
    mx=e.clientX;my=e.clientY;
    cur.classList.remove('hidden');
    if(!glow.classList.contains('on')){gx=mx;gy=my;glow.classList.add('on');if(!glowRaf)glowLoop()}
    if(!raf)raf=requestAnimationFrame(()=>{cur.style.translate=`calc(${mx}px - 50%) calc(${my}px - 50%)`;raf=null});
  });
  document.addEventListener('mouseleave',()=>{cur.classList.add('hidden');glow.classList.remove('on')});
  document.querySelectorAll('a,button').forEach(el=>{
    el.addEventListener('mouseenter',()=>cur.classList.add('active'));
    el.addEventListener('mouseleave',()=>cur.classList.remove('active'));
  });
  document.querySelectorAll('.estx-cell,.mstep,.signal-row').forEach(el=>{
    el.addEventListener('mouseenter',()=>cur.classList.add('data'));
    el.addEventListener('mouseleave',()=>cur.classList.remove('data'));
  });
  // ocultar/mostrar el cursor propio al abrir/cerrar modales (evita solaparse con el nativo en inputs)
  const mo=new MutationObserver(()=>{
    const open=document.getElementById('modalOverlay').classList.contains('show');
    document.body.classList.toggle('kcursor-on',!open);
    cur.style.display=open?'none':'';
  });
  mo.observe(document.getElementById('modalOverlay'),{attributes:true,attributeFilter:['class']});

  // magnetismo en CTA y email
  document.querySelectorAll('.magnetic').forEach(el=>{
    el.addEventListener('mousemove',e=>{
      const r=el.getBoundingClientRect();
      const relX=e.clientX-(r.left+r.width/2), relY=e.clientY-(r.top+r.height/2);
      el.style.transform=`translate(${relX*0.28}px,${relY*0.28}px)`;
    });
    el.addEventListener('mouseleave',()=>{el.style.transform='translate(0,0)'});
  });
})();

/* ═══════════ BARRA DE PROGRESO DE SCROLL ═══════════ */
(function(){
  const bar=document.getElementById('scrollProgress');
  if(!bar)return;
  let ticking=false;
  function update(){
    const h=document.documentElement;
    const scrolled=h.scrollTop;
    const max=h.scrollHeight-h.clientHeight;
    bar.style.width=(max>0?(scrolled/max)*100:0)+'%';
    ticking=false;
  }
  window.addEventListener('scroll',()=>{
    if(!ticking){requestAnimationFrame(update);ticking=true}
  },{passive:true});
  update();
})();

/* ═══════════ SYSTEM CLOCK + DELTA HORARIO DEL VISITANTE ═══════════ */
(function(){
  const el=document.getElementById('sysClock');
  if(!el)return;
  const fmt=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Madrid',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false});
  const coordSpan=document.createElement('span');
  el.insertBefore(coordSpan,el.firstChild);
  function tick(){coordSpan.textContent='43.3661°N, 2.8869°W — '+fmt.format(new Date())}
  tick();setInterval(tick,1000);

  // delta horario: diferencia entre la hora local del visitante y Bizkaia, en horas enteras
  try{
    const now=new Date();
    const bizkaiaStr=now.toLocaleString('en-US',{timeZone:'Europe/Madrid'});
    const localStr=now.toLocaleString('en-US',{timeZone:Intl.DateTimeFormat().resolvedOptions().timeZone});
    const deltaMin=Math.round((new Date(localStr)-new Date(bizkaiaStr))/60000);
    const deltaH=Math.round(deltaMin/60);
    const dEl=document.getElementById('sysDelta');
    if(dEl && deltaH!==0)dEl.textContent=` · ${deltaH>0?'+':''}${deltaH}h`;
  }catch(e){}
})();

/* ═══════════ RUTINA DE KAPREKAR (oculta, sin pista visible) ═══════════
   Verificada exhaustivamente: los 9.990 numeros de 4 cifras no-capicua
   uniforme convergen a 6174 en un maximo de 7 pasos. Teclee cualquier
   numero de 4 cifras en cualquier parte de la pagina. */
(function(){
  const panel=document.getElementById('kroutine');
  if(!panel)return;
  let buf='';
  function isEditable(el){
    if(!el)return false;
    const t=el.tagName;
    return t==='INPUT'||t==='TEXTAREA'||t==='SELECT'||el.isContentEditable;
  }
  function kStep(n){
    const s=String(n).padStart(4,'0').split('');
    const asc=parseInt(s.slice().sort().join(''),10);
    const desc=parseInt(s.slice().sort().reverse().join(''),10);
    return desc-asc;
  }
  function runRoutine(n0){
    const seq=[n0];let n=n0;
    for(let i=0;i<8;i++){
      n=kStep(n);seq.push(n);
      if(n===6174||n===0)break;
    }
    if(seq[seq.length-1]!==6174)return; // repdigit (0000,1111...): no aplica
    const html=seq.map((v,i)=>i===seq.length-1?`<b>${String(v).padStart(4,'0')}</b>`:String(v).padStart(4,'0')).join('<span class="arrow">→</span>');
    panel.innerHTML=html;
    panel.classList.add('show');
    clearTimeout(panel._t);
    panel._t=setTimeout(()=>panel.classList.remove('show'),4200);
  }
  document.addEventListener('keydown',e=>{
    if(isEditable(document.activeElement))return;
    if(document.getElementById('modalOverlay').classList.contains('show'))return;
    if(/^[0-9]$/.test(e.key)){
      buf=(buf+e.key).slice(-4);
      if(buf.length===4 && new Set(buf).size>1){runRoutine(parseInt(buf,10));buf=''}
    } else if(e.key.length===1){
      buf='';
    }
  });
})();

/* ═══════════ FIRMA DE CONSOLA (para quien mira de cerca) ═══════════ */
(function(){
  try{
    console.log('%cKaprekar Estate.X','font-family:Georgia,serif;font-style:italic;font-size:20px;color:#B99A66');
    console.log('%c6174 = D(6174), siempre, en un máximo de siete pasos, para cualquier número de cuatro cifras que no repita el mismo dígito. Verificado sobre los 9.990 casos posibles.','color:#8a8a86;font-family:monospace;font-size:11px;line-height:1.7');
    console.log('%cSi está usted leyendo esto, ya sabe mirar de cerca. Escriba cualquier número de cuatro cifras en la pagina.','color:#B99A66;font-family:monospace;font-size:11px');
  }catch(e){}
})();

/* ═══════════ INIT ═══════════ */
(function(){
  let th=null,lg=null;try{th=localStorage.getItem('kpk_theme');lg=localStorage.getItem('kpk_lang')}catch(e){}
  if(th!=='dark'&&th!=='light')th=matchMedia&&matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';
  if(lg!=='es'&&lg!=='en')lg=(navigator.language||'es').toLowerCase().startsWith('es')?'es':'en';
  setTheme(th);setLang(lg);
})();
/* El banner de cookies espera a que la secuencia de apertura termine: mostrarlo encima
   del telón rompe la ceremonia y, peor, obliga a decidir sobre consentimiento mientras
   la página aún no se ve. Si el usuario salta el telón, aparece justo después. */
if(!getConsent()){
  const curtainEl=document.getElementById('curtain');
  const showAfterCurtain=()=>setTimeout(showBanner,600);
  if(curtainEl && root.classList.contains('js') && getComputedStyle(curtainEl).display!=='none'){
    let shown=false;
    const once=()=>{if(shown)return;shown=true;showAfterCurtain()};
    curtainEl.addEventListener('animationend',e=>{if(e.target===curtainEl)once()},{once:false});
    ['click','keydown','touchstart','wheel'].forEach(ev=>document.addEventListener(ev,()=>setTimeout(once,500),{once:true,passive:true}));
    setTimeout(once,1700); // salvaguarda: el telon termina ~7s; el banner nunca queda sin mostrarse
  } else {
    setTimeout(showBanner,900);
  }
}

/* ═══════════ MENÚ MÓVIL (hamburguesa) ═══════════ */
(function(){
  const navToggle = document.getElementById('navToggle');
  const navOverlay = document.getElementById('navMobileOverlay');
  const navList = document.getElementById('navMobileList');
  const htmlEl = document.documentElement;

  if(!navToggle || !navOverlay) return;

  function openMenu(){
    navToggle.classList.add('open');
    navToggle.setAttribute('aria-expanded','true');
    navOverlay.classList.add('open');
    htmlEl.classList.add('nav-menu-open');
  }

  function closeMenu(){
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded','false');
    navOverlay.classList.remove('open');
    htmlEl.classList.remove('nav-menu-open');
  }

  navToggle.addEventListener('click', function(){
    if(navOverlay.classList.contains('open')) closeMenu(); else openMenu();
  });

  navList.addEventListener('click', function(e){
    const link = e.target.closest('a');
    if(link) closeMenu();
  });

  document.addEventListener('keydown', function(e){
    if(e.key === 'Escape' && navOverlay.classList.contains('open')) closeMenu();
  });

  navOverlay.addEventListener('click', function(e){
    if(e.target === navOverlay) closeMenu();
  });
})();
