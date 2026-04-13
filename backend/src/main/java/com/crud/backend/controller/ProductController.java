package com.crud.backend.controller;

import com.crud.backend.entity.Product;
import com.crud.backend.service.ProductService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import java.math.BigDecimal;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/products")
@CrossOrigin(origins = "http://localhost:5174")
@Validated
public class ProductController {

    @Autowired
    private ProductService productService;

    @PostMapping
    public ResponseEntity<Map<String, Object>> createProduct(@Valid @RequestBody Map<String, Object> productData) {
        Product product = new Product();
        product.setNombre((String) productData.get("nombre"));
        product.setPrecio(new BigDecimal(productData.get("precio").toString()));
        product.setCategoria((String) productData.get("categoria"));
        if (productData.get("stock") != null) {
            product.setStock(Integer.parseInt(productData.get("stock").toString()));
        }
        product.setDescripcion((String) productData.get("descripcion"));

        Product savedProduct = productService.createProduct(product);

        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("message", "Producto creado exitosamente");
        response.put("data", savedProduct);

        return ResponseEntity.ok(response);
    }
}