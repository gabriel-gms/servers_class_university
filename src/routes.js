import express from "express";
import controllerProd from "./controller/controllerProd.js";

const routes = express.Router();
 
routes.get('/', controllerProd.raiz);
routes.get('/produtos', controllerProd.produtos);

export default routes;