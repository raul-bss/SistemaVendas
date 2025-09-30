$(function() {
    var tipoConta = $('body').data('tipo-conta');

    if (tipoConta === 'USER') {
        $('#verVendas').prop('disabled', true);
    }else{
        
        $('#verVendas').prop('disabled', false);
    }
    
    $('#sair').on('click', function() {
        window.location.href = '/logout';
    });
    
    $('#registrarVenda').on('click', function() {
        window.location.href = '/pontodevenda';
    });
    
    $('#verVendas').on('click', function() {
        window.location.href = '/vervendas';
    });
    
    $('#verProdutos').on('click', function() {
        window.location.href = '/verProdutos';
    });
    
});