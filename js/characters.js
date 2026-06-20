const charactersStorageKey = 'flappy-face-characters';
const selectedCharacterKey = 'flappy-face-selected-character';

let characters = [];
let selectedCharacterId = null;
let pendingCharacterImage = null;

function loadCharacters() {
    const stored = localStorage.getItem(charactersStorageKey);
    if (stored) {
        characters = JSON.parse(stored);
    }

    const selected = localStorage.getItem(selectedCharacterKey);
    if (selected) {
        selectedCharacterId = selected;
    }
}

function saveCharacters() {
    localStorage.setItem(charactersStorageKey, JSON.stringify(characters));
}

function saveSelectedCharacter() {
    if (selectedCharacterId) {
        localStorage.setItem(selectedCharacterKey, selectedCharacterId);
    }
}

function createCharacter(name, imageData) {
    const character = {
        id: Date.now().toString(),
        name,
        imageData
    };

    characters.unshift(character);
    selectedCharacterId = character.id;
    saveCharacters();
    saveSelectedCharacter();
    renderCharacters();
}

function selectCharacter(id) {
    selectedCharacterId = id;
    saveSelectedCharacter();
    renderCharacters();
}

function getSelectedCharacter() {
    return characters.find((character) => character.id === selectedCharacterId) || null;
}

function renderCharacters() {
    const list = document.getElementById('characterList');
    if (!list) return;

    list.innerHTML = '';

    if (!characters.length) {
        list.innerHTML = '<p>No characters yet.</p>';
        return;
    }

    characters.forEach((character) => {
        const card = document.createElement('div');
        card.className = `character-card${character.id === selectedCharacterId ? ' selected' : ''}`;

        const image = document.createElement('img');
        image.src = character.imageData || 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"%3E%3Crect width="100" height="100" fill="%23333"/%3E%3Ctext x="50%" y="55%" text-anchor="middle" fill="white" font-size="22" font-family="Arial"%3E%3F%3C/text%3E%3C/svg%3E';
        image.alt = character.name;

        const info = document.createElement('div');
        info.innerHTML = `<strong>${character.name}</strong><div>${character.id === selectedCharacterId ? 'Selected' : 'Tap to select'}</div>`;

        const action = document.createElement('button');
        action.textContent = character.id === selectedCharacterId ? 'Selected' : 'Select';
        action.addEventListener('click', () => selectCharacter(character.id));

        card.appendChild(image);
        card.appendChild(info);
        card.appendChild(action);
        list.appendChild(card);
    });
}

loadCharacters();
renderCharacters();
