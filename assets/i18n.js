/* ============================================================
   i18n — dvojjazyčnosť SK / EN
   Použitie v HTML:
     <span data-i18n="nav.home"></span>            -> textContent
     <input data-i18n-placeholder="contact.form.name"> -> placeholder
   Jazyk sa ukladá do localStorage ('bss-lang'). Predvolený: sk.
   ============================================================ */

const I18N = {
  sk: {
    "meta.title.home": "Business Support services, s.r.o. — Účtovníctvo a poradenstvo v Bratislave",
    "meta.title.services": "Služby — Business Support services, s.r.o.",
    "meta.title.about": "O nás — Business Support services, s.r.o.",
    "meta.title.contact": "Kontakt — Business Support services, s.r.o.",

    "brand.tagline": "Účtovníctvo & poradenstvo",

    "nav.home": "Domov",
    "nav.services": "Služby",
    "nav.about": "O nás",
    "nav.contact": "Kontakt",
    "nav.cta": "Nezáväzná konzultácia",

    "hero.badge": "Spoľahlivý partner od roku 2006",
    "hero.title": "Vaše účtovníctvo v istých rukách",
    "hero.subtitle": "Komplexné účtovné, mzdové a poradenské služby pre malých a stredných podnikateľov. Postaráme sa o čísla, aby ste sa vy mohli venovať svojmu podnikaniu.",
    "hero.cta1": "Získať ponuku",
    "hero.cta2": "Naše služby",

    "home.services.eyebrow": "Čo ponúkame",
    "home.services.title": "Služby na mieru vášho podnikania",
    "home.services.lead": "Od vedenia účtovníctva až po strategické poradenstvo — všetko pod jednou strechou.",
    "home.svc1.title": "Vedenie účtovníctva",
    "home.svc1.text": "Jednoduché aj podvojné účtovníctvo spracované presne a v súlade s legislatívou.",
    "home.svc2.title": "Mzdy a personalistika",
    "home.svc2.text": "Kompletná mzdová agenda, odvody, výkazy a personálna administratíva.",
    "home.svc3.title": "Dane a daňové priznania",
    "home.svc3.text": "DPH, daň z príjmov a všetky priznania spracované včas a bez starostí.",
    "home.svc4.title": "Ekonomické poradenstvo",
    "home.svc4.text": "Poradenstvo pri optimalizácii nákladov, cashflow a rozvoji podnikania.",
    "home.services.link": "Zobraziť všetky služby",

    "home.why.eyebrow": "Prečo Business Support services",
    "home.why.title": "Skúsenosti, ktorým môžete dôverovať",
    "home.why.lead": "Už takmer dve desaťročia pomáhame podnikateľom rásť s pokojom, že ich financie sú v poriadku.",
    "home.why1.title": "18+ rokov na trhu",
    "home.why1.text": "Podnikateľom pomáhame nepretržite od roku 2006.",
    "home.why2.title": "Individuálny prístup",
    "home.why2.text": "Každému klientovi venujeme čas a riešenia šité na mieru.",
    "home.why3.title": "Vždy v súlade so zákonom",
    "home.why3.text": "Sledujeme legislatívu, aby ste sa nemuseli báť pokút.",
    "home.why4.title": "Dostupní a zrozumiteľní",
    "home.why4.text": "Vysvetlíme veci jednoducho a odpovedáme rýchlo.",

    "stats.years": "rokov skúseností",
    "stats.clients": "spokojných klientov",
    "stats.retention": "% klientov ostáva",
    "stats.support": "osobný prístup",

    "cta.title": "Poďme sa porozprávať o vašom podnikaní",
    "cta.text": "Dohodnite si nezáväznú konzultáciu. Radi vám navrhneme riešenie na mieru.",
    "cta.button": "Kontaktujte nás",

    "services.header.title": "Naše služby",
    "services.header.subtitle": "Komplexné účtovné a poradenské služby pre malé a stredné podniky.",
    "services.intro": "Poskytujeme kompletnú starostlivosť o financie vašej firmy — od každodennej agendy až po strategické rozhodnutia. Nižšie nájdete prehľad našich hlavných služieb.",

    "services.s1.title": "Vedenie účtovníctva",
    "services.s1.text": "Vedenie jednoduchého aj podvojného účtovníctva, spracovanie prvotných dokladov, evidencia majetku, účtovná závierka a reporting pre potreby vášho rozhodovania.",
    "services.s2.title": "Mzdy a personalistika",
    "services.s2.text": "Spracovanie miezd, výpočet odvodov a daní, prihlášky a odhlášky zamestnancov, ročné zúčtovanie, mzdové listy a komunikácia s inštitúciami.",
    "services.s3.title": "Dane a daňové priznania",
    "services.s3.text": "Spracovanie daňových priznaní k DPH, dani z príjmov PO a FO, kontrolné a súhrnné výkazy, daňová optimalizácia v rámci zákona.",
    "services.s4.title": "Ekonomické a podnikateľské poradenstvo",
    "services.s4.text": "Poradenstvo pri riadení nákladov, cashflow, tvorbe cien a plánovaní. Pomôžeme vám robiť rozhodnutia na základe reálnych čísel.",
    "services.s5.title": "Zakladanie a správa spoločností",
    "services.s5.text": "Asistencia pri založení s.r.o. či živnosti, zmeny v obchodnom registri a administratívna podpora počas celého fungovania firmy.",
    "services.s6.title": "Reporting a controlling",
    "services.s6.text": "Pravidelné prehľadné výkazy a analýzy hospodárenia, ktoré vám dajú jasný obraz o zdraví vašej firmy.",

    "about.header.title": "O nás",
    "about.header.subtitle": "Váš stabilný partner v účtovníctve a poradenstve od roku 2006.",
    "about.story.eyebrow": "Náš príbeh",
    "about.story.title": "Takmer dve desaťročia po vašom boku",
    "about.story.p1": "Spoločnosť Business Support services, s.r.o. so sídlom v Bratislave pôsobí na trhu od roku 2006. Od začiatku sa špecializujeme na poskytovanie účtovných, mzdových a poradenských služieb pre malých a stredných podnikateľov.",
    "about.story.p2": "Za tie roky sme si vybudovali stabilnú klientelu, ktorá oceňuje najmä našu spoľahlivosť, osobný prístup a schopnosť vysvetliť aj zložité veci jednoducho. Rozumieme tomu, že za každou firmou stoja konkrétni ľudia a ich ciele.",
    "about.story.p3": "Naším poslaním je zbaviť podnikateľov administratívnej záťaže a dať im istotu, že ich financie sú vedené správne, načas a v súlade s platnou legislatívou.",

    "about.values.eyebrow": "Naše hodnoty",
    "about.values.title": "Na čom nám záleží",
    "about.v1.title": "Spoľahlivosť",
    "about.v1.text": "Termíny a povinnosti sú u nás samozrejmosťou — na naše slovo sa môžete spoľahnúť.",
    "about.v2.title": "Diskrétnosť",
    "about.v2.text": "S vašimi údajmi zaobchádzame maximálne dôverne a bezpečne.",
    "about.v3.title": "Odbornosť",
    "about.v3.text": "Priebežne sa vzdelávame a sledujeme zmeny v legislatíve.",
    "about.v4.title": "Partnerstvo",
    "about.v4.text": "Nie sme len dodávateľ — sme partner, ktorému záleží na vašom úspechu.",

    "contact.header.title": "Kontakt",
    "contact.header.subtitle": "Ozvite sa nám — radi vám pomôžeme.",
    "contact.info.title": "Kontaktné údaje",
    "contact.info.lead": "Napíšte nám alebo zavolajte. Odpovieme spravidla do jedného pracovného dňa.",
    "contact.address.title": "Adresa",
    "contact.address.value": "Business Support services, s.r.o.<br>Ulica 000, 811 00 Bratislava<br>Slovenská republika",
    "contact.phone.title": "Telefón",
    "contact.phone.value": "+421 900 000 000",
    "contact.email.title": "E-mail",
    "contact.email.value": "info@bssbratislava.sk",
    "contact.hours.title": "Otváracie hodiny",
    "contact.hours.value": "Pondelok – Piatok: 9:00 – 17:00<br>Víkend: zatvorené",
    "contact.reg.title": "Fakturačné údaje",
    "contact.reg.value": "IČO: 00 000 000 &nbsp;·&nbsp; DIČ: 0000000000<br>IČ DPH: SK0000000000",

    "contact.form.title": "Napíšte nám",
    "contact.form.name": "Meno a priezvisko",
    "contact.form.email": "E-mail",
    "contact.form.phone": "Telefón (nepovinné)",
    "contact.form.subject": "Predmet",
    "contact.form.message": "Vaša správa",
    "contact.form.submit": "Odoslať správu",
    "contact.form.note": "Odoslaním súhlasíte so spracovaním údajov za účelom vybavenia vašej požiadavky.",

    "footer.about": "Účtovné, mzdové a poradenské služby pre malých a stredných podnikateľov v Bratislave a okolí. Na trhu od roku 2006.",
    "footer.nav.title": "Navigácia",
    "footer.services.title": "Služby",
    "footer.rights": "Všetky práva vyhradené.",
    "footer.disclaimer": "Uvedené kontaktné a firemné údaje sú zástupné (placeholder)."
  },

  en: {
    "meta.title.home": "Business Support services, Ltd. — Accounting & Advisory in Bratislava",
    "meta.title.services": "Services — Business Support services, Ltd.",
    "meta.title.about": "About — Business Support services, Ltd.",
    "meta.title.contact": "Contact — Business Support services, Ltd.",

    "brand.tagline": "Accounting & advisory",

    "nav.home": "Home",
    "nav.services": "Services",
    "nav.about": "About",
    "nav.contact": "Contact",
    "nav.cta": "Free consultation",

    "hero.badge": "Your trusted partner since 2006",
    "hero.title": "Your accounting in safe hands",
    "hero.subtitle": "Comprehensive accounting, payroll and advisory services for small and medium-sized businesses. We take care of the numbers so you can focus on your business.",
    "hero.cta1": "Get a quote",
    "hero.cta2": "Our services",

    "home.services.eyebrow": "What we offer",
    "home.services.title": "Services tailored to your business",
    "home.services.lead": "From bookkeeping to strategic advisory — everything under one roof.",
    "home.svc1.title": "Bookkeeping & accounting",
    "home.svc1.text": "Single and double-entry accounting, processed accurately and in line with legislation.",
    "home.svc2.title": "Payroll & HR",
    "home.svc2.text": "Complete payroll administration, contributions, statements and HR paperwork.",
    "home.svc3.title": "Taxes & tax returns",
    "home.svc3.text": "VAT, income tax and all returns filed on time and worry-free.",
    "home.svc4.title": "Business advisory",
    "home.svc4.text": "Advice on cost optimisation, cash flow and growing your business.",
    "home.services.link": "View all services",

    "home.why.eyebrow": "Why Business Support services",
    "home.why.title": "Experience you can trust",
    "home.why.lead": "For nearly two decades we have helped entrepreneurs grow, confident their finances are in order.",
    "home.why1.title": "18+ years in business",
    "home.why1.text": "Continuously supporting entrepreneurs since 2006.",
    "home.why2.title": "Personal approach",
    "home.why2.text": "We give every client our time and tailor-made solutions.",
    "home.why3.title": "Always compliant",
    "home.why3.text": "We follow legislation so you never worry about penalties.",
    "home.why4.title": "Accessible & clear",
    "home.why4.text": "We explain things simply and respond quickly.",

    "stats.years": "years of experience",
    "stats.clients": "satisfied clients",
    "stats.retention": "% client retention",
    "stats.support": "personal approach",

    "cta.title": "Let's talk about your business",
    "cta.text": "Book a free, no-obligation consultation. We'll be glad to propose a tailored solution.",
    "cta.button": "Get in touch",

    "services.header.title": "Our services",
    "services.header.subtitle": "Comprehensive accounting and advisory services for small and medium-sized businesses.",
    "services.intro": "We provide complete care for your company's finances — from day-to-day administration to strategic decisions. Below is an overview of our main services.",

    "services.s1.title": "Bookkeeping & accounting",
    "services.s1.text": "Single and double-entry bookkeeping, processing of source documents, asset records, financial statements and reporting to support your decisions.",
    "services.s2.title": "Payroll & HR",
    "services.s2.text": "Payroll processing, calculation of contributions and taxes, employee registration, annual reconciliation, pay slips and communication with authorities.",
    "services.s3.title": "Taxes & tax returns",
    "services.s3.text": "Preparation of VAT returns, corporate and personal income tax, control and summary statements, and lawful tax optimisation.",
    "services.s4.title": "Economic & business advisory",
    "services.s4.text": "Advice on cost management, cash flow, pricing and planning. We help you make decisions based on real numbers.",
    "services.s5.title": "Company formation & administration",
    "services.s5.text": "Assistance with setting up an Ltd. or sole trader, commercial register changes and administrative support throughout the life of your company.",
    "services.s6.title": "Reporting & controlling",
    "services.s6.text": "Regular, clear statements and performance analyses that give you a clear picture of your company's health.",

    "about.header.title": "About us",
    "about.header.subtitle": "Your stable partner in accounting and advisory since 2006.",
    "about.story.eyebrow": "Our story",
    "about.story.title": "By your side for almost two decades",
    "about.story.p1": "Business Support services, Ltd., based in Bratislava, has operated on the market since 2006. From the very beginning we have specialised in accounting, payroll and advisory services for small and medium-sized businesses.",
    "about.story.p2": "Over the years we have built a loyal client base that values our reliability, personal approach and ability to explain even complex matters simply. We understand that behind every company are real people and their goals.",
    "about.story.p3": "Our mission is to free entrepreneurs from administrative burden and give them the certainty that their finances are handled correctly, on time and in compliance with current legislation.",

    "about.values.eyebrow": "Our values",
    "about.values.title": "What matters to us",
    "about.v1.title": "Reliability",
    "about.v1.text": "Deadlines and obligations are a given — you can count on our word.",
    "about.v2.title": "Discretion",
    "about.v2.text": "We handle your data with the utmost confidentiality and security.",
    "about.v3.title": "Expertise",
    "about.v3.text": "We continually educate ourselves and track legislative changes.",
    "about.v4.title": "Partnership",
    "about.v4.text": "We're not just a supplier — we're a partner who cares about your success.",

    "contact.header.title": "Contact",
    "contact.header.subtitle": "Get in touch — we're happy to help.",
    "contact.info.title": "Contact details",
    "contact.info.lead": "Write or call us. We usually reply within one business day.",
    "contact.address.title": "Address",
    "contact.address.value": "Business Support services, Ltd.<br>Street 000, 811 00 Bratislava<br>Slovak Republic",
    "contact.phone.title": "Phone",
    "contact.phone.value": "+421 900 000 000",
    "contact.email.title": "E-mail",
    "contact.email.value": "info@bssbratislava.sk",
    "contact.hours.title": "Opening hours",
    "contact.hours.value": "Monday – Friday: 9:00 – 17:00<br>Weekend: closed",
    "contact.reg.title": "Company details",
    "contact.reg.value": "Reg. No.: 00 000 000 &nbsp;·&nbsp; Tax ID: 0000000000<br>VAT ID: SK0000000000",

    "contact.form.title": "Send us a message",
    "contact.form.name": "Full name",
    "contact.form.email": "E-mail",
    "contact.form.phone": "Phone (optional)",
    "contact.form.subject": "Subject",
    "contact.form.message": "Your message",
    "contact.form.submit": "Send message",
    "contact.form.note": "By submitting you agree to the processing of your data in order to handle your request.",

    "footer.about": "Accounting, payroll and advisory services for small and medium-sized businesses in Bratislava and the surrounding region. On the market since 2006.",
    "footer.nav.title": "Navigation",
    "footer.services.title": "Services",
    "footer.rights": "All rights reserved.",
    "footer.disclaimer": "The contact and company details shown are placeholders."
  }
};

function applyLang(lang) {
  const dict = I18N[lang] || I18N.sk;

  // textContent (podpora HTML cez data-i18n-html)
  document.querySelectorAll("[data-i18n]").forEach(function (el) {
    const key = el.getAttribute("data-i18n");
    if (dict[key] != null) el.textContent = dict[key];
  });
  document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
    const key = el.getAttribute("data-i18n-html");
    if (dict[key] != null) el.innerHTML = dict[key];
  });
  // placeholdery
  document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
    const key = el.getAttribute("data-i18n-placeholder");
    if (dict[key] != null) el.setAttribute("placeholder", dict[key]);
  });
  // titulok stránky
  const titleEl = document.querySelector("[data-i18n-title]");
  if (titleEl) {
    const key = titleEl.getAttribute("data-i18n-title");
    if (dict[key] != null) document.title = dict[key];
  }

  document.documentElement.setAttribute("lang", lang);

  // stav tlačidiel prepínača
  document.querySelectorAll(".lang-toggle button").forEach(function (btn) {
    btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
  });

  try { localStorage.setItem("bss-lang", lang); } catch (e) {}
}

function initI18n() {
  var saved = "sk";
  try { saved = localStorage.getItem("bss-lang") || "sk"; } catch (e) {}
  applyLang(saved);

  document.querySelectorAll(".lang-toggle button").forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyLang(btn.getAttribute("data-lang"));
    });
  });
}

document.addEventListener("DOMContentLoaded", initI18n);
