const settings = {
    sound: true,
    music: true,
    fpsCounter: false,
    performanceMode: 'Balanced'
};

const settingsStorageKey = 'flappy-face-settings';

function loadSettings() {
    const stored = localStorage.getItem(settingsStorageKey);
    if (stored) {
        Object.assign(settings, JSON.parse(stored));
    }
}

function saveSettings() {
    localStorage.setItem(settingsStorageKey, JSON.stringify(settings));
}

function applySettingsToUI() {
    document.querySelectorAll('[data-setting="sound"]').forEach((input) => {
        input.checked = settings.sound;
    });

    document.querySelectorAll('[data-setting="music"]').forEach((input) => {
        input.checked = settings.music;
    });

    document.querySelectorAll('[data-setting="fpsCounter"]').forEach((input) => {
        input.checked = settings.fpsCounter;
    });

    const performanceSelect = document.getElementById('performanceMode');
    if (performanceSelect) {
        performanceSelect.value = settings.performanceMode;
    }
}

function bindSettingsControls() {
    document.querySelectorAll('[data-setting]').forEach((input) => {
        input.addEventListener('change', () => {
            const key = input.getAttribute('data-setting');
            if (key === 'sound' || key === 'music' || key === 'fpsCounter') {
                settings[key] = input.checked;
            } else if (key === 'performanceMode') {
                settings.performanceMode = input.value;
            }
            saveSettings();
            applySettingsToUI();
        });
    });
}

loadSettings();
applySettingsToUI();
bindSettingsControls();
