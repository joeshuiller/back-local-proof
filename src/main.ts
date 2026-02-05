import { createExpressServer } from "routing-controllers";
import 'dotenv/config';
import cors from 'cors';
import { UsersController } from "./controllers/UsersControllers";
import { ProductController } from "./controllers/ProductControllers";

let PORT = 3002;

// creates express app, registers all controller routes and returns you express app instance
const app = createExpressServer({
  cors: {
    origin: ['http://localhost:4200/','http://localhost:8888', 'http://127.0.0.1:8888', 'http://localhost:8100'],
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
  },
  routePrefix: "/bp", 

  controllers: [
   UsersController,
   ProductController
  ], // we specify controllers we want to use
});
// run express application on port 3000
app.listen(PORT, () => {
  console.log(`Servidor Iniciado`);
  console.log(`Host: http://localhost:${PORT}`);
  console.log(`Fecha/Hora: ${new Date().toLocaleString()}`);
});
