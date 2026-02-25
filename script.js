function clickBoton(){
    const respuestas = [
        "Si",
        "No",
        "Pregunta otra vez",
        "Imposible",
    ];
    const numeralAleatorio = Math.floor(Math.random()*respuestas.length);
    document.getElementById("respuesta").textContent=respuestas[numeralAleatorio];
    }