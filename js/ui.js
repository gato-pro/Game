const homeScreen = document.getElementById('homeScreen');
const charactersScreen = document.getElementById('charactersScreen');
const settingsScreen = document.getElementById('settingsScreen');
const pauseMenu = document.getElementById('pauseMenu');
const characterModal = document.getElementById('characterModal');
const pauseBtn = document.getElementById('pauseBtn');
const gameCanvas = document.getElementById('gameCanvas');
const uiOverlay = document.getElementById('uiOverlay');
const characterImageInput = document.getElementById('characterImageInput');
const characterPreview = document.getElementById('characterPreview');

function showScreen(screen) {
    [homeScreen, charactersScreen, settingsScreen].forEach((element) => {
        element.classList.remove('active');
        element.classList.add('hidden');
    });

    screen.classList.remove('hidden');
    screen.classList.add('active');
}

function showOverlay() {
    uiOverlay.classList.remove('hidden');
}

function hideOverlay() {
    uiOverlay.classList.add('hidden');
}

function openHomeScreen() {
    pauseMenu.classList.add('hidden');
    showOverlay();
    showScreen(homeScreen);
    pauseBtn.classList.add('hidden');
    gameCanvas.style.display = 'block';
}

function startGameFromMenu() {
    showScreen(homeScreen);
    homeScreen.classList.add('hidden');
    hideOverlay();
    pauseBtn.classList.remove('hidden');
    gameCanvas.style.display = 'block';
    if (typeof startGame === 'function') {
        startGame();
    }
}

function openCharactersScreen() {
    showScreen(charactersScreen);
    renderCharacters();
}

function openSettingsScreen() {
    showScreen(settingsScreen);
}

function togglePauseMenu() {
    if (!isGameStarted) {
        return;
    }

    if (pauseMenu.classList.contains('hidden')) {
        pauseMenu.classList.remove('hidden');
        showOverlay();
        if (typeof pauseGame === 'function') {
            pauseGame();
        }
    } else {
        pauseMenu.classList.add('hidden');
        hideOverlay();
        if (typeof resumeGame === 'function') {
            resumeGame();
        }
    }
}

function closeCharacterModal() {
    characterModal.classList.add('hidden');
    characterPreview.src = '';
    characterImageInput.value = '';
    pendingCharacterImage = null;
    document.getElementById('characterNameInput').value = '';
    showOverlay();
}

function openCharacterModal() {
    characterModal.classList.remove('hidden');
    showOverlay();
}

function saveCharacterFromModal() {
    const name = document.getElementById('characterNameInput').value.trim();
    if (!name || !pendingCharacterImage) {
        alert('Please choose an image and enter a name.');
        return;
    }

    createCharacter(name, pendingCharacterImage);
    closeCharacterModal();
}

function handleCharacterImageSelection(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
        pendingCharacterImage = event.target.result;
        characterPreview.src = pendingCharacterImage;
    };
    reader.readAsDataURL(file);
}

function bindMenuEvents() {
    document.getElementById('playBtn').addEventListener('click', startGameFromMenu);
    document.getElementById('charactersBtn').addEventListener('click', openCharactersScreen);
    document.getElementById('settingsBtn').addEventListener('click', openSettingsScreen);
    document.getElementById('backFromCharactersBtn').addEventListener('click', openHomeScreen);
    document.getElementById('backFromSettingsBtn').addEventListener('click', openHomeScreen);
    document.getElementById('createCharacterBtn').addEventListener('click', openCharacterModal);
    document.getElementById('cancelCharacterBtn').addEventListener('click', closeCharacterModal);
    document.getElementById('saveCharacterBtn').addEventListener('click', saveCharacterFromModal);
    document.getElementById('uploadCharacterBtn').addEventListener('click', () => {
        characterImageInput.removeAttribute('capture');
        characterImageInput.click();
    });
    document.getElementById('selfieCharacterBtn').addEventListener('click', () => {
        characterImageInput.setAttribute('capture', 'user');
        characterImageInput.click();
    });
    characterImageInput.addEventListener('change', (event) => handleCharacterImageSelection(event.target.files[0]));
    document.getElementById('resumeBtn').addEventListener('click', () => {
        pauseMenu.classList.add('hidden');
        hideOverlay();
        if (typeof resumeGame === 'function') {
            resumeGame();
        }
    });
    document.getElementById('mainMenuBtn').addEventListener('click', () => {
        pauseMenu.classList.add('hidden');
        if (typeof stopGame === 'function') {
            stopGame();
        }
        openHomeScreen();
    });

    pauseBtn.addEventListener('click', togglePauseMenu);
}

bindMenuEvents();
openHomeScreen();
