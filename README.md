# Turappen

Studentprosjekt i APP2000 ved USN: en turplattform med hytteoversikt,
hyttedetaljer og handlekurv.

## Funksjonalitet

- Hente og vise hytter fra MySQL-databasen
- Se detaljer for hver hytte
- Velge ankomst- og avreisedato og beregne pris
- Legge bestillinger i handlekurven og fjerne dem
- Opprette, hente, oppdatere og slette hytter via REST API-et

## Teknologi
Frontend:
- React, React Router og Vite
- Node.js, Express og MySQL
- Fetch API
- CSS
Backend:
- Node.js
- Express
- MySQL
- MySQL2
- dotenv
- CORS

## Kom i gang

### Forutsetninger
Følgende må være innstallert:

-Node.js og npm
-MySQL server
-MySQL Workbench eller et annet verktøy for å administrere databasen

### Klargjør databasen



2. Klargjør databasen

Kjør SQL-skriptet tjener/database/database.sql i MySQL for å opprette databasen hytteutleie, tabellen hytter og legge inn eksempelhyttene.

Skriptet kjøres én gang ved førstegangsoppsett.

Opprett deretter en lokal databasebruker med nødvendige rettigheter. Dette gjøres fra en MySQL-konto med administratorrettigheter.
_______________________________________
CREATE USER 'hytte_user'@'localhost'
IDENTIFIED BY 'DITT_PASSORD';

GRANT SELECT, INSERT, UPDATE, DELETE
ON hytteutleie.*
TO 'hytte_user'@'localhost';
________________________________
Erstatt DITT_PASSORD med et selvvalgt passord.

### 2. Konfigurer og start backend

Kopier tjener/.env.example til tjener/.env, og fyll inn innstillingene for din lokale MySQL-installasjon
___________________________________
DB_HOST=localhost
DB_PORT=3306
DB_USER=hytte_user
DB_PASSWORD=DITT_PASSORD
DB_NAME=hytteutleie
______________________________
.env inneholder lokale tilkoblingsopplysninger og skal ikke lastes opp til GitHub. .env.example fungerer som en mal.
Backend: 
Åpne terminal i prosjektets hovedmappe: 
cd tjener
npm ci
npm start

API-et kjører på `http://localhost:3030`.

Under utvikling kan serveren alternativt startes med:

node --watch server.js


### 3. Start frontend

Åpne en ny terminal i prosjektets hovedmappe
____________
cd klient
npm ci
npm run dev
______________

Åpne adressen Vite viser i terminalen, vanligvis http://localhost:5173.

Frontendens API-klient forventer backend på http://localhost:3030. Begge serverne må derfor kjøre samtidig.

Dersom PowerShell blokkerer npm-kommandoer i Windows, kan npm.cmd brukes i stedet for npm.

## Prosjektstruktur

App-Arbeidskrav-2/
├── klient/
│   ├── public/
│   │   └── Bilder/
│   ├── src/
│   │   ├── components/
│   │   │   ├── layout/
│   │   │   │   ├── Header.jsx
│   │   │   │   ├── Navbar.jsx
│   │   │   │   ├── Sidebar.jsx
│   │   │   │   └── Footer.jsx
│   │   │   ├── Handlekurv.jsx
│   │   │   ├── HandlekurvLenke.jsx
│   │   │   ├── Hyttedetaljer.jsx
│   │   │   └── HytteListe.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── styles/
│   │   │   └── style.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── package-lock.json
├── tjener/
│   ├── database/
│   │   ├── db.js
│   │   └── database.sql
│   ├── routes/
│   │   └── hytter.js
│   ├── tests/
│   │   └── test.http
│   ├── .env.example
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
├── dokumentasjon/
├── .gitignore
└── README.md
## Arkitektur

Applikasjonen er bygget opp med tre separate lag:
_______________________
React (frontend)
       ↕ HTTP / JSON
Express (backend)
       ↕ SQL / MySQL2
MySQL (database)
________________________

*main.jsx monterer React-applikasjonen.

*App.jsx håndterer felles state, hyttedata, handlekurv og ruting.

*components/ inneholder brukergrensesnittets komponenter.

*components/layout/ inneholder layoutkomponentene.

*services/api.js håndterer kommunikasjonen med REST API-et.

*server.js konfigurerer og starter Express-tjeneren.

*routes/hytter.js håndterer CRUD-operasjoner, validering og feilhåndtering.

*database/db.js håndterer databaseforbindelsen gjennom en connection pool.

*database/database.sql inneholder SQL-skriptet for databaseoppsett.

*Frontend kommuniserer med backend gjennom REST API-et og har ikke direkte tilgang til databasen.

## REST-endepunkter

Metode  |  Endepunkt   |   Beskrivelse
GET           /          Kontrollerer at tjeneren fungerer
GET       /hytter        Hent alle hytter
GET       /hytter/:id    Hent en hytte
POST      /hytter        Opprett en hytte
PUT       /hytter/:id    Oppdater en hytte
DELETE    /hytter/:id    Slett en hytte

## Testing

REST API-et kan testes med utvidelsen REST Client i VS Code.

Installer REST Client.

Start MySQL og Express-tjeneren.

Åpne tjener/tests/test.http.

Bruk Send Request for å teste de ulike CRUD-operasjonene.

Endringer som gjøres gjennom REST API-et, lagres i MySQL-databasen og vises i React-applikasjonen når hyttedataene hentes på nytt.

## Om prosjektet

Prosjektet er utviklet som en del av arbeidskravene i APP2000 ved Universitetet i Sørøst-Norge (USN).

