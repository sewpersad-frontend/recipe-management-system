🍰 Recipe Management System:

Een JavaScript-project waarin we recepten kunnen doorzoeken, filteren, ophalen en analyseren.
Dit project is onderdeel van de modules JavaScript Functions en JavaScript Advanced.

📘 Functionaliteiten:
Dit systeem werkt met een lijst recepten (ingelezen via JSON) en biedt de volgende opties:
🔹 1. Toon alle unieke auteurs

We verzamelen alle auteurs uit de lijst met .forEach() en filteren dubbele namen eruit. 2. Toon recepten van een auteur

We filteren recepten met .filter() op basis van een opgegeven auteur.
🔹 3. Zoek recepten op ingrediënt

We gebruiken .filter() + .some() om recepten te vinden die een bepaald ingrediënt bevatten.
🔹 4. Zoek recept via een (gedeeltelijke) naam

Met .find() + .includes() zoeken we één recept op basis van (een deel van) de naam.
🔹 5. Verzamel alle ingrediënten van meerdere recepten

Met .reduce() combineren we alle ingrediënten in één lijst, handig voor een boodschappenlijst.

🧠 Gebruikte JavaScript-technieken:
Pure functions
Parameters & arguments
Array methodes: forEach, filter, some, find, reduce
Destructuring
Spread operator
JSON inlezen met require
Menu weergeven via CLI + prompt()

▶️ Hoe start je het project

1. Installeer dependencies:
   npm install prompt-sync

2. Start de app via VS Code Debugger of:
   node index.js

3. Kies opties in het menu.
