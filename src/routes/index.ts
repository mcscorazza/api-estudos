import { Router } from "express";
import { usersRoute } from "./users.route.js";

const routes = Router();

routes.get('/users', usersRoute);

export { routes }