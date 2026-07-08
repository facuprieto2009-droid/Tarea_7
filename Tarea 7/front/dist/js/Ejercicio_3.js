const servidores = [
  { nombre: "Minecraft", usuarios: 45, online: true },
  { nombre: "Csgo", usuarios: 0, online: false },
  { nombre: "Terraria", usuarios: 12, online: true }
];

const verificarEstado = (servidor) => {
  switch (true) {
    case servidor.usuarios === 0:
      console.log(`Servidor ${servidor.nombre}: Servidor vacío`);
      break;
    
    case servidor.usuarios >= 1 && servidor.usuarios <= 20:
      console.log(`Servidor ${servidor.nombre}: Carga moderada`);
      break;
    
    default:
      console.log(`Servidor ${servidor.nombre}: Servidor lleno`);
  }
};

console.log("Iniciando escaneo de servidores...");
let i = 1;
while (i <= 3) {
  console.log(`Escaneando servidor ${i}...`);
  i++;
}
console.log("Escaneo completado.\n");

servidores.forEach(servidor => {
  if (servidor.online) {
    verificarEstado(servidor);
  }
});