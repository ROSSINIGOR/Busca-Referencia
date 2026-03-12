let medicamentos = []

fetch("medicamentos.json")
.then(res => res.json())
.then(data => medicamentos = data)

function normalizar(texto){
return texto
.toLowerCase()
.normalize("NFD")
.replace(/[\u0300-\u036f]/g,"")
}

function buscarMedicamento(){

let busca = document.getElementById("busca").value
busca = normalizar(busca)

let resultado = document.getElementById("resultado")
resultado.innerHTML = ""

if(busca.length === 0){
return
}

let encontrados = medicamentos.filter(m =>
normalizar(m.farmaco).includes(busca)
)

encontrados.forEach(m => {

let linha = `
<tr>
<td>${m.farmaco}</td>
<td>${m.medicamento_referencia}</td>
<td>${m.detentor}</td>
<td>${m.concentracao}</td>
<td>${m.forma_farmaceutica}</td>
</tr>
`

resultado.innerHTML += linha

})
}

document.getElementById("busca").addEventListener("keydown", function(event){

if(event.key === "Enter"){
buscarMedicamento()
}

})