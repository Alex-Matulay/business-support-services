# Business Support services, s.r.o. — webová stránka

Dvojjazyčná (SK/EN) prezentačná webová stránka pre **Business Support services, s.r.o.**,
účtovnú a poradenskú spoločnosť so sídlom v Bratislave, pôsobiacu od roku 2006.

🌐 **Live:** https://alex-matulay.github.io/business-support-services/

## O projekte

Statický web bez build kroku — čisté **HTML + CSS + vanilla JavaScript**. Vhodný na
bezplatný hosting cez GitHub Pages.

### Vlastnosti
- 📄 Viacstránková štruktúra: **Domov, Služby, O nás, Kontakt**
- 🌍 Prepínač jazyka **SK / EN** (voľba sa ukladá do `localStorage`)
- 📱 Plne responzívny dizajn (mobilné menu)
- 🎨 Profesionálny modrý firemný štýl
- ⚡ Bez závislostí a bez zostavovania — stačí otvoriť `index.html`

## Štruktúra

```
├── index.html        # Domov
├── sluzby.html       # Služby
├── o-nas.html        # O nás
├── kontakt.html      # Kontakt (formulár + mapa)
├── assets/
│   ├── style.css     # dizajn systém
│   ├── main.js       # menu, rok, aktívny odkaz, formulár
│   └── i18n.js       # slovník SK/EN + prepínač
└── .nojekyll         # vypnutie Jekyll spracovania na GitHub Pages
```

## Lokálne spustenie

Otvorte `index.html` v prehliadači, alebo spustite jednoduchý server:

```bash
python -m http.server 8000
# potom otvorte http://localhost:8000
```

## ✏️ Čo treba doplniť (placeholdery)

Kontaktné a firemné údaje sú momentálne **zástupné**. Upravte ich v `assets/i18n.js`
(kľúče `contact.*`) a prípadne v pätičkách:

- Adresa, telefón, e-mail, otváracie hodiny
- **IČO / DIČ / IČ DPH**
- Mapa v `kontakt.html` (`iframe` — nahradiť reálnou adresou)
- Kontaktný formulár je momentálne demo — prepojte službu ako
  [Formspree](https://formspree.io/) alebo nastavte `mailto:` v `assets/main.js`
- Voliteľne: nahradiť textové logo `BS` reálnym logom

## Licencia

Súkromný projekt spoločnosti Business Support services, s.r.o.
