package com.weblanchonete.lanchonete.Modelo;

import com.weblanchonete.lanchonete.Enums.TipoConta;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;


@Entity
@Table(name="tbuser")
public class Usuario {
    
    @Id
    @GeneratedValue(strategy =GenerationType.UUID)
    private String id;
    private String login;
    private String senha;
    private String email;
    
    @Enumerated(EnumType.STRING) 
    private TipoConta tipoConta;

    public Usuario() {
    }

    public Usuario(String login, String senha, String email, TipoConta tipoConta) {
        this.login = login;
        this.senha = senha;
        this.email = email;
        this.tipoConta = tipoConta;
    }


    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getLogin() {
        return login;
    }

    public void setLogin(String login) {
        this.login = login;
    }

    public String getSenha() {
        return senha;
    }

    public void setSenha(String senha) {
        this.senha = senha;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public TipoConta getTipoConta() {
        return tipoConta;
    }

    public void setTipoConta(TipoConta tipoConta) {
        this.tipoConta = tipoConta;
    }
    
    


    
    
}

