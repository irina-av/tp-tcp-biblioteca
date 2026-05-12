# Proyecto API TCP - Biblioteca

## 📌 Descripción
Este proyecto implementa una API TCP utilizando Node.js.  
Permite gestionar autores y editoriales mediante comandos enviados desde un cliente TCP.

---

## 👩🏼‍💻Cómo ejecutar el proyecto

### 1. Iniciar el servidor
En una terminal ejecutar:

```bash
node server.js

2. 2. Iniciar el cliente

En otra terminal ejecutar: node client.js

💬 Comandos disponibles

✔️ Ping de conexión: 
    PING
    PONG
📚 Obtener autores:
    GET AUTHORS
➕ Agregar autor:
    ADD AUTHOR
Respuesta:
Autor agregado correctamente    
🏢 Obtener editoriales:
    GET PUBLISHERS
➕ Agregar editorial 
    ADD PUBLISHER
Respuesta:
Editorial agregada correctamente
⚠️ Manejo de errores
Si el comando no existe:
Error: comando no reconocido