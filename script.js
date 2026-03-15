const app = document.getElementById('app')
let svarGreier = document.getElementById('svarApp')
let originalpris = 0;
let rabatt = 0;
let svar = "";


updateView()

function updateView(){
app.innerHTML = /*HTML*/ `
<input placeholder = "Originalpris" onchange = "savePris(this.value)">
<br>
<input placeholder = "Rabatt" onchange = "saveRabatt(this.value)">%
<br>
<button onclick = "regnUtSvar()">Regn ut?</button>
`
}


function savePris(value) {
    originalpris = value;
    console.log(value)
}

function saveRabatt(value) {
    rabatt = value;
    console.log(value)  
}

function regnUtSvar() {
    prosent = rabatt /= 100
    prosent *= originalpris
    console.log(prosent)
    svar = originalpris -= prosent;
    
    svarGreier.innerHTML = /*HTML*/ `
    Ny pris: ${svar}
    `
}