# calcly

Eine React-Web-App zum Üben alter Realschul-Matheprüfungen. Auf der Startseite wählt man einen Jahrgang aus und bearbeitet die Prüfung als Quiz – ohne Login.

> **Status:** Das Projekt steht noch ganz am Anfang. Aktuell gibt es nur das Grundgerüst (React + Vite + TypeScript + Tailwind CSS). Die Features unten sind geplant.

## Geplante Features

- [ ] Übersicht aller Prüfungsjahrgänge
- [ ] Suche nach Jahr oder Thema
- [ ] Quiz pro Jahrgang mit Auswertung
- [ ] Lösungswege Schritt für Schritt
- [ ] Original-PDFs zum Ansehen und Herunterladen
- [ ] Dark Mode und Light Mode
- [ ] Responsive für Handy und Desktop

## Tech Stack

- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/)

## Voraussetzungen

- [Node.js](https://nodejs.org/) (LTS-Version)
- npm

## Installation

```bash
git clone https://github.com/leonhr03/calcly.git
cd calcly
npm install
```

## Entwicklung starten

```bash
npm run dev
```

Die App läuft dann unter [http://localhost:5173](http://localhost:5173).

## Scripts

| Befehl | Beschreibung |
|---|---|
| `npm run dev` | Startet den Entwicklungsserver |
| `npm run build` | Prüft die Typen (`tsc -b`) und erstellt die Produktionsversion im Ordner `dist/` |
| `npm run preview` | Zeigt die gebaute Version lokal an |

## Projektstruktur

```text
.
├── public/                 # Statische Dateien (werden 1:1 ausgeliefert)
├── src/
│   ├── assets/
│   │   ├── icons/          # Icons
│   │   └── images/         # Bilder
│   ├── components/
│   │   └── Header.tsx      # Kopfzeile mit Logo und Navigation
│   ├── pages/
│   │   └── Home.tsx        # Startseite
│   ├── App.tsx             # Layout (Header + Seite)
│   ├── index.css           # Tailwind-Import und Theme
│   └── main.tsx            # Einstiegspunkt
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## Build

```bash
npm run build
```

Die fertigen Dateien liegen danach im Ordner `dist/` und können auf jedem statischen Webserver gehostet werden.

## Mitmachen

1. Repository forken
2. Neuen Branch erstellen: `git checkout -b feature/mein-feature`
3. Änderungen committen: `git commit -m "Neues Feature hinzugefügt"`
4. Branch pushen: `git push origin feature/mein-feature`
5. Pull Request öffnen
