import express from 'express'

const app = express();

app.get('/', (req, res) => {
    res.json({ "response": "SUCCESS" });
});

app.listen(3000, '0.0.0.0', () => { console.log("API rodando na porta 3000!")})