// ===============================
// Archivo: js/spa.js
// Función de reservas locales
// ===============================
(function(){
  const form = document.getElementById('spaForm');
  const ul = document.getElementById('reservasLista');
  const KEY = 'acme-reservas';

  const leer = () => JSON.parse(localStorage.getItem(KEY) || '[]');
  const guardar = (arr) => localStorage.setItem(KEY, JSON.stringify(arr));

  function render() {
    const arr = leer();
    ul.innerHTML = '';
    if (!arr.length) {
      const li = document.createElement('li');
      li.textContent = 'Aún no hay reservas guardadas.';
      ul.appendChild(li);
      return;
    }
    arr.forEach((r, i) => {
      const li = document.createElement('li');
      li.className = 'item';
      li.innerHTML = `
        <span><strong>${r.nombre}</strong> — ${r.tratamiento} — ${r.fecha} ${r.hora}</span>
        <button class="link danger" data-i="${i}">Eliminar</button>
      `;
      ul.appendChild(li);
    });
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    data.extras = [...form.querySelectorAll('input[name="extra"]:checked')].map(x => x.value);
    const a = leer();
    a.push(data);
    guardar(a);
    form.reset();
    render();
    alert('✅ ¡Reserva guardada exitosamente!');
  });

  ul.addEventListener('click', (e) => {
    if (e.target.matches('.link.danger')) {
      const i = +e.target.dataset.i;
      const a = leer();
      a.splice(i, 1);
      guardar(a);
      render();
    }
  });

  document.getElementById('vaciarReservas').onclick = () => {
    if (confirm('¿Vaciar todas las reservas locales?')) {
      localStorage.removeItem(KEY);
      render();
    }
  };

  render();
})();
