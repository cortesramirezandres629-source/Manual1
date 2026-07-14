const express = require('express');
const cors = require('cors');
const axios = require('axios');
const fs = require('fs');
const multer = require('multer');
const pdf = require('pdf-parse');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

const upload = multer({ dest: 'uploads/' });

let conocimientoPDF = "";


// SUBIR PDF
app.post('/upload', upload.single('pdf'), async (req, res) => {

    try {

        const dataBuffer = fs.readFileSync(req.file.path);

        const data = await pdf(dataBuffer);

        conocimientoPDF = data.text;

        console.log("PDF cargado correctamente");

        res.json({
            mensaje: "PDF aprendido correctamente"
        });

    } catch(error){

        console.log(error);

        res.status(500).json({
            error:"No se pudo leer PDF"
        });
    }

});


// CHAT CON PDF
app.post('/chat', async(req,res)=>{

    const pregunta = req.body.message;


    const prompt = `
Eres un asistente experto.
Responde usando solamente la información del siguiente PDF.

DOCUMENTO:
${conocimientoPDF.substring(0,6000)}

PREGUNTA:
${pregunta}

Respuesta:
`;


try{

const response = await axios.post(
'http://127.0.0.1:11434/api/generate',
{
model:'llama3.2',
prompt:prompt,
stream:false
});


res.json({
reply:response.data.response
});


}catch(error){

res.status(500).json({
error:"Error con Ollama"
});

}

});



app.listen(8501,()=>{

console.log(
"Servidor en http://localhost:8501"
);

});