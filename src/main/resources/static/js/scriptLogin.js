$(function () {
    $("form").on("submit", function () {
        var senhaCampo = $("#senhaUsuario");
        var senha = senhaCampo.val();
        senhaCampo.val(CryptoJS.MD5(senha).toString()); 
    });
});