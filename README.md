# Smoothiet

Sarjakuvamainen web-sovellus (PWA) kokeiltujen smoothiereseptien tallentamiseen. Tehty erityisesti iPhone Duon sisänäytölle: leveällä näytöllä reseptilista ja resepti näkyvät rinnakkain, kapealla yksi näkymä kerrallaan.

- Ainekset valitaan kuvista: hedelmät, marjat, vihannekset ja yrtit, nesteet ja lisät
- Määrä ja yksikkö jokaiselle ainekselle, jäillä tai ilman
- 1–5 tähden arvosana, lista parhaat tai uusimmat ensin, suodatus aineksen mukaan
- Omat ainekset (muoto + väri) ja omat kategoriat
- Lasin väri sekoittuu valittujen ainesten mukaan
- Tiedot tallentuvat laitteelle; varmuuskopio tiedostoon ja takaisin
- Toimii myös ilman verkkoyhteyttä

## Käyttöönotto iPhonessa

1. Ota GitHub Pages käyttöön: repo → Settings → Pages → Source: *Deploy from a branch*, branch `main`, kansio `/ (root)`.
2. Avaa Safarissa `https://petedepistole.github.io/smoothiet/`.
3. Jaa-painike → *Lisää Koti-valikkoon*.

Ei build-vaihetta: pelkät staattiset tiedostot (`index.html`, `app.js`, `art.js`, `data.js`, `styles.css`, `sw.js`).
