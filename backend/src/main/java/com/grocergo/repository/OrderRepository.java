package com.grocergo.repository;

import com.grocergo.model.Order;
import com.grocergo.model.OrderStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface OrderRepository extends JpaRepository<Order, Long> {
    List<Order> findByStatusNotIn(List<OrderStatus> statuses);

    // Guest order lookup: order id + phone number used at checkout
    Order findByIdAndPhone(Long id, String phone);
}
