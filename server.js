const net = require("net"); 
// Importa el módulo net para crear el servidor TCP

// Base de datos simulada de autores
let authors = [
  { name: "Borges", nationality: "Argentina" },
  { name: "Cortázar", nationality: "Argentina" }
];

// Base de datos simulada de editoriales
let publishers = [
  { name: "Planeta", country: "España" },
  { name: "Siglo XXI", country: "México" }
];

// Creación del servidor TCP
const server = net.createServer((socket) => {

  console.log("Cliente conectado"); 
  // Se ejecuta cuando un cliente se conecta

  // Escucha mensajes del cliente
  socket.on("data", (data) => {

    // Convertimos el mensaje a texto limpio
    const command = data.toString().replace(/\r?\n/g, "").trim().toUpperCase();

    console.log("Comando recibido:", command); 
    // Muestra el comando recibido

    // ===== COMANDO PING =====
    if (command === "PING") {
      socket.write("PONG"); 
      // Respuesta simple de conexión
    }

    // ===== LISTAR AUTORES =====
    else if (command === "GET AUTHORS") {
      socket.write(JSON.stringify(authors)); 
      // Envía lista de autores
    }

    // ===== AGREGAR AUTOR =====
    else if (command === "ADD AUTHOR") {
      authors.push({ name: "Nuevo Autor", nationality: "Desconocida" });
      socket.write("Autor agregado correctamente");
    }

    // ===== LISTAR EDITORIALES =====
    else if (command === "GET PUBLISHERS") {
      socket.write(JSON.stringify(publishers)); 
      // Envía editoriales
    }

    // ===== AGREGAR EDITORIAL =====
    else if (command === "ADD PUBLISHER") {
      publishers.push({ name: "Nueva Editorial", country: "Desconocido" });
      socket.write("Editorial agregada correctamente");
    }

    // ===== COMANDO NO RECONOCIDO =====
    else {
      socket.write("Error: comando no reconocido");
    }

  });

});

// El servidor escucha en el puerto 8080
server.listen(8080, () => {
  console.log("Servidor escuchando en el puerto 8080");
});