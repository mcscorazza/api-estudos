import express from "express"
import { rotas } from "./routes/index.js";

const app = express()
app.use('/api', rotas)

const PORT = Number(process.env.PORT) || 3000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`API Rodando na porta: ${PORT}`)
})
