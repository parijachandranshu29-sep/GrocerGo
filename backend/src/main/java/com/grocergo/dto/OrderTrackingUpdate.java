package com.grocergo.dto;

import com.grocergo.model.OrderStatus;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class OrderTrackingUpdate {
    private Long orderId;
    private OrderStatus status;
}
