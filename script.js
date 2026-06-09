let horasInput = document.querySelector ("#horas")
let minutosInput = document.querySelector ("#minutos")
let segundosInput = document.querySelector ("#segundos")


setInterval(() => {
    
    let date = new Date();
    let horas = date.getHours();
    let minutos = date.getMinutes();
    let segundos = date.getSeconds();
    
    horasInput.innerHTML = horas
    minutosInput.innerHTML = minutos
    segundosInput.innerHTML = segundos

    if(horas < 10){
        horasInput.innerHTML = `0${horas}`;
    }
     if(minutos < 10){
        minutosInput.innerHTML = `0${minutos}`;
    }
     if(segundos < 10){
        segundosInput.innerHTML = `0${segundos}`;
    }
}, 1000);