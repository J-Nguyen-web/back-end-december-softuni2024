import { Router } from "express";
import homeController from "./controllers/homeController.js";
import userController from "./controllers/userController.js";
import volcanoController from "./controllers/volcanoController.js";

const routes = Router();

routes.use(homeController);
routes.use('/user', userController);
routes.use('/volcano', volcanoController);

// ВИНАГИ СЛЕД ВСИЧКИ ДРУГИ МАРШРУТИ
routes.all('*url', (req, res) => {
    res.render('404')
})

export default routes;