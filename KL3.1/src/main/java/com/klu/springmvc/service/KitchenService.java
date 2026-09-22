package com.klu.springmvc.service;

import com.klu.springmvc.dto.OrderResponse;
import com.klu.springmvc.dto.UpdateStatusRequest;

import java.util.List;

public interface KitchenService {

    List<OrderResponse> getKitchenOrders();

    OrderResponse getKitchenOrderById(Long orderId);

    OrderResponse updateKitchenOrderStatus(Long orderId, UpdateStatusRequest request);
}