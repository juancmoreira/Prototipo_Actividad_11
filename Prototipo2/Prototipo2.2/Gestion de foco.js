function showPage(pageId) {
    // Cambiar página activa
    targetPage.classList.add('active');
        // Enfocar automáticamente el título principal
    const title = targetPage.querySelector('h2');
    if (title) {
        title.focus();
    }
}
