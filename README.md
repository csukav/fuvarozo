# Dunafreight Logistics Landing Page

Modern, reszponzív bemutatkozó oldal Next.js 16 és Tailwind CSS 4 stackre építve. A felület kifejezetten fuvarozó vállalkozásoknak készült magyar tartalommal, fókuszban az átlátható szolgáltatás bemutatással és a mobilbarát élménnyel.

## Fő funkciók
- **Hero & CTA**: letisztult bevezető rész kettős CTA-val és fő relációkat bemutató kártyával.
- **Szolgáltatás és flotta blokkok**: adatvezérelt kártyák, amelyek könnyen bővíthetők.
- **Visszajelzések + folyamati roadmap**: bizalomépítő szekciók magyar ügyfélidézetekkel.
- **Egyedi vizuális identitás**: Space Grotesk + IBM Plex Mono betűkészlet, sötét navy + borostyán paletta, fluid háttér animációk nélkül.
- **Teljes reszponzivitás**: mobil első grid-ek, rugalmas tipográfia és gombméretek.

## Fejlesztés
```bash
npm install      # első alkalommal
npm run dev      # fejlesztői szerver
# http://localhost:3000 címen éred el az oldalt
```

### Build & futtatás éles környezetben
```bash
npm run build
npm run start
```

## Főbb fájlok
- `src/app/page.tsx` – szekciókra bontott landing page tartalom.
- `src/app/layout.tsx` – globális meta adatok és betűkészletek.
- `src/app/globals.css` – Tailwind 4 alapok, háttérgradiensek és alapszínek.

## Hasznos tippek
- Tartalmi blokkok a fájl tetején található tömbökben módosíthatók.
- A CTA szekcióban lévő telefonszám és e-mail cím könnyen cserélhető.
- Ha további oldalakat szeretnél, hozz létre új mappát a `src/app` alatt az útvonalnak megfelelően.

## Telepítés
A projekt bármely Node.js 18+ környezetben futtatható. A Next.js alkalmazásokhoz a Vercel, Netlify vagy Docker alapú hosztolás ajánlott – build után a `npm run start` parancs szolgálja ki a statikus + SSR tartalmat.
