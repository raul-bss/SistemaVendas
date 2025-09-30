/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package com.weblanchonete.lanchonete.Service;

import com.weblanchonete.lanchonete.Modelo.Usuario;
import com.weblanchonete.lanchonete.Repository.UsuarioRepositorio;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

/**
 *
 * @author raul_
 */
@Service
public class UsuarioService {
    
    @Autowired
    private UsuarioRepositorio repositorio;
    
    public Usuario logar(String login, String senha){
        Usuario usuario;
        try{
            
             usuario = repositorio.login(login, senha).orElseThrow(() -> new Exception());
            
            return usuario;
            
        }catch(Exception e){
            System.out.println(e.getMessage());
            System.out.println("USUARIO VAZIO");
            e.printStackTrace();
            return null;
        }
    }
}
