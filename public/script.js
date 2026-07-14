async function subirPDF(){

let archivo=document.getElementById("pdf").files[0];

let form=new FormData();

form.append("pdf",archivo);


let respuesta=await fetch("/upload",{

method:"POST",
body:form

});


let data=await respuesta.json();

alert(data.mensaje);

}




async function preguntar(){

let pregunta=document.getElementById("pregunta").value;


let respuesta=await fetch("/chat",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({

message:pregunta

})

});


let data=await respuesta.json();


document.getElementById("respuesta").innerHTML=
data.reply;

}