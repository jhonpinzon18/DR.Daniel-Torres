// Menú desplegable en pantallas pequeñas.
const boton = document.querySelector('.menu-boton');
const menu = document.querySelector('#menu');

function mostrarMenu(abierto) {
    menu.classList.toggle('abierto', abierto);
    boton.setAttribute('aria-expanded', String(abierto));
    boton.textContent = abierto ? 'Cerrar' : 'Menú';
}

boton.addEventListener('click', () => mostrarMenu(!menu.classList.contains('abierto')));
menu.addEventListener('click', e => { if (e.target.closest('a')) mostrarMenu(false); });
document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu.classList.contains('abierto')) {
        mostrarMenu(false);
        boton.focus();
    }
});
