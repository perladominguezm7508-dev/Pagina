function mostrarPagina(id) {
    // Selecciona todas las secciones dentro de main
    const paginas = document.querySelectorAll("main section");

    // Oculta todas las páginas
    paginas.forEach(pagina => {
        pagina.classList.remove("active");
    });

    // Muestra solo la página seleccionada
    const paginaActiva = document.getElementById(id);
    if (paginaActiva) {
        paginaActiva.classList.add("active");
    }
}