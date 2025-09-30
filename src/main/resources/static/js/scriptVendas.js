let listaDeVendas = []

async function buscaFilmes(){
    listaDeVendas.length = 0;
    let url = "http://localhost:8080/vendas";
    
    const resposta = await fetch(url);
    
    if(!resposta.ok){
        alert("deu erro na requisição");
        throw new Error("deu erro");
    }
    
    const dados = await resposta.json();
    dados.forEach(venda => {
        let obj = {
            id: venda.id,
            data: venda.data,
            enderecoCliente: venda.enderecoCliente,
            nomeCliente: venda.nomeCliente,
            tipoPagamento: venda.tipoPagamento,
            total:venda.total,
            valorEntrega: venda.valorEntrega
        };
        
        listaDeVendas.push(obj);
    });
}

async function preencheTabelaVendas() {
    await buscaFilmes();

    const tabela = $("#corpoVendas"); 
    tabela.html(""); 

    if (listaDeVendas.length === 0) {
        tabela.append('<tr><td colspan="6" class="sem-dados">Nenhuma venda encontrada</td></tr>');
        return;
    }

    listaDeVendas.forEach((venda, index) => {
        let tr = document.createElement("tr");


        let tdCliente = document.createElement("td");
        tdCliente.textContent = venda.nomeCliente;
        tr.append(tdCliente);

        let tdEndereco = document.createElement("td");
        tdEndereco.textContent = venda.enderecoCliente;
        tr.append(tdEndereco);

        let tdData = document.createElement("td");
        tdData.textContent = venda.data;
        tr.append(tdData);


        let tdValorEntrega = document.createElement("td");
        if(venda.valorEntrega != null){
            tdValorEntrega.textContent = `R$ ${venda.valorEntrega.toFixed(2)}`;
        }else{
            tdValorEntrega.textContent = "00.0";
        }
        tr.append(tdValorEntrega);

        let tdPagamento = document.createElement("td");
        tdPagamento.textContent = venda.tipoPagamento;
        tr.append(tdPagamento);
        
        
        let tdTotal = document.createElement("td");
        if (venda.total != null) {
            tdTotal.textContent = `R$ ${venda.total.toFixed(2)}`;
        } else {
            tdTotal.textContent = "00.0";
        }
        tr.append(tdTotal);
        

        tabela.append(tr);
    });
}

$(document).ready(function() {
    preencheTabelaVendas();
});

