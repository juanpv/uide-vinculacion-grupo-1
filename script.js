const boton = document.getElementById("boton");
const entrada = document.getElementById("entrada");

boton.addEventListener("click", function () {
  const texto = entrada.value;
  console.log(texto);
});
