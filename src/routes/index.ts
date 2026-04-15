import { Router } from "express";

const routes = Router();

routes.get('/users', (req, res) => {
    res.json({ "response": "SUCCESS" });
});

export { routes }