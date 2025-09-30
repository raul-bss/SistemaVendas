/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package com.weblanchonete.lanchonete.Service;

import com.weblanchonete.lanchonete.Modelo.Venda;
import com.weblanchonete.lanchonete.Repository.VendaRepositorio;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class VendaService {
    @Autowired
    private VendaRepositorio repositorio;
    

    public Venda inserirVenda(Venda venda) {
        try{
            return repositorio.save(venda);
        }catch(Exception e){
            return null;
        }
    }

    public Venda atualizarVenda(Integer id, Venda novoVenda) {
        try{
            Optional<Venda> vendaExistente = repositorio.findById(id);
            if (vendaExistente.isPresent()) {
                Venda venda = vendaExistente.get();
                venda.setTotal(novoVenda.getTotal());
                venda.setData(novoVenda.getData());
                venda.setValorEntrega(novoVenda.getValorEntrega());
                venda.setNomeCliente(novoVenda.getNomeCliente());
                venda.setEnderecoCliente(novoVenda.getEnderecoCliente());
                venda.setTipoPagamento(novoVenda.getTipoPagamento());
                
                return repositorio.save(venda);
            } else {
                return null; 
            }
        }catch(Exception e){
            return null;
        }
    }

    public boolean deletarVenda(Integer id) {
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


    public List<Venda> buscarTodos() {
        try{
            return repositorio.findAll();
        }catch(Exception e){
            return new ArrayList<Venda>();
        }
    }


    public Venda buscarPorId(Integer id) {
        return repositorio.findById(id).orElse(null);
    }
}
