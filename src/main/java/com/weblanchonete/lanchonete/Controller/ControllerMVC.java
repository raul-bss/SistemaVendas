package com.weblanchonete.lanchonete.Controller;

import com.weblanchonete.lanchonete.Modelo.Usuario;
import com.weblanchonete.lanchonete.Service.UsuarioService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpSession;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;

@Controller
@RequestMapping("/")
public class ControllerMVC {

    @Autowired
    UsuarioService service;

    @GetMapping("/login")
    public String telaLogin(HttpServletRequest request) {
        HttpSession sessao = request.getSession(false);
        if (sessao != null && sessao.getAttribute("usuario") != null) {

            return "redirect:/menu";
        }
        return "login";
    }

    @PostMapping("/login")
    public String login(@RequestParam String login,
            @RequestParam String senha,
            HttpServletRequest request,
            Model model) {
        Usuario usuario = service.logar(login, senha);

        if (usuario != null) {
            HttpSession sessao = request.getSession();
            String tipoConta = usuario.getTipoConta().toString();

            sessao.setAttribute("tipoConta", tipoConta);
            sessao.setAttribute("usuario", usuario.getLogin());

            model.addAttribute("tipoConta", tipoConta);
            model.addAttribute("usuario", usuario.getLogin());

            return "menu";
        } else {
            model.addAttribute("mensagem", "Usuário ou senha inválidos!");
            return "login";
        }
    }

    @GetMapping("/menu")
    public String telaMenu(HttpServletRequest request, Model model) {
        HttpSession sessao = request.getSession(false); 
        if (sessao != null && sessao.getAttribute("tipoConta") != null) {
            model.addAttribute("tipoConta", sessao.getAttribute("tipoConta"));
            model.addAttribute("usuario", sessao.getAttribute("usuario"));
            return "menu";
        } else {
            model.addAttribute("mensagem", "Faça login para acessar o sistema.");
            return "login";
        }
    }


    @GetMapping("/admin")
    public String telaAdmin(HttpServletRequest request, Model model) {
        HttpSession sessao = request.getSession(false);

        if (sessao != null && "ADM".equals(sessao.getAttribute("tipoConta"))) {
            return "admin";
        } else {
            model.addAttribute("mensagem", "Acesso negado. Área exclusiva de administradores.");
            return "menu";
        }
    }

    @GetMapping("/logout")
    public String logout(HttpServletRequest request) {
        HttpSession sessao = request.getSession(false);
        if (sessao != null) {
            sessao.invalidate();
        }
        return "login";
    }

    @GetMapping("/pontodevenda")
    public String telaPontoDeVenda(HttpServletRequest request, Model model) {
        HttpSession sessao = request.getSession(false); 

        if (sessao != null && sessao.getAttribute("tipoConta") != null) {

            String tipoConta = (String) sessao.getAttribute("tipoConta");
            String usuario = (String) sessao.getAttribute("usuario");

            model.addAttribute("tipoConta", tipoConta);
            model.addAttribute("usuario", usuario);
            return "pontodevenda";
        } else {
            model.addAttribute("mensagem", "Faça login para acessar o Ponto de Venda.");
            return "login";
        }
    }

    @GetMapping("/vervendas")
    public String telaVendas(HttpServletRequest request, Model model) {
        HttpSession sessao = request.getSession(false);

        if (sessao != null && sessao.getAttribute("tipoConta") != null) {
            String tipoConta = (String) sessao.getAttribute("tipoConta");
            String usuario = (String) sessao.getAttribute("usuario");

            if (!tipoConta.equals("ADM")) {
                return "menu";
            }

            model.addAttribute("tipoConta", tipoConta);
            model.addAttribute("usuario", usuario);

            return "vendas";
        } else {

            return "login";
        }
    }

    @GetMapping("/verProdutos")
    public String telaProdutos(HttpServletRequest request, Model model) {
        HttpSession sessao = request.getSession(false);

        if (sessao != null && sessao.getAttribute("tipoConta") != null) {
            String tipoConta = (String) sessao.getAttribute("tipoConta");
            String usuario = (String) sessao.getAttribute("usuario");

            model.addAttribute("tipoConta", tipoConta);
            model.addAttribute("usuario", usuario);

            return "produtos";
        } else {

            return "login";
        }
    }
}
