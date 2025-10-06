// ===============================
// Archivo: js/blog.js
// Opiniones locales en el Blog
// ===============================
(function(){
  const form = document.getElementById('blogForm');
  const ul = document.getElementById('postsLista');
  const KEY = 'acme-posts';

  const leer = () => JSON.parse(localStorage.getItem(KEY) || '[]');
  const guardar = (a) => localStorage.setItem(KEY, JSON.stringify(a));

  function render() {
    const posts = leer().reverse();
    ul.innerHTML = '';
    if (!posts.length) {
      const li = document.createElement('li');
      li.className = 'muted';
      li.textContent = 'Aún no hay publicaciones.';
      ul.appendChild(li);
      return;
    }
    posts.forEach((p, idx) => {
      const li = document.createElement('li');
      li.className = 'card';
      li.innerHTML = `
        <div class="pad">
          <h4>${p.titulo}</h4>
          <p class="muted">por ${p.autor} • ${new Date(p.fecha).toLocaleString()}</p>
          <p>${p.contenido.replace(/</g, '&lt;')}</p>
          <div class="actions">
            <button class="link danger" data-i="${idx}">Eliminar</button>
          </div>
        </div>
      `;
      ul.appendChild(li);
    });
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    data.fecha = Date.now();
    const a = leer(); a.push(data); guardar(a);
    form.reset();
    render();
    alert('✅ ¡Publicación guardada!');
  });

  ul.addEventListener('click', (e) => {
    if (e.target.matches('.link.danger')) {
      const i = +e.target.dataset.i;
      const a = leer();
      a.splice(a.length - 1 - i, 1);
      guardar(a);
      render();
    }
  });

  document.getElementById('vaciarPosts').onclick = () => {
    if (confirm('¿Vaciar todas las publicaciones locales?')) {
      localStorage.removeItem(KEY);
      render();
    }
  };

  render();
})();
