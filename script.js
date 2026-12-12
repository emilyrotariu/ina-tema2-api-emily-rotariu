const API_URL = "https://rickandmortyapi.com/api/character/";
const MAX_CHARACTER_ID = 826;

// DOM references (ids from index.html)
const generateButton = document.getElementById("generate-button");
const loadingMessage = document.getElementById("loading-message");
const errorMessage = document.getElementById("error-message");

const characterImage = document.getElementById("character-image");
const valueName = document.getElementById("value-name");
const valueStatus = document.getElementById("value-status");
const statusBadge = document.getElementById("status-badge");
const valueSpecies = document.getElementById("value-species");
const valueGender = document.getElementById("value-gender");
const valueOrigin = document.getElementById("value-origin");

function getRandomId() {
  return Math.floor(Math.random() * MAX_CHARACTER_ID) + 1;
}

function showLoading() {
  loadingMessage.hidden = false;
  errorMessage.hidden = true;
  errorMessage.textContent = "";
  generateButton.disabled = true;
}

function showError(message) {
  errorMessage.textContent = message;
  errorMessage.hidden = false;
}

function fillCharacter(character) {
  characterImage.src = character.image;
  characterImage.alt = `Imaginea personajului ${character.name}`;

  valueName.textContent = character.name;
  valueStatus.textContent = character.status;
  valueSpecies.textContent = character.species;
  valueGender.textContent = character.gender;
  valueOrigin.textContent = character.origin.name;

  // Badge: text + class (alive / dead / unknown) used by style.css
  statusBadge.textContent = character.status;
  statusBadge.className = "badge " + character.status.toLowerCase();
}

async function generateCharacter() {
  const id = getRandomId();
  console.log(`Start: se încarcă personajul cu ID ${id}...`);

  showLoading();

  try {
    const response = await fetch(`${API_URL}${id}`);

    if (!response.ok) {
      throw new Error(`Eroare HTTP ${response.status}: ${response.statusText}`);
    }

    const character = await response.json();

    fillCharacter(character);
    console.log("Succes: personaj încărcat:", character.name);
  } catch (error) {
    console.error("Eroare la încărcarea personajului:", error);
    showError("Nu s-a putut încărca personajul. Încearcă din nou.");
  } finally {
    loadingMessage.hidden = true;
    generateButton.disabled = false;
  }
}

generateButton.addEventListener("click", generateCharacter);
