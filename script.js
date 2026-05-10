function mostrarMensaje() {
  const mensaje = document.getElementById("mensaje");

  mensaje.innerHTML = "Tía Yaneth, usted es una bendición para nuestra familia. Que Dios la llene de salud, amor y felicidad siempre.";

  crearCorazones();
}

function crearCorazones() {
  for (let i = 0; i < 15; i++) {
    let corazon = document.createElement("div");
    corazon.classList.add("corazon");
    corazon.innerHTML = "❤";

    corazon.style.left = Math.random() * 100 + "vw";
    corazon.style.animationDuration = Math.random() * 2 + 3 + "s";

    document.body.appendChild(corazon);

    setTimeout(() => {
      corazon.remove();
    }, 5000);
  }
}