const nombres = [];

function adicionarNombre() {
  const input = document.getElementById("nombreInput");
  const nombre = input.value.trim();

  if (nombre === "") {
    alert("Por favor, ingresá un nombre válido.");
    return;
  }

  nombres.push(nombre);
  actualizarLista();
  input.value = "";
  input.focus();
}

function actualizarLista() {
  const lista = document.getElementById("listaNombres");
  lista.innerHTML = "";

  for (let i = 0; i < nombres.length; i++) {
    const li = document.createElement("li");
    li.textContent = nombres[i];
    lista.appendChild(li);
  }
}

function sortearAmigo() {
  if (nombres.length === 0) {
    alert("Primero debés adicionar al menos un nombre.");
    return;
  }

  const indiceSorteado = Math.floor(Math.random() * nombres.length);
  const nombreSorteado = nombres[indiceSorteado];

  const resultado = document.getElementById("resultado");
  resultado.textContent = `🎉 El amigo secreto es: ${nombreSorteado}`;
}







