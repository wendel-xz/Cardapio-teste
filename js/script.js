
function adicionarCarrinho() {
    document.getElementById("mensagem")
        .textContent = "Produto adicionado!";
}
function verificarFuncionamento() {
    const agora = new Date();
    const hora = agora.getHours();

    const status = document.getElementById("status-restaurante");

    if (hora >= 9 && hora < 18) {
        status.textContent = "🟢 ABERTO AGORA";
        status.style.color = "green";
    } else {
        status.textContent = "🔴 FECHADO AGORA";
        status.style.color = "red";
    }
}

verificarFuncionamento();
setInterval(verificarFuncionamento, 60000);