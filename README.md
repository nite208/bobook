BoBook
======

Run `docker compose up` at the repository root and open [BoBook](http://localhost:3001). Docker Compose with BuildKit builds the React app and Tailwind stylesheet, then serves the static files on port 3000. Configuration is optional. After editing source files, use `docker compose up --build`.

Use the phone tabs to switch between the owner and customer transcripts. Tap the microphone to start or stop dictation, or type a message and press Enter. Hindi, Marathi, and Indian English recognition depend on browser and speech service support. Browsers without recognition show the text field directly. Switching phones stops capture. Transcripts last until the page reloads.

Local data
----------

The owner dashboard uses local calendar dates. It lists today's bookings and blocked slots and counts recovered missed calls across the entire call log. It refreshes after writes through the storage helper, changes in another tab, window focus, and once a minute.

Each localStorage value is JSON. The following examples show the record shapes. Replace the example dates with today's local date to see those rows.

| Key | Example value |
| --- | --- |
| shop | `{}` |
| bookings | `[{"date":"2026-11-29","time":"10:30","label":"Haircut"}]` |
| slots | `[{"date":"2026-11-29","time":"13:00","blocked":true,"label":"Lunch"}]` |
| callLog | `[{"missed":true,"recovered":true}]` |

Missing, unreadable, or malformed values produce an empty object for shop and empty arrays for the other keys. The write helper returns false when browser storage is blocked or full.

References
----------

[React root rendering](https://react.dev/reference/react-dom/client/createRoot) · [Tailwind with Vite](https://tailwindcss.com/docs/installation/using-vite) · [MDN Web Speech guide](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API/Using_the_Web_Speech_API)
