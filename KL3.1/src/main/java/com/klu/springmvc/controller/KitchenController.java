package com.klu.springmvc.controller;

import com.klu.springmvc.dto.OrderResponse;
import com.klu.springmvc.dto.UpdateStatusRequest;
import com.klu.springmvc.service.KitchenService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/kitchen")
public class KitchenController {

    private final KitchenService kitchenService;

    public KitchenController(KitchenService kitchenService) {
        this.kitchenService = kitchenService;
    }

    @GetMapping("/orders")
    public ResponseEntity<List<OrderResponse>> getKitchenOrders() {
        return ResponseEntity.ok(kitchenService.getKitchenOrders());
    }

    @GetMapping("/orders/{id}")
    public ResponseEntity<OrderResponse> getKitchenOrderById(
            @PathVariable Long id) {
        return ResponseEntity.ok(kitchenService.getKitchenOrderById(id));
    }

    @PutMapping("/orders/{id}/status")
    public ResponseEntity<OrderResponse> updateKitchenOrderStatus(
            @PathVariable Long id,
            @Valid @RequestBody UpdateStatusRequest request) {

        return ResponseEntity.ok(
                kitchenService.updateKitchenOrderStatus(id, request)
        );
    }
}