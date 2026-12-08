# TODO-App: Beispiel zur Vorlesung

Dieses Beispiel bezieht sich auf den VS1-Vorlesungstermin „Web-Entwicklung mit Ajax & Co“ in der Fassung ab Winter 2026/2027 und erweitert das Beispiel „TODO-App mit Ajax".

## Von den Folien zum Beispiel

| Folie | Datei |
| --- | --- |
| (1/4) Server sendet JSON | `server.js`: Daten und `GET /todos` |
| (2/4) TODOs lesen und anlegen | `server.js`: `express.json()`, `GET /todos/:id`, `POST /todos` |
| (3/4) Client-Seite | `public/index.html` |
| (4/4) TODOs mit fetch laden | `public/javascripts/client-app.js` |

Der Code entspricht den Folien. Das Beispiel enthält zusätzlich:

- `app.use(express.static(...))` in `server.js`: Der Server liefert damit den Ordner `public/` aus.
- Standardport 3000: `process.argv[2] ?? 3000`.
- Ein Formular in `public/index.html` und die Funktion `postTodo` in `public/javascripts/client-app.js`. Damit sendet der Client neue TODOs per `fetch` an `POST /todos`.

Die REST-Schnittstelle mit `PUT` und `DELETE` aus dem späteren Teil der Vorlesung ist in diesem Beispiel nicht enthalten.

## Starten

Voraussetzung ist Node.js 22.

```
npm install
npm start
```

Die Seite ist dann unter <http://localhost:3000> erreichbar. Ein anderer Port wird als Argument übergeben: `node server.js 4000`.

## Routen

| Methode | URL | Antwort |
| --- | --- | --- |
| GET | `/todos` | 200 und Liste aller TODOs (JSON) |
| GET | `/todos/:id` | 200 und das TODO, 404 bei unbekannter `id` (`id` ist hier der Index im Array) |
| POST | `/todos` | 201 und das neue TODO (JSON), Header `Location: /todos/<id>` |

Beispiele mit `curl`:

```
curl http://localhost:3000/todos
curl http://localhost:3000/todos/0
curl -i -X POST -H "Content-Type: application/json" \
     -d '{"message": "Neues TODO", "dueDate": "Monday"}' \
     http://localhost:3000/todos
```
