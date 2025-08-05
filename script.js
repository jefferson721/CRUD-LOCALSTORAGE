let pedidos = JSON.parse(localStorage.getItem("pedidos")) || [];

function guardar() {
  const cliente = document.getElementById("cliente").value;
  const producto = document.getElementById("producto").value;
  const precio = document.getElementById("precio").value;
  const imagen = document.getElementById("imagen").value;
  const descripcion = document.getElementById("descripcion").value;

  if (!cliente || !producto || !precio || !imagen || !descripcion) {
    alert("Todos los campos son obligatorios.");
    return;
  }

  const pedido = { cliente, producto, precio, imagen, descripcion };

  const index = pedidos.findIndex(p => p.editing);
  if (index !== -1) {
    pedidos[index] = pedido;
  } else {
    pedidos.push(pedido);
  }

  pedidos = pedidos.map(p => ({ ...p, editing: false }));

  localStorage.setItem("pedidos", JSON.stringify(pedidos));
  limpiar();
  mostrar();
}

function mostrar() {
  const tabla = document.getElementById("tablaPedidos");
  tabla.innerHTML = "";

  pedidos.forEach((p, i) => {
    tabla.innerHTML += `
      <tr>
        <td>${i + 1}</td>
        <td>${p.cliente}</td>
        <td>${p.producto}</td>
        <td>$${p.precio}</td>
        <td><img src="${p.imagen}" alt="imagen"/></td>
        <td>${p.descripcion}</td>
        <td>
          <button class="btn-editar" onclick="editar(${i})">✏️</button>
          <button class="btn-eliminar" onclick="eliminar(${i})">🗑️</button>
        </td>
      </tr>
    `;
  });
}

function editar(index) {
  const p = pedidos[index];
  document.getElementById("cliente").value = p.cliente;
  document.getElementById("producto").value = p.producto;
  document.getElementById("precio").value = p.precio;
  document.getElementById("imagen").value = p.imagen;
  document.getElementById("descripcion").value = p.descripcion;

  pedidos = pedidos.map((pedido, i) => ({ ...pedido, editing: i === index }));
}

function eliminar(index) {
  if (confirm("¿Seguro que deseas eliminar este pedido?")) {
    pedidos.splice(index, 1);
    localStorage.setItem("pedidos", JSON.stringify(pedidos));
    mostrar();
  }
}

function limpiar() {
  document.getElementById("cliente").value = "";
  document.getElementById("producto").value = "";
  document.getElementById("precio").value = "";
  document.getElementById("imagen").value = "";
  document.getElementById("descripcion").value = "";
}

mostrar();
function buscar() {
  const filtro = document.getElementById("buscador").value.toLowerCase();
  const filas = document.querySelectorAll("#tablaPedidos tr");

  filas.forEach(fila => {
    const texto = fila.innerText.toLowerCase();
    fila.style.display = texto.includes(filtro) ? "" : "none";
  });
}

async function exportarPDF() {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  doc.setFontSize(18);
  doc.text("Listado de Pedidos", 70, 15);

  let y = 30;
  pedidos.forEach((p, i) => {
    doc.setFontSize(12);
    doc.text(`#${i + 1} - Cliente: ${p.cliente}`, 10, y);
    doc.text(`Producto: ${p.producto}`, 10, y + 7);
    doc.text(`Precio: $${p.precio}`, 10, y + 14);
    doc.text(`Descripción: ${p.descripcion}`, 10, y + 21);
    y += 30;

    if (y > 270) {
      doc.addPage();
      y = 20;
    }
  });

  doc.save("pedidos.pdf");
}
