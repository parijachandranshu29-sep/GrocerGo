package com.grocergo.service;

import com.grocergo.model.Order;
import com.grocergo.model.OrderStatus;
import com.grocergo.repository.OrderRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Duration;
import java.time.LocalDateTime;
import java.util.List;

/**
 * Stands in for a real fulfillment/delivery team. Auto-advances every order through
 * BOOKED -> CONFIRMED -> OUT_FOR_DELIVERY -> DELIVERED on a timer, broadcasting each
 * change live over WebSocket so the tracking page updates without a refresh.
 */
@Service
@RequiredArgsConstructor
public class DeliverySimulationService {

    private final OrderRepository orderRepository;
    private final OrderService orderService;

    private static final Duration CONFIRM_AFTER = Duration.ofSeconds(10);
    private static final Duration DISPATCH_AFTER = Duration.ofSeconds(15);
    private static final Duration DELIVER_AFTER = Duration.ofSeconds(25);

    @Scheduled(fixedDelayString = "${app.delivery.simulation.tick-ms:3000}")
    @Transactional
    public void tick() {
        List<Order> active = orderRepository.findByStatusNotIn(
                List.of(OrderStatus.DELIVERED, OrderStatus.CANCELLED));

        for (Order order : active) {
            LocalDateTime lastChange = order.getStatusHistory().isEmpty()
                    ? order.getCreatedAt()
                    : order.getStatusHistory().get(order.getStatusHistory().size() - 1).getTimestamp();
            Duration since = Duration.between(lastChange, LocalDateTime.now());

            switch (order.getStatus()) {
                case BOOKED -> {
                    if (since.compareTo(CONFIRM_AFTER) >= 0) orderService.updateStatus(order, OrderStatus.CONFIRMED);
                }
                case CONFIRMED -> {
                    if (since.compareTo(DISPATCH_AFTER) >= 0) orderService.updateStatus(order, OrderStatus.OUT_FOR_DELIVERY);
                }
                case OUT_FOR_DELIVERY -> {
                    if (since.compareTo(DELIVER_AFTER) >= 0) orderService.updateStatus(order, OrderStatus.DELIVERED);
                }
                default -> { }
            }
        }
    }
}
