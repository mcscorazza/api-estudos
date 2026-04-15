import { Router } from "express";

const usersRoute = Router();

usersRoute.get('/', (req, res) =>{
    res.json({ 'response': 'SUCCESS'});
})

export { usersRoute };