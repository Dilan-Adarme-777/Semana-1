const personaData = {
  nombre: "Dilan Adarme",
  profesion: "Student Software Analysis and Development",
  email: "santiagoadarme2008@gmail.com",
  telefono: "+573134348954",
  pais: "Colombia"
};

const plataformaData = {
  nombre: "Platform for workshops and workshops",
  contacto: {
    email: "info@edutaller.com",
    ubicacion: "Colombia",
    disponibilidad: "24/7"
  },
  servicios: [
    { nombre: "Programación Web", nivel: 92, categoria: "Tech" },
    { nombre: "Diseño Gráfico", nivel: 88, categoria: "Creative" },
    { nombre: "Marketing Digital", nivel: 85, categoria: "Business" },
    { nombre: "Análisis de Datos", nivel: 80, categoria: "Data" },
    { nombre: "Desarrollo Mobile", nivel: 90, categoria: "Tech" },
    { nombre: "Soft Skills", nivel: 83, categoria: "Professional" }
  ],
  links: [
    { plataforma: "Udemy", url: "https://www.udemy.com", icono: "🎓" },
    { plataforma: "Coursera", url: "https://www.coursera.org", icono: "📚" },
    { plataforma: "YouTube", url: "https://www.youtube.com", icono: "📺" }
  ],
  stats: {
    contenido: "500+ horas",
    actualizacion: "Semanal",
    disponibilidad: "24/7",
    soporte: "Ilimitado"
  }
};

const personaNombre = document.getElementById("persona-nombre");
const personaProfesion = document.getElementById("persona-profesion");
const personaInfo = document.getElementById("persona-info");
const personaBotones = document.getElementById("persona-botones");

const plataformaNombre = document.getElementById("plataforma-nombre");
const plataformaInfo = document.getElementById("plataforma-info");
const plataformaServicios = document.getElementById("plataforma-servicios");
const plataformaStats = document.getElementById("plataforma-stats");
const plataformaLinks = document.getElementById("plataforma-links");
const plataformaBotones = document.getElementById("plataforma-botones");
const toggleBtn = document.getElementById("toggle-servicios");

let mostrandoTodosServicios = false;

const renderPersona = () => {
  const { nombre, profesion, email, telefono, pais } = personaData;
  
  personaNombre.textContent = nombre;
  personaProfesion.textContent = profesion;
  
  personaInfo.innerHTML = `
    <p class="mb-2"><i class="fas fa-envelope text-danger"></i> <strong>Email:</strong> ${email}</p>
    <p class="mb-2"><i class="fas fa-phone text-success"></i> <strong>WhatsApp:</strong> ${telefono}</p>
    <p class="mb-0"><i class="fas fa-globe text-info"></i> <strong>País:</strong> ${pais}</p>
  `;
  
  personaBotones.innerHTML = `
    <a href="https://mail.google.com/mail/?to=${email}" target="_blank" class="btn btn-danger btn-sm">
      <i class="fas fa-envelope"></i> Gmail
    </a>
    <a href="https://wa.me/${telefono.replace(/\D/g, '')}" target="_blank" class="btn btn-success btn-sm">
      <i class="fab fa-whatsapp"></i> WhatsApp
    </a>
  `;
};

const renderPlataforma = (mostrarTodos = false) => {
  const { nombre, contacto, servicios, stats } = plataformaData;
  
  plataformaNombre.textContent = nombre;
  
  plataformaInfo.innerHTML = `
    <p class="mb-1"><strong>Email:</strong> ${contacto.email}</p>
    <p class="mb-1"><strong>Ubicación:</strong> ${contacto.ubicacion}</p>
    <p class="mb-0"><strong>Disponibilidad:</strong> ${contacto.disponibilidad}</p>
  `;
  
  const serviciosAMostrar = mostrarTodos ? servicios : servicios.slice(0, 3);
  
  plataformaServicios.innerHTML = serviciosAMostrar.map(({ nombre, nivel, categoria }) => {
    const estrellas = Math.round(nivel / 20);
    const filled = '★'.repeat(estrellas);
    const empty = '☆'.repeat(5 - estrellas);
    return `
    <div class="mb-3">
      <div class="d-flex justify-content-between align-items-center mb-1">
        <span class="fw-500">${nombre}</span>
        <small class="text-muted">${categoria}</small>
      </div>
      <div class="stars mb-1" style="font-size:1rem;color:#f5b50a;">
        ${filled}${empty}
      </div>
    </div>
  `;
  }).join("");
  
  toggleBtn.textContent = mostrarTodos ? "Mostrar menos" : "Mostrar más";
  
  const statsArray = [
    { label: "Contenido", valor: stats.contenido },
    { label: "Actualización", valor: stats.actualizacion },
    { label: "Disponibilidad", valor: stats.disponibilidad },
    { label: "Soporte", valor: stats.soporte }
  ];
  
  plataformaStats.innerHTML = statsArray.map(({ label, valor }) => `
    <div class="col-6 mb-3">
      <div class="text-center">
        <p class="mb-0 fw-bold text-primary">${valor}</p>
        <small class="text-muted">${label}</small>
      </div>
    </div>
  `).join("");
  
  plataformaLinks.innerHTML = plataformaData.links.map(({ plataforma, url, icono }) => `
    <a href="${url}" class="btn btn-outline-primary btn-sm">
      ${icono} ${plataforma}
    </a>
  `).join("");
  
  plataformaBotones.innerHTML = "";
};

const toggleServicios = () => {
  mostrandoTodosServicios = !mostrandoTodosServicios;
  renderPlataforma(mostrandoTodosServicios);
};

toggleBtn.addEventListener("click", toggleServicios);

const init = () => {
  renderPersona();
  renderPlataforma();
  
};

init();
