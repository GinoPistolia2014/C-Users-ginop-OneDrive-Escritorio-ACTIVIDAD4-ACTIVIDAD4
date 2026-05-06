import express from 'express'
const PUERTO = 3000
const app = express()

const validacionCodigo = async (req, res, next) => {
    try {
        const codigo = Number(req.params.codigo);
        const respuesta = await fetch('http://localhost:4321/usuario');
        const usuario = await respuesta.json();

        console.log("Datos API:", usuario, "Código URL:", codigo);

        if (usuario.codigo === codigo) {
            return next();
        }
        return res.status(401).json({ mensaje: 'El codigo es incorrecto' });
    } catch (error) {
        return res.status(500).json({ mensaje: 'Error: API apagada' });
    }
}

app.get('/:codigo', validacionCodigo, (req, res) => {
    res.status(200).json({ mensaje: 'El codigo es correcto' })
})

app.listen(PUERTO, () => console.log('Servidor 3000 activo'));