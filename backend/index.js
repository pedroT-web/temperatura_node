const express = require("express")
const app = express()
require("dotenv").config()
const cors = require("cors");
app.use(cors());

const APIKEY = process.env.KEY

app.get("/clima/:cidade", async (req, res) => {
    const cidade = req.params.cidade
    const url = `http://api.weatherapi.com/v1/forecast.json?key=${APIKEY}&q=${cidade}&days=14&aqi=no&alerts=yes`

    const resposta = await fetch(url, { method: "GET" })
    const status = resposta.status
    if(status == 200){
        const dados = await resposta.json()
        res.json(dados)
    }else if(status == 401){
        res.status(401)
    }
})

app.listen(3000)
