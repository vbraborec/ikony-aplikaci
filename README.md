# Ikony aplikací

Ikony zástupců na ploše telefonu a tabletu pro webové aplikace Denního centra Mateřídouška, z.ú.
Telefon si ikonu stahuje z veřejné adresy, proto jsou tady. Repo obsahuje jen obrázky, žádný kód ani data aplikací.

Adresa obrázku: `https://vbraborec.github.io/ikony-aplikaci/<název>.png` (PNG 512 × 512 px).

Ikony jsou vlastní kresba (bílý piktogram na barevném čtverci). Po změně obrázku je potřeba zástupce na ploše smazat
a přidat znovu, telefon si starou ikonu pamatuje.

## Úprava nebo nová ikona

Zdroj je ve složce `zdroj`: `kresli.js` (piktogramy a barvy, výstupem SVG a náhled) a `render.sh` (PNG 512 px přes
headless Chrome; cesty v něm jsou z počítače, kde ikony vznikly, upravit podle sebe).

```
node zdroj/kresli.js <složka pro svg>
bash zdroj/render.sh
```

Hotové PNG nahrát sem pod názvem projektu (`<projekt>.png`). Adresa v aplikacích i v registru projektů zůstává stejná.
