const urlAPI = 'http://localhost:8080';
const endpoit = `${urlAPI}/produtos`;

let produtosDisponiveis = [];
let carrinhoProdutos = [];


$(document).ready(function() {
    inicializarEventos();
    carregarProdutosDisponiveis();
    
    $(".radios").change(checaRadio);
    $("#finalizarVenda").click(finalizarVenda);
    $("#voltarMenu").click(voltar);
    checaRadio();
});

async function finalizarVenda(){
    if(carrinhoProdutos.length === 0){
        alert("Adicione produtos no carrinho!");
        return;
    }
    
    if(validaCampos()){
        await inserirVenda();
    }
}

async function inserirVenda() {
    var radioBalcao = $("#radioBalcao");
    var radioEntrega = $("#radioEntrega");
    
    var tipoPagamento;
    
    if (radioBalcao.is(":checked")){
        tipoPagamento =  "Venda Balcao";
    }

    if (radioEntrega.is(":checked")){
        tipoPagamento =  "Entrega";
    }
    
    
    
    const pagamento = $("#formaPagamento").val();
    let venda = {
        total: parseFloat($('#valorTotal').text()), 
        data: new Date().toLocaleDateString("pt-BR"),
        valorEntrega: parseFloat($("#valorEntrega").val()) || 0.0,
        nomeCliente: $("#nomeCliente").val(),
        enderecoCliente: $("#enderecoCliente").val(),
        tipoPagamento: pagamento
    };

    try {
        const resposta = await fetch("http://localhost:8080/vendas", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(venda)
        });

        if (!resposta.ok) {
            throw new Error("Erro ao salvar venda");
        }

        const dados = await resposta.json();
        console.log("Venda salva com sucesso:", dados);

        alert("Venda finalizada com sucesso! ID: " + dados.id);

        limparCarrinho();

    } catch (e) {
        console.error(e);
        alert("Erro ao finalizar venda!");
    }
}

function checaRadio(){
    var radioBalcao = $("#radioBalcao")
    var radioEntrega = $("#radioEntrega")
    
    if(radioBalcao.is(":checked")){
        $("#nomeCliente").prop('disabled', true);
        $("#nomeCliente").val("CLIENTE AVULSO")
        
        $("#enderecoCliente").prop('disabled', true);
        $("#enderecoCliente").val("CLIENTE AVULSO");
        
        
        $("#valorEntrega").prop('disabled', true);
        $("#valorEntrega").val("00.0");
        
    }
    
        if(radioEntrega.is(":checked")){
        $("#nomeCliente").prop('disabled', false);
        $("#nomeCliente").val("")
        
        $("#enderecoCliente").prop('disabled', false);
        $("#enderecoCliente").val("");
        
        
        $("#valorEntrega").prop('disabled', false);
        $("#valorEntrega").val("");
        
    }
    
    
}

function inicializarEventos() {
    $('#voltarMenu').click(() => window.location.href = 'menu.html');
    $('#atualizarProdutos').click(() => carregarProdutosDisponiveis());
    $('#limparCarrinho').click(() => {
        if (confirm('Deseja limpar todos os produtos do carrinho?')) limparCarrinho();
    });
}

function carregarProdutosDisponiveis() {
    $.ajax({
        url: endpoit,
        method: 'GET',
        timeout: 10000,
        success: function(response) {
            produtosDisponiveis = response;
            preencherTabelaProdutos();
        },
        error: function() {
            produtosDisponiveis = [
                { id: 1, nome: 'Deu erro no GET dos produtos', valor: 00, descricao: 'xxxx', categoria: 'xxxx' }
            ];
            preencherTabelaProdutos();
        }
    });
}

function preencherTabelaProdutos() {
    const tbody = $('#corpoProdutosVenda');
    tbody.empty();

    if (produtosDisponiveis.length === 0) {
        tbody.append(`<tr><td colspan="5" class="sem-dados">Nenhum produto disponível</td></tr>`);
        return;
    }

    produtosDisponiveis.forEach(produto => {
        tbody.append(`
            <tr data-id="${produto.id}">
                <td>${produto.nome}</td>
                <td>R$ ${formatarPreco(produto.valor)}</td>
                <td>${produto.descricao || ''}</td>
                <td>${produto.categoria || ''}</td>
                <td>
                    <button onclick="adicionarAoCarrinho(${produto.id})">➕</button>
                </td>
            </tr>
        `);
    });
}


function adicionarAoCarrinho(idProduto) {
    const produto = produtosDisponiveis.find(p => p.id === idProduto);
    if (!produto) return;

    console.log("caiu na parte de adicionar na lista: " + produto.valor);
    console.log("teste de conversao: " + Number(produto.valor));
    
    carrinhoProdutos.push({
        
        id: produto.id,
        nome: produto.nome,
        valor: Number(produto.valor), 
        descricao: produto.descricao,
        categoria: produto.categoria
    });

    atualizarTabelaCarrinho();
}

function atualizarTabelaCarrinho() {
    const tbody = $('#corpoCarrinho');
    tbody.empty();

    if (carrinhoProdutos.length === 0) {
        tbody.append(`<tr><td colspan="5" class="sem-dados">Nenhum produto selecionado</td></tr>`);
        $('#valorTotal').text('0,00');
        return;
    }

    let total = 0;

    carrinhoProdutos.forEach((item, index) => {
        total += item.valor;

        tbody.append(`
            <tr data-index="${index}">
                <td>${item.nome}</td>
                <td>R$ ${formatarPreco(item.valor)}</td>
                <td>${item.descricao || ''}</td>
                <td>${item.categoria || ''}</td>
                <td>
                    <button onclick="removerDoCarrinho(${index})">🗑️</button>
                </td>
            </tr>
        `);
    });

    $('#valorTotal').text(`${formatarPreco(total)}`);
    return total
}

function removerDoCarrinho(index) {
    carrinhoProdutos.splice(index, 1);
    atualizarTabelaCarrinho();
}

function limparCarrinho() {
    carrinhoProdutos = [];
    atualizarTabelaCarrinho();
}

function formatarPreco(preco) {
    const valor = Number(preco);
    return isNaN(valor) ? '0,00' : valor.toFixed(2).replace('.', ',');
}

function validaCampos() {
    var radioEntrega = $("#radioEntrega");
    
    if(radioEntrega.is(":checked")) {
        if ($("#nomeCliente").val().trim() === "") {
            $("#nomeCliente").focus();
            alert("Preencha o campo Nome do Cliente");
            return false;
        }

        if ($("#enderecoCliente").val().trim() === "") {
            $("#enderecoCliente").focus();
            alert("Preencha o campo Endereço");
            return false;
        }

        if ($("#valorEntrega").val().trim() === "") {
            $("#valorEntrega").focus();
            alert("Preencha o campo Valor Entrega");
            return false;
        }
    }
    
    return true;
}


function voltar(){
    if(carrinhoProdutos.length>0){
        if (confirm("Deseja voltar ? Tem item no carrinho.")) {
            window.location.href = "menu";
            return;
        }
    }else{       
        window.location.href = "menu";
    }
    
}
