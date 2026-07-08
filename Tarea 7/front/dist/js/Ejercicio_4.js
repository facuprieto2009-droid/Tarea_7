let hp = 1000;

const vidaJefe = document.getElementById("vidaJefe");
const barraVida = document.getElementById("barraVida");
const btnAtacar = document.getElementById("btnAtacar");
const jefeImagen = document.getElementById("jefeImagen");

function actualizarImagen() {
  if (hp <= 0) {
    jefeImagen.src = "dist/assets/Muerto.jpeg";
    jefeImagen.style.borderColor = "blue";
  } 
  else if (hp <= 363) {
    jefeImagen.src = "dist/assets/Casi_Muerto.jpeg";
    jefeImagen.style.borderColor = "#00eeff";
  } 

  else if (hp <= 608) {
    jefeImagen.src = "dist/assets/Medio_Vivo.jpeg";
    jefeImagen.style.borderColor = "#c90101";
  }
  else {
    jefeImagen.src = "dist/assets/Vivo.jpeg";
  }
}

btnAtacar.addEventListener("click", () => {
  hp -= 49;

  vidaJefe.innerText = `Vida del Jefe: ${hp} HP`;

  barraVida.value = hp;

  actualizarImagen();

  if (hp <= 0) {
    vidaJefe.innerText = "Jefe Derrotado";
    vidaJefe.style.color = "blue";
    
    btnAtacar.disabled = true;
    btnAtacar.innerText = "Victoria Obtenida";
  }
});

actualizarImagen();