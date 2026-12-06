const express = require('express');
const app =express();
const port = 3000;

app.get('/mensaje', (req,res)=>{
    res.json({
        mensaje: 'Hola desde el servidor'
    });
    
});
app.get('/datos', (req,res)=>{
    res.send({
        datos: 'Hola soy Hugo Mendoza y esta es mi actividad de Desarrollo Basado en Plataformas' 
    });
});
app.listen(port,()=>{
    console.log(`Servidor ejecutandose en http://localhost:${port}`);
});
