const voiceCommands = {
    "inicio": () => showPage('inicio'),
    "entrar": () => showPage('login'),
    "panel": () => showPage('panel'),
    "contraste": () => document.getElementById("toggleContrast").click(),
    "nuevo juego": () => focusGameForm()
};
