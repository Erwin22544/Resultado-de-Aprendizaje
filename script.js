const toggleButton = document.getElementById('toggle-theme');
const body = document.body;
const form = document.getElementById('contact-form');
const toastContainer = document.getElementById('toast-container');

// === CAMBIO DE TEMA ===
if (localStorage.getItem('theme') === 'dark') {
  body.classList.add('dark');
}

toggleButton.addEventListener('click', () => {
  body.classList.toggle('dark');
  localStorage.setItem('theme', body.classList.contains('dark') ? 'dark' : 'light');
});

// === FUNCIÓN PARA MOSTRAR TOAST ===
function mostrarToast(mensaje, tipo = "exito") {
  const toast = document.createElement('div');
  toast.classList.add('toast');
  toast.textContent = mensaje;

  // Colores según tipo
  if (tipo === "error") toast.style.backgroundColor = "#dc2626"; // rojo
  else toast.style.backgroundColor = "#2563eb"; // azul por defecto

  toastContainer.appendChild(toast);
  setTimeout(() => toast.classList.add('show'), 100); // animación entrada

  // Desaparece después de 3 segundos
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// === SIMULACIÓN DE ENVÍO DEL FORMULARIO ===
form.addEventListener('submit', (e) => {
  e.preventDefault();

  const nombre = document.getElementById('nombre').value.trim();
  const correo = document.getElementById('correo').value.trim();

  if (nombre === "" || correo === "") {
    mostrarToast("❌ Por favor, completa todos los campos.", "error");
    return;
  }

  mostrarToast(`✅ Formulario enviado correctamente, ${nombre}.`);
  form.reset();
});
