import express from "express";
import routes from "./src/routes.js";

const app = express();
app.use(routes);

routes.get('/ping', async (req, res) => {
    return res.send('pong');
});


app.listen(3344, () => console.log("Rodando na porta 3344 !!!!!"));