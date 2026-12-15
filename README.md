# API de tareas

Servicio HTTP que guarda tareas en memoria. Puedes comprobar el servidor en `/` y consultar la lista en `GET /tasks`.

**Tecnologías** · Node.js y Express.

## Cómo ejecutarlo

~~~sh
cd task-manager-api
npm ci
node index.js
~~~

Abre [la lista de tareas](http://localhost:3000/tasks). En `POST /tasks`, la llamada a `res.jason` impide devolver la respuesta correctamente.

## Captura

![Respuestas del servidor y de la lista de tareas](captura.png)
