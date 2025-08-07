let personas = JSON.parse(localStorage.getItem('personas')) || [];
let editIndex = null;

document.getElementById("formulario").addEventListener("submit", function (e) {
  e.preventDefault();

  const nombre = document.getElementById("nombre").value.trim();
  const edad = document.getElementById("edad").value;
  const correo = document.getElementById("correo").value.trim();
  const ciudad = document.getElementById("ciudad").value.trim();

  if (!nombre || !edad || !correo || !ciudad) {
    alert("Todos los campos son obligatorios");
    return;
  }

  const persona = { nombre, edad, correo, ciudad };

  if (editIndex === null) {
    personas.push(persona);
  } else {
    personas[editIndex] = persona;
    editIndex = null;
  }

  localStorage.setItem('personas', JSON.stringify(personas));
  mostrarPersonas();
  this.reset();
});

function mostrarPersonas(filtradas = null) {
  const lista = filtradas || personas;
  const tabla = document.getElementById("tablaPersonas");
  tabla.innerHTML = "";

  lista.forEach((p, index) => {
    tabla.innerHTML += `
      <tr>
        <td>${index + 1}</td>
        <td>${p.nombre}</td>
        <td>${p.edad}</td>
        <td>${p.correo}</td>
        <td>${p.ciudad}</td>
        <td>
          <button class="btn btn-warning btn-sm" onclick="editar(${index})">Editar</button>
          <button class="btn btn-danger btn-sm" onclick="eliminar(${index})">Eliminar</button>
        </td>
      </tr>`;
  });
}

function eliminar(index) {
  if (confirm("¿Estás seguro de eliminar a esta persona?")) {
    personas.splice(index, 1);
    localStorage.setItem('personas', JSON.stringify(personas));
    mostrarPersonas();
  }
}

function editar(index) {
  const persona = personas[index];
  document.getElementById("nombre").value = persona.nombre;
  document.getElementById("edad").value = persona.edad;
  document.getElementById("correo").value = persona.correo;
  document.getElementById("ciudad").value = persona.ciudad;
  editIndex = index;
}

document.getElementById("buscador").addEventListener("input", function () {
  const texto = this.value.toLowerCase();
  const filtradas = personas.filter(p => p.nombre.toLowerCase().includes(texto));
  mostrarPersonas(filtradas);
});

document.getElementById("btnPDF").addEventListener("click", function () {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  doc.text("Listado de Personas", 10, 10);

  let y = 20;
  personas.forEach((p, i) => {
    doc.text(`${i + 1}. ${p.nombre} | Edad: ${p.edad} | Correo: ${p.correo} | Ciudad: ${p.ciudad}`, 10, y);
    y += 10;
  });

  doc.save("personas.pdf");
});

mostrarPersonas();
