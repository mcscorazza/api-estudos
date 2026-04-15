import express from 'express'
import { routes } from './routes/index.js';

const app = express();

app.use('/api', routes)

app.listen(3000, '0.0.0.0', () => { console.log("API rodando na porta 3000!")})