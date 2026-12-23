# Svatební web Simona + Antonie

Statický web, žádný build. `index.html` je rozcestník čtyřiceti návrhů, každý návrh má svoji složku.

## Až bude vybráno
Obsah `index.html` nahraďte přesměrováním na vybraný návrh, například:

    <!doctype html><meta charset="utf-8"><title>Simona + Antonie</title>
    <meta http-equiv="refresh" content="0; url=1-hvezdy/">

Ostatní složky s návrhy pak můžete smazat. Složka `assets` musí zůstat.

## Formulář
`assets/formular.js` posílá odpovědi do Supabase, tabulka `rsvp_simona_antonie`. Klíč v souboru je veřejný a dovoluje jen přidat odpověď.

## Vlastní doména
Settings → Pages → Custom domain. Cesty v souborech jsou relativní, nic se nemění.

## Mapa
Mapa je kreslená z dat OpenStreetMap (licence ODbL), odkaz na autory pod ní musí zůstat.
