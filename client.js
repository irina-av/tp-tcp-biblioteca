const net = require("net");
const readline = require("readline");

const client = net.createConnection({
  port: 8080
}, () => {
  console.log("Conectado al servidor");
});

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

client.on("data", (data) => {
  console.log("Servidor:", data.toString());
});

client.on("end", () => {
  console.log("Desconectado del servidor");
});

client.on("error", (error) => {
  console.log("Error:", error.message);
});

const askCommand = () => {
  rl.question("Escribí un comando: ", (command) => {
    client.write(command);
    askCommand();
  });
};

askCommand();