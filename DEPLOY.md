# Deploy auf den Server (fedora)

Anleitung für Claude und für mich. In ein Projekt kopieren und in der `CLAUDE.md` darauf verweisen:
`Für Deployment siehe DEPLOY.md`.

## Überblick

- Server: `leon@fedora` (über Tailscale), öffentlich unter `https://fedora.latxa-stairs.ts.net/`
- Jedes Projekt liegt auf dem Server in `~/server/projects/<name>/`:
  - `public/`: statische Dateien, erreichbar unter `/<name>/`
  - `backend/`: optional, läuft als Dienst und ist unter `/<name>/api` erreichbar
  - `project.conf`: optional, z.B. `BACKEND_CMD="node server.js"`
  - `deploy.sh`: optional, läuft auf dem Server vor dem Ausrollen
- Hochladen und ausrollen erledigt das Mac-Skript `server-deploy` (liegt in `~/bin`).
- Der Projektname ist zugleich der URL-Pfad. Erlaubt sind nur Buchstaben, Zahlen, `-` und `_`.

## Einmalige Einrichtung auf dem Mac

Nur nötig, wenn `ssh leon@fedora true` nicht ohne Passwort funktioniert oder `server-deploy` fehlt.

```bash
ssh-keygen -t ed25519                 # nur falls ~/.ssh/id_ed25519 fehlt
ssh-copy-id leon@fedora
mkdir -p ~/bin && scp leon@fedora:server/mac/server-deploy ~/bin/ && chmod +x ~/bin/server-deploy
grep -q 'HOME/bin' ~/.zshrc || echo 'export PATH="$HOME/bin:$PATH"' >> ~/.zshrc
```

## React/Vite-Projekt (nur Frontend)

Im folgenden Text steht `NAME` für den Projektnamen, z.B. `calcly`.

### 1. Einmalig im Projekt einrichten

Die App läuft unter einem Unterpfad, nicht auf der Domain-Wurzel. Deshalb in der `vite.config.js` bzw. `vite.config.ts`:

```js
export default defineConfig({
  base: '/NAME/',
  plugins: [react()],
})
```

Falls das Projekt React Router benutzt:

```jsx
<BrowserRouter basename={import.meta.env.BASE_URL}>
```

Weitere Regeln:
- Links und Bilder nicht mit absolutem `/...` schreiben. Stattdessen `import.meta.env.BASE_URL` benutzen oder die Dateien per `import` einbinden.
- `fetch('/api/...')` geht nicht. Richtig ist `fetch(import.meta.env.BASE_URL + 'api/...')`.

### 2. Deployen

```bash
npm run build
server-deploy NAME ./dist
```

Alternativ: `cd dist && server-deploy`. Der Name wird dann aus dem übergeordneten Ordner genommen.

Beim **ersten** Deploy eines neuen Projekts fragt der Server einmal nach dem sudo-Passwort, um die Route anzulegen. Claude kann das nicht eingeben. In dem Fall soll Claude mich bitten, den Befehl selbst mit `! server-deploy NAME ./dist` auszuführen. Spätere Deploys brauchen kein Passwort.

### 3. Prüfen

```bash
curl -s -o /dev/null -w '%{http_code}\n' https://fedora.latxa-stairs.ts.net/NAME/
curl -s https://fedora.latxa-stairs.ts.net/NAME/ | grep -o '/NAME/assets/[^"]*' | head -3
```

Erwartet: `200`, und die Asset-Pfade beginnen mit `/NAME/assets/`.

## Projekt mit Backend

So muss der Projektordner auf dem Mac aussehen, damit er 1:1 hochgeladen wird:

```
NAME/
  public/          fertiges Frontend (oder in deploy.sh bauen)
  backend/         z.B. server.js, package.json
  project.conf     BACKEND_CMD="node server.js"
  deploy.sh        z.B. (cd backend && npm ci --omit=dev)
  .deployignore    optional, rsync-Muster, die nicht hochgeladen werden
```

Regeln fürs Backend:
- Es muss auf `process.env.PORT` und `process.env.HOST` lauschen, z.B. `app.listen(process.env.PORT, process.env.HOST)`. Den Port vergibt der Server automatisch.
- Die Routen ohne Präfix schreiben, also `/login` statt `/NAME/api/login`. Tailscale entfernt `/NAME/api` vor der Weiterleitung.
- Geheimnisse gehören in `backend/.env` **auf dem Server**. `.env` wird nie hochgeladen.
- `node_modules` wird nicht hochgeladen. Deshalb muss `deploy.sh` die Abhängigkeiten installieren (`npm ci --omit=dev`).

Deployen aus dem Projektordner:

```bash
server-deploy NAME
```

Achtung: Beim Hochladen wird der Projektordner auf dem Server gespiegelt. Was nur auf dem Server liegt, wird gelöscht. Ausnahmen sind `.env`, `node_modules` und alles aus `.deployignore`. Ordner mit Uploads oder Daten, die die App selbst schreibt, müssen deshalb in die `.deployignore`.

## Nützliche Befehle auf dem Server

```bash
ssh leon@fedora '~/server/deploy status'          # alle Projekte, URLs, Ports, Dienste
ssh leon@fedora '~/server/deploy restart NAME'    # Backend neu starten
ssh leon@fedora 'journalctl --user -u project@NAME -n 50 --no-pager'   # Logs
```

## Fehlersuche

| Problem | Ursache / Lösung |
|---|---|
| Weiße Seite, im Browser 404 auf `/assets/...` | `base: '/NAME/'` fehlt in der Vite-Config, neu bauen |
| Seite lädt, aber Unterseiten zeigen nach einem Reload 404 | Normal bei statischem Hosting. HashRouter benutzen oder nur über die Startseite navigieren |
| `/NAME/` gibt 404, obwohl hochgeladen | Route fehlt: einmal `! server-deploy NAME ./dist` selbst ausführen (sudo) |
| API gibt 502 | Backend läuft nicht. Logs ansehen (siehe oben); lauscht es auf `PORT`/`HOST`? |
| `Permission denied (publickey)` | SSH-Schlüssel fehlt, siehe „Einmalige Einrichtung“ |
| `sudo: a terminal is required` | Claude kann kein sudo. Ich muss den Befehl selbst ausführen |