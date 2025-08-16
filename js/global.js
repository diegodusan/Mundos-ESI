document.addEventListener('DOMContentLoaded', () => {

    // --- GLOBAL AUDIO CONTROL ---
    const audioToggler = document.getElementById('audio-toggler');
    let isAudioEnabled = true;

    function applyAudioPreference() {
        const savedAudioPref = localStorage.getItem('audioEnabled');
        if (savedAudioPref === 'false') {
            isAudioEnabled = false;
            audioToggler.classList.remove('active');
        } else {
            isAudioEnabled = true;
            audioToggler.classList.add('active');
        }
    }

    audioToggler.addEventListener('click', () => {
        isAudioEnabled = !isAudioEnabled;
        audioToggler.classList.toggle('active');
        localStorage.setItem('audioEnabled', isAudioEnabled);
        if (!isAudioEnabled) {
            window.speechSynthesis.cancel();
        }
    });

    applyAudioPreference();

    // --- THEME TOGGLER ---
    const themeToggler = document.getElementById('theme-toggler');
    const htmlElement = document.documentElement; // Usar <html> en lugar de <body>

    function applyTheme() {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'dark') {
            htmlElement.classList.add('dark');
        } else {
            htmlElement.classList.remove('dark');
        }
    }

    applyTheme();

    themeToggler.addEventListener('click', () => {
        htmlElement.classList.toggle('dark');
        localStorage.setItem('theme', htmlElement.classList.contains('dark') ? 'dark' : 'light');
    });

});

/**
 * Función global para leer texto en voz alta.
 * Solo funciona si el audio está activado.
 * @param {...string} texts - Los textos que se leerán.
 */
function speakText(...texts) {
    const audioEnabled = localStorage.getItem('audioEnabled') !== 'false';
    if (!audioEnabled) return;

    window.speechSynthesis.cancel();
    const combinedText = texts.join(' . ');

    if (!combinedText.trim()) return;

    const utterance = new SpeechSynthesisUtterance(combinedText);
    utterance.lang = 'es-ES';
    utterance.rate = 1.1;
    window.speechSynthesis.speak(utterance);
}