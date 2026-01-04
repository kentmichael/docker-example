import chalk from "chalk";

// List of colors supported by chalk
const colors = [
  "red", "green", "yellow", "blue", "magenta", "cyan", "white"
];

// List of "Hello World" in different languages
const hellos = [
  "Hello World",        // English
  "Hola Mundo",         // Spanish
  "Bonjour le Monde",   // French
  "Hallo Welt",         // German
  "Ciao Mondo",         // Italian
  "こんにちは世界",      // Japanese
  "안녕하세요 세계",       // Korean
  "Привет мир",         // Russian
  "你好，世界",           // Chinese
  "Olá Mundo"           // Portuguese
];

// Function to pick random element
function randomItem(array) {
  return array[Math.floor(Math.random() * array.length)];
}

// Pick random color and hello
const color = randomItem(colors);
const hello = randomItem(hellos);

// Print colored text
console.log(chalk[color](hello));
