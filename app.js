(() => {
  // menú móvil
  const toggle = document.querySelector('[data-menu-toggle]');
  const menu = document.querySelector('[data-menu]');
  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      menu.classList.toggle('is-open', !open);
    });
    menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      toggle.setAttribute('aria-expanded', 'false');
      menu.classList.remove('is-open');
    }));
  }

  // calculadora
  const costo = document.getElementById('costo');
  const margen = document.getElementById('margen');
  const salida = document.getElementById('precio-resultado');
  function calc() {
    const c = Number(costo.value) || 0;
    const m = Math.min(Math.max(Number(margen.value) || 0, 0), 95) / 100;
    const precio = m < 1 ? Math.ceil(c / (1 - m)) : 0;
    salida.textContent = '$' + precio.toLocaleString('es-CL');
  }
  if (costo && margen && salida) {
    costo.addEventListener('input', calc);
    margen.addEventListener('input', calc);
    calc();
  }
})();
