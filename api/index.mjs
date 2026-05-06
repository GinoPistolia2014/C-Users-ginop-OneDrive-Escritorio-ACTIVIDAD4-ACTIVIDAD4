import express from 'express'
const PUERTO = 4321
const app = express()

app.get('/usuario', (req, res) => {
    res.json({ codigo: 5183 })
})

app.listen(PUERTO, () => {
    console.log('API 4321 activa')
})