package com.grocergo.service;

import com.grocergo.dto.BookingRequest;
import com.grocergo.dto.OrderTrackingUpdate;
import com.grocergo.model.*;
import com.grocergo.repository.OrderRepository;
import com.grocergo.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class OrderService {

    private final OrderRepository orderRepository;
    private final ProductRepository productRepository;
    private final SimpMessagingTemplate messagingTemplate;

    public Order bookOrder(BookingRequest request) {
        Order order = new Order();
        order.setCustomerName(request.getCustomerName());
        order.setPhone(request.getPhone());
        order.setDeliveryAddress(request.getDeliveryAddress());
        order.setStatus(OrderStatus.BOOKED);

        double total = 0;
        for (BookingRequest.CartItemDto itemDto : request.getItems()) {
            Product product = productRepository.findById(itemDto.getProductId())
                    .orElseThrow(() -> new RuntimeException("Product not found: " + itemDto.getProductId()));

            OrderItem item = new OrderItem();
            item.setOrder(order);
            item.setProductId(product.getId());
            item.setProductName(product.getName());
            item.setPrice(product.getPrice());
            item.setQuantity(itemDto.getQuantity());
            order.getItems().add(item);

            total += product.getPrice() * itemDto.getQuantity();
        }
        order.setTotalAmount(total);
        order.getStatusHistory().add(new OrderStatusHistory(order, OrderStatus.BOOKED));

        return orderRepository.save(order);
    }

    public Order getOrder(Long id) {
        return orderRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Order not found: " + id));
    }

    public Order trackOrder(Long id, String phone) {
        Order order = orderRepository.findByIdAndPhone(id, phone);
        if (order == null) throw new RuntimeException("No order found for that order ID and phone number");
        return order;
    }

    public void updateStatus(Order order, OrderStatus newStatus) {
        order.setStatus(newStatus);
        order.getStatusHistory().add(new OrderStatusHistory(order, newStatus));
        orderRepository.save(order);
        broadcast(order);
    }

    public void broadcast(Order order) {
        OrderTrackingUpdate update = new OrderTrackingUpdate(order.getId(), order.getStatus());
        messagingTemplate.convertAndSend("/topic/orders/" + order.getId(), update);
    }
}
