'use strict';

const cakeRecipes = require("./cake-recipes.json");
const prompt = require("prompt-sync")({ sigint: true });

/* ================================================================
   FUNCTION 1: getUniqueAuthors(recipes)
   ---------------------------------------------------------------
   ✔ Doel:
     - Haalt alle unieke (niet dubbele) auteurs op uit de JSON lijst.

   ✔ Waarom .forEach()?
     - forEach is ideaal om door elke recipe te loopen en iets te verzamelen.
     - We willen géén nieuwe array terugkrijgen (zoals bij .map),
       maar items toevoegen aan bestaande array.

   ✔ Pure function:
     - Past niets buiten zichzelf aan.
     - Returnt alleen data.
================================================================ */
function getUniqueAuthors(recipes) {
  const authors = [];
  recipes.forEach(({ Author }) => {
    if (!authors.includes(Author)) authors.push(Author);
  });
  return authors;
}

/* ================================================================
   FUNCTION 2: printRecipeNames(recipes)
   ---------------------------------------------------------------
   ✔ Doel:
     - Laat alle recipe names zien in de console.

   ✔ Waarom destructuring?
     - { Name } haalt alleen de property op die we willen gebruiken.
     - Code wordt veel schoner.

   ✔ Edge case:
     - Als de lijst leeg is → log “No recipes found”
================================================================ */
function printRecipeNames(recipes) {
  if (!recipes.length) {
    console.log("❌ No recipes found.");
    return;
  }
  recipes.forEach(({ Name }) => console.log("📘", Name));
}

/* ================================================================
   FUNCTION 3: getRecipesByAuthor(recipes, author)
   ---------------------------------------------------------------
   ✔ Doel:
     - Alle recepten ophalen van één auteur.

   ✔ Waarom .filter()?
     - filter returnt alle elementen die aan een voorwaarde voldoen.
     - In dit geval: recipes waarvan Recipe.Author matcht.

   ✔ Case-insensitive:
     - Door alle tekst lowercase te maken, werkt de zoekfunctie
       zelfs als gebruiker hoofdletters fout invult.
================================================================ */
function getRecipesByAuthor(recipes, author) {
  return recipes.filter(recipe =>
    recipe.Author.toLowerCase() === author.toLowerCase()
  );
}

/* ================================================================
   FUNCTION 4: getRecipesByIngredient(recipes, ingredient)
   ---------------------------------------------------------------
   ✔ Doel:
     - Recepten vinden die een bepaald ingrediënt bevatten.

   ✔ Waarom .filter() + .some()?
     - filter → selecteert recepten
     - some → kijkt of ingredient voorkomt in de Ingredients array

   ✔ Inclusieve zoekfunctie:
     - ingredient mag ook gedeeltelijk matchen (“sugar” matcht ook “caster sugar”)
================================================================ */
function getRecipesByIngredient(recipes, ingredient) {
  return recipes.filter(recipe =>
    recipe.Ingredients.some(i =>
      i.toLowerCase().includes(ingredient.toLowerCase())
    )
  );
}

/* ================================================================
   FUNCTION 5: findRecipeByName(recipes, name)
   ---------------------------------------------------------------
   ✔ Doel:
     - Eén enkel recept ophalen op basis van (een deel van) de naam.

   ✔ Waarom .find()?
     - find returnt het eerste element dat een match is.
     - Perfect voor een uniek recept.

   ✔ Waarom .includes()?
     - Hiermee werkt zoeken ook op gedeeltelijke invoer (bijv. “cupcake”).
================================================================ */
function findRecipeByName(recipes, name) {
  return recipes.find(recipe =>
    recipe.Name.toLowerCase().includes(name.toLowerCase())
  );
}

/* ================================================================
   FUNCTION 6: getAllIngredients(recipes)
   ---------------------------------------------------------------
   ✔ Doel:
     - Combineert alle ingrediënten uit meerdere recepten
       tot één grote lijst (bijv. boodschappenlijst).

   ✔ Waarom .reduce()?
     - reduce is ideaal om arrays samen te voegen in één output.

   ✔ Spread operator:
     - [...all, ...recipe.Ingredients]
     - Flattened arrays zonder mutatie (immuut).
================================================================ */
function getAllIngredients(recipes) {
  return recipes.reduce((all, recipe) => [...all, ...recipe.Ingredients], []);
}

/* ================================================================
   GLOBAL VARIABLE: savedIngredients
   ---------------------------------------------------------------
   ✔ Doel:
     - Ingrediënten opslaan van recepten die de gebruiker kiest.
     - Gebruiker kan meerdere recepten opslaan.
     - Gebruikt door menu optie 5.
================================================================ */
let savedIngredients = [];

/* ================================================================
   FUNCTION: displayMenu()
   ---------------------------------------------------------------
   ✔ Doel:
     - Laat alle menuopties zien.
     - Vraagt om input.
     - Returned een keuze (nummer).

   ✔ Waarom parseInt()?
     - Zorgt dat input een getal is.
================================================================ */
const displayMenu = () => {
  console.log("\n=== 🍰 Recipe Management System ===");
  console.log("1. Show All Authors");
  console.log("2. Show Recipe names by Author");
  console.log("3. Show Recipe names by Ingredient");
  console.log("4. Get Recipe by Name (and save ingredients)");
  console.log("5. Get All Ingredients of Saved Recipes");
  console.log("0. Exit");
  const choice = prompt("Enter a number: ");
  return parseInt(choice);
};

/* ================================================================
   MAIN PROGRAM LOOP
   ---------------------------------------------------------------
   ✔ Doel:
     - Het systeem blijft draaien totdat gebruiker 0 kiest.
     - Iedere keuze voert een functionaliteit uit.

   ✔ Waarom do...while?
     - De loop draait minimaal één keer → perfect voor menusystemen.
================================================================ */
let choice;

do {
  choice = displayMenu();

  switch (choice) {

    /* ---------------------------------------------------------
       CASE 1 — Toon auteurs
    --------------------------------------------------------- */
    case 1: {
      console.log("\n👩‍🍳 Unique Authors:");
      console.log(getUniqueAuthors(cakeRecipes));
      break;
    }

    /* ---------------------------------------------------------
       CASE 2 — Toon recepten per auteur
    --------------------------------------------------------- */
    case 2: {
      const author = prompt("Enter author name: ");
      const result = getRecipesByAuthor(cakeRecipes, author);
      console.log(`\n📘 Recipes by '${author}':`);
      printRecipeNames(result);
      break;
    }

    /* ---------------------------------------------------------
       CASE 3 — Zoek op ingrediënt
    --------------------------------------------------------- */
    case 3: {
      const ingredient = prompt("Enter ingredient: ");
      const result = getRecipesByIngredient(cakeRecipes, ingredient);
      console.log(`\n🥣 Recipes containing '${ingredient}':`);
      printRecipeNames(result);
      break;
    }

    /* ---------------------------------------------------------
       CASE 4 — Zoek recept + optioneel ingrediënt opslaan
    --------------------------------------------------------- */
    case 4: {
      const name = prompt("Enter recipe name: ");
      const recipe = findRecipeByName(cakeRecipes, name);

      if (!recipe) {
        console.log("❌ No recipe found.");
        break;
      }

      console.log("\n📖 Recipe found:");
      console.log(recipe);

      const save = prompt("Save this recipe's ingredients? (yes/no): ");

      if (save.toLowerCase() === "yes") {
        savedIngredients.push(...recipe.Ingredients);
        console.log("💾 Ingredients saved!");
      }

      break;
    }

    /* ---------------------------------------------------------
       CASE 5 — Toon alle opgeslagen ingrediënten
    --------------------------------------------------------- */
    case 5: {
      console.log("\n🛒 Saved ingredients:");

      if (savedIngredients.length === 0) {
        console.log("❌ No ingredients saved yet.");
      } else {
        console.log(savedIngredients);
      }

      break;
    }

    /* ---------------------------------------------------------
       CASE 0 — Programma afsluiten
    --------------------------------------------------------- */
    case 0:
      console.log("\n👋 Exiting system...");
      break;

    /* ---------------------------------------------------------
       ONJUISTE KEUZE
    --------------------------------------------------------- */
    default:
      console.log("❌ Invalid option — choose 0–5.");
  }

} while (choice !== 0);
