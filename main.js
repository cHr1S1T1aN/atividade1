const comida = [
    {nome:"Burrito",origem:"Mexico"},
];

function atualizarLista() {
    const lista = document.getElementById("listaComida");
    lista.innerHTML = "";

    comida.forEach(item => {
        const li = document.createElement("li");
        li.textContent = `Nome: ${item.nome}, Origem: ${item.origem}`;
        lista.appendChild(li);
    });
}

function adicionar() {
    const nome = document.getElementById("nome").value;
    const origem = document.getElementById("origem").value;
    comida.push({
        nome, origem 
       });
    if (nome && origem) {
        comida.push({
             nome, origem 
            });
        atualizarLista();

        document.getElementById("nome").value = "";
        document.getElementById("origem").value = "";
    } else {
        alert("Por favor, preencha ambos os campos!");
    }
}
window.onload = atualizarLista;