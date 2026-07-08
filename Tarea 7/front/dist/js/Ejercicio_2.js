const bibliotecaSteam = [
  { nombre: "Hollow Knight", precio: 300 },
  { nombre: "Elden Ring", precio: 2000 },
  { nombre: "Celeste", precio: 450 }
];

const mostrarJuego = (juego) => {
  let mensaje = `El juego ${juego.nombre} cuesta $${juego.precio}`;
  
  if (juego.precio < 500) {
    mensaje += " ¡Oferta!";
  }
  
  console.log(mensaje);
};

bibliotecaSteam.forEach(mostrarJuego);

