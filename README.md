# Craftly – Unbox a new hobby

Website voor Craftly, gebouwd met React + Vite.

## Starten

Je hebt [Node.js](https://nodejs.org) (versie 20 of hoger) nodig.

```bash
npm install      # eenmalig: pakketten installeren
npm run dev      # lokale ontwikkelserver op http://localhost:5173
npm run build    # productieversie in de map dist/
npm run preview  # productieversie lokaal bekijken
```

## Online zetten op Vercel

Het project is klaar voor Vercel (instellingen staan in `vercel.json`).

**Via GitHub (aanbevolen):**
1. Zet deze map in een GitHub-repository.
2. Ga naar [vercel.com/new](https://vercel.com/new) en importeer de repository.
3. Vercel herkent Vite automatisch. Klik op **Deploy**.
   Elke push naar `main` zet daarna automatisch een nieuwe versie online.

**Via de terminal:**
```bash
npm i -g vercel
vercel          # voorbeeldversie
vercel --prod   # live zetten
```

## Structuur

- `src/data.js` – alle inhoud: boxen, prijs, team en FAQ. Pas teksten hier aan.
- `src/components/Sections.jsx` – de secties van de pagina (header, hero, boxen, abonnement, ...)
- `src/components/BoxArt.jsx` – de illustraties per hobbybox
- `src/index.css` – alle styling en kleuren (variabelen bovenaan)

## Nog te doen

- Afrekenen koppelen aan een betaalsysteem (bv. Shopify, Mollie of Stripe)
- Nieuwsbriefformulier koppelen aan een mailingdienst
- Echte links naar Instagram en TikTok in de footer
- Productfoto's toevoegen zodra de boxen klaar zijn
