/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package com.weblanchonete.lanchonete.Service;

import com.weblanchonete.lanchonete.Modelo.Produto;
import com.weblanchonete.lanchonete.Repository.ProdutoRepositorio;
import com.weblanchonete.lanchonete.Repository.UsuarioRepositorio;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class ProdutoService {
    
    @Autowired
    private ProdutoRepositorio repositorio;
    

    public Produto inserirProduto(Produto produto) {
        try{
            return repositorio.save(produto);
        }catch(Exception e){
            return null;
        }
    }

    public Produto atualizarProduto(Integer id, Produto novoProduto) {
        try{
            Optional<Produto> produtoExistente = repositorio.findById(id);
            if (produtoExistente.isPresent()) {
                Produto produto = produtoExistente.get();
                produto.setNome(novoProduto.getNome());
                produto.setValor(novoProduto.getValor());
                produto.setDescricao(novoProduto.getDescricao());
                produto.setCategoria(novoProduto.getCategoria());
                return repositorio.save(produto);
            } else {
                return null; 
            }
        }catch(Exception e){
            return null;
        }
    }

    public boolean deletarProduto(Integer id) {
        try{
            if (repositorio.existsById(id)) {
                repositorio.deleteById(id);
                return true;
            } else {
                return false;
            }        
        }catch(Exception e){
            return false;
        }
    }


    public List<Produto> buscarTodos() {
        try{
            return repositorio.findAll();
        }catch(Exception e){
            return new ArrayList<Produto>();
        }
    }


    public Produto buscarPorId(Integer id) {
        return repositorio.findById(id).orElse(null);
    }
}
