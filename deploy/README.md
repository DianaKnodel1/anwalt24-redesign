# Beide Seiten auf Ihrem eigenen Server

Diese Dateien richten **anwalt24** und **My Immo2Immo** auf einem Server ein,
jede Seite unter ihrer eigenen Domain, mit HTTPS.

**Ihr Hosting-Ziel: ein eigener Ubuntu-VPS.** Beide Websites laufen dort
als getrennte Docker-Dienste; Caddy ordnet jede Domain der passenden Website zu.

---

## 1. Was Sie vorher brauchen

| Was | Woher |
| --- | --- |
| Ein Ubuntu-VPS, SSH-Zugang mit sudo oder root, öffentliche IP-Adresse | Ihr VPS-Anbieter |
| Zwei Domain-Adressen: `der-anwalt24.com` für anwalt24, `neueszuhause24.com` für My Immo2Immo | laut Nutzer bereits vorhanden |
| Der Code beider Projekte als Git-Repository | Lovable: **Project settings → Git → Git sync** (GitHub, GitLab oder Bitbucket). Alternativ auf dem Bezahlplan: **Code-Editor → Download codebase** |
| Docker auf dem Server | Schritt 2 |

**DNS:** Jeder Domainname braucht einen **A-Eintrag** auf die IP-Adresse Ihres
Servers (**190.97.165.55**), dazu einen **A-Eintrag für `www`**. Ohne diese Einträge kann Caddy kein
HTTPS-Zertifikat holen.

Die Einträge macht man dort, wo die **Nameserver** der Domain stehen – das ist
nicht immer der Händler, bei dem man gekauft hat:

| Domain | Gekauft bei | DNS tragen Sie ein bei |
| --- | --- | --- |
| `der-anwalt24.com` | Dynadot | **Cloudflare** (Nameserver `clyde.ns.cloudflare.com`, `dell.ns.cloudflare.com`) |
| `neueszuhause24.com` | gerade gekauft; Anbieter noch zu prüfen | Beim aktuellen DNS-Anbieter; bei Kauf über Lovable in den Domain-Einstellungen |

**Bei Cloudflare-DNS:** Vor dem Start die aktuellen Einträge prüfen. Für die
erste Einrichtung empfehlen wir einen direkten Weg zum eigenen Server:

- **Einfach:** In Cloudflare den A-Eintrag auf Ihre Server-IP setzen und
  **DNS only** (graue Wolke) wählen. Caddy holt das Zertifikat dann selbst.
- **Cloudflare später einschalten:** Erst Caddys HTTPS-Zertifikat bei grauer
  Wolke ausstellen lassen und HTTPS testen. Danach kann die orange Wolke mit
  **SSL/TLS → Overview → Full (strict)** eingeschaltet werden. Ein spezielles
  Cloudflare-Zertifikat ist dafür nicht erforderlich.

Bei `neueszuhause24.com` je ein A-Eintrag für `@` und `www` auf `190.97.165.55`
setzen. Alte A-Einträge für diese Namen ersetzen; AAAA-Einträge nur behalten,
wenn sie ebenfalls diesen VPS erreichen. Andere Einträge, etwa für E-Mail,
unverändert lassen. `neueszuhause24.de` gehört nicht Ihnen und wird nicht verwendet.

Bei einem Kauf über Lovable: Domain-Einstellungen → Advanced → DNS records.
Die Website soll auf den eigenen VPS zeigen, nicht mit dem Lovable-Hosting
verbunden werden. Falls die Domain bereits verbunden wurde, vor DNS-Änderungen
die angezeigte Verbindung und DNS-Verwaltung prüfen.

---

## 2. Was wo läuft

- **anwalt24**: keine Datenbank, kein Login. Diese Seite läuft vollständig
  auf Ihrem Server, ohne jede Verbindung zu Lovable.
- **My Immo2Immo**: hat eine Datenbank (Objekte, Anfragen, Zugänge). Die
  App läuft auf Ihrem Server, die Datenbank aber zuerst **weiter bei Lovable**,
  solange Sie die Adresse in `.env` nicht ändern. Das funktioniert und ist der
  schnellste Weg. Wie Sie die Datenbank komplett auf Ihren Server holen,
  steht in Schritt 7.

---

## 3. Server vorbereiten

Die Befehle setzen eine root-Sitzung voraus. Wenn Ihr Anbieter einen normalen
SSH-Benutzer eingerichtet hat, melden Sie sich damit an und wechseln mit
`sudo -i` zu root. Vor Systemupdates einen VPS-Snapshot erstellen.

```bash
ssh root@190.97.165.55
apt update && apt full-upgrade -y
apt install -y git curl
curl -fsSL https://get.docker.com | sh
```

In der Firewall des VPS-Anbieters müssen TCP-Port **80** und **443** erreichbar
sein; den SSH-Port für Ihren Zugang ebenfalls offen lassen. Falls Ubuntu UFW
bereits aktiv ist, dort zusätzlich HTTP und HTTPS erlauben:

```bash
ufw status
# Nur bei aktiver UFW:
ufw allow 80/tcp
ufw allow 443/tcp
```

Die Website-Dienste bleiben hinter Caddy; Port 3000/3001 nicht öffentlich öffnen.

---

## 4. Code und Deploy-Dateien ablegen

Am einfachsten: beide Repositorys auf GitHub auf **public** stellen. Dann braucht
`git clone` weder Passwort noch Token. Die Schlüssel stehen nicht im Code,
sondern nur in `/opt/apps/.env` auf dem Server – ein öffentliches Repository
gibt sie also nicht her. Prüfen Sie vor dem Öffentlichen Stellen in My Immo2Immo,
dass dort keine Schlüssel-Datei (z. B. `.env` mit gefüllten Werten) mit hochgeladen wurde.

```bash
mkdir -p /opt/apps && cd /opt/apps
git clone https://github.com/ICH/anwalt24.git
git clone https://github.com/ICH/immo2immo.git

# Das Deploy-Paket liegt im anwalt24-Repository.
# Immo2Immo braucht dasselbe deploy/Dockerfile:
cp -r anwalt24/deploy immo2immo/deploy

# Build-Dateien (Dockerfile) und die Startdateien (compose, Caddyfile) getrennt halten:
cp anwalt24/deploy/docker-compose.yml /opt/apps/docker-compose.yml
cp anwalt24/deploy/Caddyfile          /opt/apps/Caddyfile
cp anwalt24/deploy/.env.example       /opt/apps/.env
```

Ergebnis auf dem Server:

```text
/opt/apps/docker-compose.yml
/opt/apps/Caddyfile
/opt/apps/.env
/opt/apps/anwalt24/     (mit deploy/Dockerfile)
/opt/apps/immo2immo/    (mit deploy/Dockerfile)
```

---

## 5. `.env` und `Caddyfile` ausfüllen

`/opt/apps/.env` – Werte aus dem Immo2Immo-Projekt (Lovable →
**Project settings → General**, oder die `.env` im heruntergeladenen Code):

```text
IMMO_VITE_SUPABASE_URL=https://...
IMMO_VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
IMMO_SUPABASE_URL=https://...
IMMO_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
IMMO_SUPABASE_SERVICE_ROLE_KEY=
```

`/opt/apps/Caddyfile` – die beiden Domainnamen stehen schon drin
(`der-anwalt24.com`, `neueszuhause24.com`). Prüfen Sie nur die Absender-Adresse
für die Zertifikate: `email admin@der-anwalt24.com`.

```bash
chmod 600 /opt/apps/.env
```

---

## 6. Starten

```bash
cd /opt/apps
docker compose up -d --build
```

Das baut beide Seiten (ca. 2–5 Minuten) und startet sie. Caddy holt das
HTTPS-Zertifikat automatisch, sobald die Domain-Adresse auf diesen Server zeigt.

```bash
docker compose ps          # beide Dienste müssen "running" zeigen
docker compose logs -f     # Fehler ansehen, mit Strg+C beenden
```

**Wichtig:** Der Bau für den eigenen Server muss **auf dem Server** laufen.
In der Lovable-Vorschau wird die Ziel-Einstellung ignoriert und für das
Lovable-Hosting gebaut.

**Ältere virtuelle CPUs:** Die VPS-Einrichtung verwendet npm statt Bun, weil
Bun SSE4.2 voraussetzt. npm installiert nach `package.json`, nicht nach
`bun.lock`; die auf Lovable verwendete Sperrdatei bleibt unverändert. Ob alle
übrigen Werkzeuge auf dem konkreten VPS laufen, zeigt erst der erfolgreiche Bau.
Der Docker-Bau aktualisiert npm zuvor auf Version 11, um den bekannten
`edgesOut`-Fehler bei der Auflösung von Abhängigkeiten mit npm 10 zu vermeiden.

---

## 7. Immo2Immo-Datenbank auf Ihren Server holen (optional)

**Weg A – Datenbank bleibt bei Lovable** (Standard aus Schritt 5): nichts zu tun,
die App fragt von Ihrem Server aus die Lovable-Datenbank ab.

**Weg B – eigene Datenbank:**

1. In Lovable: **More → Database → Manage → Settings → Export project data →
   Export → Start export**, fertige Datei unter **More → Storage** herunterladen.
   Das ist ein PostgreSQL-`.backup`-Archiv (kein SQL-Datei-Import).
2. Auf Ihrem Server eine PostgreSQL-Datenbank installieren (oder ein eigenes
   Supabase-Setup) und das Archiv einspielen:
   ```bash
   pg_restore --username=postgres --dbname=immo2immo exportdatei.backup
   ```
   Die Tabellenstruktur liegt zusätzlich im Repository unter
   `drizzle/migrations/` (Dateien in der Nummerierung ausführen).
3. In `/opt/apps/.env` die vier Immo2Immo-Werte auf die neue Adresse und die
   neuen Schlüssel setzen, dann neu bauen:
   ```bash
   docker compose up -d --build immo2immo
   ```
4. Zugangsdaten (E-Mail-Login) und hochgeladene Dateien: die Nutzerkonten
   stecken im Export, **die Dateien aus dem Speicher nicht** – die müssen Sie
   aus **More → Storage** einzeln herunterladen und in die neue Datenbank
   hochladen.
5. Erst danach den Lovable-Hintergrund abschalten.

---

## 8. Ohne Docker (Alternative)

```bash
# Node.js 22 installieren
curl -fsSL https://deb.nodesource.com/setup_22.x | bash -
apt install -y nodejs

# npm 10 kann bei der Installation mit einem edgesOut-Fehler abbrechen.
npm install --global npm@11 --no-audit --no-fund

# Bauen (im jeweiligen Projektordner)
cd /opt/apps/anwalt24
npm install --include=optional --no-audit --no-fund
NITRO_PRESET=node-server npm run build

cd /opt/apps/immo2immo
npm install --include=optional --no-audit --no-fund
NITRO_PRESET=node-server npm run build
```

Dann die beiden Einträge aus `deploy/systemd/` nach
`/etc/systemd/system/` kopieren (Immo2Immo läuft dort auf Port 3001),
`sudo systemctl daemon-reload` und `sudo systemctl enable --now anwalt24 immo2immo`
ausführen. Als HTTPS-Vermittler Caddy auf dem Server installieren und
`deploy/Caddyfile` anpassen, wobei `anwalt24:3000` durch `127.0.0.1:3000` und
`immo2immo:3000` durch `127.0.0.1:3001` ersetzt wird.

---

## 9. Prüfen

- `https://der-anwalt24.com` – Startseite, Menü, Gesetze, Urteile,
  Rechtswörterbuch, Fachartikel, Anwaltssuche, Kartensuche, Suche
- `https://neueszuhause24.com` – Objekte, Einzelobjekt, Kontaktformular
  (Absendung testen), Impressum, Datenschutz
- Eine Unterseite direkt aufrufen und neu laden (zeigt, dass die Weiterleitung
  der Adressen stimmt)
- `docker compose logs --since=10m` – keine Fehler

---

## 10. Änderungen später einspielen

```bash
cd /opt/apps/anwalt24  && git pull && cd /opt/apps && docker compose up -d --build anwalt24
cd /opt/apps/immo2immo && git pull && cd /opt/apps && docker compose up -d --build immo2immo
```

Ohne Docker: `git pull`, dann `NITRO_PRESET=node-server npm run build` im
Projektordner und `sudo systemctl restart anwalt24` (bzw. `immo2immo`).
