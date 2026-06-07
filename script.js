// ===========================
// LOGIN / CADASTRO
// ===========================
function cadastrar() {
    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const senha = document.getElementById("senha").value;

    if (!nome || !email || !senha) {
        alert("Preencha todos os campos!");
        return;
    }

    const user = { nome, email, senha };
    localStorage.setItem("user", JSON.stringify(user));

    alert("Cadastro realizado!");
    window.location.href = "login.html";
}

function logar() {
    const email = document.getElementById("email").value;
    const senha = document.getElementById("senha").value;

    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
        alert("Nenhum usuário cadastrado!");
        return;
    }

    if (email === user.email && senha === user.senha) {
        alert("Login concluído!");
        window.location.href = "index.html";
    } else {
        alert("E-mail ou senha incorretos!");
    }
}

function logout() {
    localStorage.removeItem("user");
    window.location.href = "login.html";
}

// ===========================
// LOJA / CARRINHO / ESTOQUE
// ===========================

// Estoque inicial
let estoque = {
    "Cupcake de Chocolate": 10,
    "Bolo de Morango": 5,
    "Cookie": 20,
    "Torta de Limão": 8
};

let total = 0;

// Adiciona produto ao carrinho
function addCarrinho(nome, preco) {
    if (estoque[nome] > 0) {
        const lista = document.getElementById("listaCarrinho");
        const item = document.createElement("li");
        item.textContent = `${nome} - R$ ${preco.toFixed(2)}`;
        lista.appendChild(item);

        total += preco;
        document.getElementById("total").textContent = total.toFixed(2);

        // Atualiza estoque
        estoque[nome] -= 1;
        atualizarEstoque();
    } else {
        alert(`${nome} está fora de estoque!`);
    }
}

// Atualiza visual do estoque
function atualizarEstoque() {
    for (const produto in estoque) {
        const span = document.getElementById(`estoque-${produto}`);
        if(span) {
            span.textContent = `Estoque: ${estoque[produto]}`;
        }
    }
}

// Finaliza compra
function finalizarCompra() {
    if (total === 0) {
        alert("Seu carrinho está vazio!");
    } else {
        alert(`Compra finalizada! Total: R$ ${total.toFixed(2)}`);
        document.getElementById("listaCarrinho").innerHTML = '';
        total = 0;
        document.getElementById("total").textContent = total.toFixed(2);
    }
}

// Entrada/Saída manual de estoque
function alterarEstoque(produto, quantidade) {
    if(estoque[produto] !== undefined) {
        estoque[produto] += quantidade;
        if(estoque[produto] < 0) estoque[produto] = 0;
        atualizarEstoque();
    }
}

