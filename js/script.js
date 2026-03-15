// Seleção de elementos
const form = document.querySelector("#multiplication-form");
const numberInput = document.querySelector("#number");
const limitInput = document.querySelector("#multiplicator");

const table = document.querySelector("#multiplication-operations");
const title = document.querySelector("#multiplication-title span");

// Criar tabuada
const createTable = (number, limit) => {

table.innerHTML = "";
title.textContent = number;

for(let i = 1; i <= limit; i++){

const result = number * i;

table.insertAdjacentHTML(
"beforeend",
`
<div class="row">
<div class="operation">${number} x ${i} =</div>
<div class="result">${result}</div>
</div>
`
);

}

};

// Evento
form.addEventListener("submit",(e)=>{

e.preventDefault();

const number = Number(numberInput.value);
const limit = Number(limitInput.value);

if(!number || !limit) return;

createTable(number,limit);

});