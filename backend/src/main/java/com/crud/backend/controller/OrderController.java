package com.crud.backend.controller;

import com.crud.backend.entity.Order;
import com.crud.backend.service.OrderService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import java.math.BigDecimal;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "http://localhost:5174")
@Validated
public class OrderController {

    @Autowired
    private OrderService orderService;

    @PostMapping
    public ResponseEntity<Map<String, Object>> createOrder(@Valid @RequestBody Map<String, Object> orderData) {
        Order order = new Order();
        order.setCliente((String) orderData.get("cliente"));
        order.setProducto((String) orderData.get("producto"));
        order.setCantidad(Integer.parseInt(orderData.get("cantidad").toString()));
        if (orderData.get("precioUnitario") != null) {
            order.setPrecioUnitario(new BigDecimal(orderData.get("precioUnitario").toString()));
        }
        order.setMetodoPago((String) orderData.get("metodoPago"));
        order.setPrioridad((String) orderData.get("prioridad"));
        order.setDireccion((String) orderData.get("direccion"));

        Order savedOrder = orderService.createOrder(order);

        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("message", "Orden creada exitosamente");
        response.put("data", savedOrder);

        return ResponseEntity.ok(response);
    }
}