/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Interface.java to edit this template
 */
package com.weblanchonete.lanchonete.Repository;

import com.weblanchonete.lanchonete.Modelo.Venda;
import org.springframework.data.jpa.repository.JpaRepository;

/**
 *
 * @author raul_
 */
public interface VendaRepositorio extends JpaRepository<Venda, Integer>{
    
}
