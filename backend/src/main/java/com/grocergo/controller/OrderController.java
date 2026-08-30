package com.grocergo.controller;

import com.grocergo.dto.BookingRequest;
import com.grocergo.model.Order;
import com.grocergo.service.OrderService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/orders")
@RequiredArgsConstructor
public class OrderController {

    private final OrderService orderService;

    @PostMapping
    public Order book(@Valid @RequestBody BookingRequest request) {
        return orderService.bookOrder(request);
    }

    @GetMapping("/{id}")
    public Order getOrder(@PathVariable Long id) {
        return orderService.getOrder(id);
    }

    @GetMapping("/{id}/track")
    public Order track(@PathVariable Long id, @RequestParam String phone) {
        return orderService.trackOrder(id, phone);
    }
}
