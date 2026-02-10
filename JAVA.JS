var persona = {
  nombre: "Dilan Adarme",
  profesion: "Student Software Analysis and Development",
  email: "santiagoadarme2008@gmail.com",
  telefono: "+573134348954",
  pais: "Colombia"
};

var plataforma = {
  nombre: "Platform for workshops",
  email: "info@edutaller.com",
  ubicacion: "Colombia",
  disponibilidad: "24/7",
  servicios: [
    { nombre: "Programación Web", nivel: 92, categoria: "Tech" },
    { nombre: "Diseño Gráfico", nivel: 88, categoria: "Creative" },
    { nombre: "Marketing Digital", nivel: 85, categoria: "Business" },
    { nombre: "Análisis de Datos", nivel: 80, categoria: "Data" },
    { nombre: "Desarrollo Mobile", nivel: 90, categoria: "Tech" },
    { nombre: "Soft Skills", nivel: 83, categoria: "Professional" }
  ],
  links: [
    { nombre: "Udemy", url: "https://www.udemy.com", icono: "🎓" },
    { nombre: "Coursera", url: "https://www.coursera.org", icono: "📚" },
    { nombre: "YouTube", url: "https://www.youtube.com", icono: "📺" }
  ]
};

var mostrandoTodos = false;

function mostrarPersona() {
  document.getElementById("persona-nombre").textContent = persona.nombre;
  document.getElementById("persona-profesion").textContent = persona.profesion;
  document.getElementById("persona-info").innerHTML = 
    "<p class='mb-2'><i class='fas fa-envelope'></i> <strong>Email:</strong> " + persona.email + "</p>" +
    "<p class='mb-2'><i class='fas fa-phone'></i> <strong>WhatsApp:</strong> " + persona.telefono + "</p>" +
    "<p class='mb-0'><i class='fas fa-globe'></i> <strong>País:</strong> " + persona.pais + "</p>";
  
  document.getElementById("persona-botones").innerHTML =
    "<a href='https://mail.google.com/mail/?to=" + persona.email + "' target='_blank' class='btn btn-primary btn-sm'><i class='fas fa-envelope'></i> Gmail</a>" +
    "<a href='https://wa.me/" + persona.telefono.replace(/\D/g, "") + "' target='_blank' class='btn btn-primary btn-sm'><i class='fab fa-whatsapp'></i> WhatsApp</a>";
}

function mostrarServicios() {
  var items = mostrandoTodos ? plataforma.servicios : plataforma.servicios.slice(0, 3);
  var html = "";
  
  for (var i = 0; i < items.length; i++) {
    var s = items[i];
    var estrellas = Math.round(s.nivel / 20);
    var filled = "";
    for (var j = 0; j < estrellas; j++) filled += "★";
    var empty = "";
    for (var k = 0; k < 5 - estrellas; k++) empty += "☆";
    
    html += "<div class='mb-3'><div class='d-flex justify-content-between align-items-center mb-1'>" +
            "<span class='fw-500'>" + s.nombre + "</span><small class='text-muted'>" + s.categoria + "</small></div>" +
            "<div class='stars mb-1' style='font-size:1rem;color:#f5b50a;'>" + filled + empty + "</div></div>";
  }
  
  document.getElementById("plataforma-servicios").innerHTML = html;
  document.getElementById("toggle-servicios").textContent = mostrandoTodos ? "Mostrar menos" : "Mostrar más";
}

function mostrarPlataforma() {
  document.getElementById("plataforma-nombre").textContent = plataforma.nombre;
  document.getElementById("plataforma-info").innerHTML =
    "<p class='mb-1'><strong>Email:</strong> " + plataforma.email + "</p>" +
    "<p class='mb-1'><strong>Ubicación:</strong> " + plataforma.ubicacion + "</p>" +
    "<p class='mb-0'><strong>Disponibilidad:</strong> " + plataforma.disponibilidad + "</p>";
}

function mostrarLinks() {
  var html = "";
  for (var i = 0; i < plataforma.links.length; i++) {
    var link = plataforma.links[i];
    html += "<a href='" + link.url + "' target='_blank' class='btn btn-outline-primary btn-sm'>" + 
            link.icono + " " + link.nombre + "</a>";
  }
  document.getElementById("plataforma-links").innerHTML = html;
}

function mostrarStats() {
  var html = "<div class='col-6 mb-3'><div class='text-center'><p class='mb-0 fw-bold text-primary'>500+ horas</p><small class='text-muted'>Contenido</small></div></div>" +
             "<div class='col-6 mb-3'><div class='text-center'><p class='mb-0 fw-bold text-primary'>Semanal</p><small class='text-muted'>Actualización</small></div></div>" +
             "<div class='col-6 mb-3'><div class='text-center'><p class='mb-0 fw-bold text-primary'>24/7</p><small class='text-muted'>Disponibilidad</small></div></div>" +
             "<div class='col-6 mb-3'><div class='text-center'><p class='mb-0 fw-bold text-primary'>Ilimitado</p><small class='text-muted'>Soporte</small></div></div>";
  document.getElementById("plataforma-stats").innerHTML = html;
}

function alternarServicios() {
  mostrandoTodos = !mostrandoTodos;
  mostrarServicios();
}

document.getElementById("toggle-servicios").addEventListener("click", alternarServicios);

mostrarPersona();
mostrarPlataforma();
mostrarServicios();
mostrarStats();
mostrarLinks();
