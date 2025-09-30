const urlBase = "http://localhost:8080/produtos";
let listaProdutos = [];


$(document).ready(function() {
    $("#btnCancelarEdicao").click(limparFormulario);
    $("#voltarMenu").on('click', function() {
        window.location.href = '/menu';
    });
    carregarProdutos();
    enviaForm();
});


function enviaForm() {
    $("#formProduto").submit(async function(e) {
        e.preventDefault();

        const produto = obterDadosFormulario();
        const id = $("#produtoId").val();

        if (id) {
            produto.id = parseInt(id);
            await atualizarProduto(produto);
        } else {
            await inserirProduto(produto);
        }

        limparFormulario();
        carregarProdutos();
    });
}


function obterDadosFormulario() {
    return {
        nome: $("#nomeProduto").val(),
        valor: parseFloat($("#valorProduto").val()),
        descricao: $("#descricaoProduto").val(),
        categoria: $("#categoriaProduto").val()
    };
}

async function carregarProdutos() {
    const tabelaBody = $("#corpoProdutos");
    tabelaBody.html(`<tr><td colspan="6" class="loading">Carregando...</td></tr>`);

    try {
        const dados = await $.getJSON(urlBase);
        listaProdutos = dados;
        preencheTabela();
    } catch (erro) {
        tabelaBody.html(`<tr><td colspan="6" class="erro-mensagem">Erro ao carregar produtos</td></tr>`);
    }
}


function preencheTabela() {
    const $tabelaBody = $("#corpoProdutos");
    $tabelaBody.empty();

    if (listaProdutos.length === 0) {
        $tabelaBody.html(`<tr><td colspan="6" class="sem-dados">Nenhum produto encontrado.</td></tr>`);
        return;
    }

    listaProdutos.forEach(prod => {
        const tr = $(`
            <tr>
                <td>${prod.id}</td>
                <td>${prod.nome}</td>
                <td>R$ ${Number(prod.valor).toFixed(2)}</td>
                <td>${prod.descricao}</td>
                <td>${prod.categoria}</td>
                <td class="acoes-produto">
                    <button class="botao-editar">✏️</button>
                    <button class="botao-excluir">🗑️</button>
                </td>
            </tr>
        `);

        tr.find(".botao-editar").click(() => editarProduto(prod.id));
        tr.find(".botao-excluir").click(() => excluirProduto(prod.id));

        $tabelaBody.append(tr);
    });
}


async function inserirProduto(produto) {
    try {
        await $.ajax({
            url: urlBase,
            method: "POST",
            contentType: "application/json",
            data: JSON.stringify(produto)
        });
        alert("Produto inserido com sucesso!");
    } catch (erro) {
        alert("Erro ao inserir produto");
    }
}

async function atualizarProduto(produto) {
    try {
        await $.ajax({
            url: `${urlBase}/${produto.id}`,
            method: "PUT",
            contentType: "application/json",
            data: JSON.stringify(produto)
        });
        alert("Produto atualizado com sucesso!");
    } catch (erro) {
        alert("Erro ao atualizar produto");
    }
}

async function excluirProduto(id) {
    if (!confirm("Deseja realmente excluir este produto?")) return;

    try {
        await $.ajax({
            url: `${urlBase}/${id}`,
            method: "DELETE"
        });
        alert("Produto excluído com sucesso!");
        carregarProdutos();
    } catch (erro) {
        alert("Erro ao excluir produto");
    }
}


function editarProduto(id) {
    const produto = listaProdutos.find(p => p.id === id);
    if (!produto) return;

    $("#produtoId").val(produto.id);
    $("#nomeProduto").val(produto.nome);
    $("#valorProduto").val(produto.valor);
    $("#descricaoProduto").val(produto.descricao);
    $("#categoriaProduto").val(produto.categoria);
}

function limparFormulario() {
    $("#produtoId").val("");
    $("#nomeProduto").val("");
    $("#valorProduto").val("");
    $("#descricaoProduto").val("");
    $("#categoriaProduto").val("");
}

function voltarMenu(){
    
}