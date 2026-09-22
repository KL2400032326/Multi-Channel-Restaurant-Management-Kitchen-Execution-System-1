package com.klu.springmvc.service.impl;

import com.klu.springmvc.dto.OrderResponse;
import com.klu.springmvc.dto.UpdateStatusRequest;
import com.klu.springmvc.exception.ResourceNotFoundException;
import com.klu.springmvc.model.Order;
import com.klu.springmvc.model.OrderStatus;
import com.klu.springmvc.repository.OrderRepository;
import com.klu.springmvc.service.KitchenService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class KitchenServiceImpl implements KitchenService {

    private final OrderRepository orderRepository;

    public KitchenServiceImpl(OrderRepository orderRepository) {
        this.orderRepository = orderRepository;
    }

    @Override
    @Transactional(readOnly = true)
    public List<OrderResponse> getKitchenOrders() {

        return orderRepository.findAllByOrderByCreatedAtDesc()
                .stream()
                .filter(order ->
                        order.getStatus() == OrderStatus.PLACED ||
                        order.getStatus() == OrderStatus.CONFIRMED ||
                        order.getStatus() == OrderStatus.PREPARING ||
                        order.getStatus() == OrderStatus.READY
                )
                .map(OrderResponse::fromEntity)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public OrderResponse getKitchenOrderById(Long orderId) {

        Order order = orderRepository.findById(orderId)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Kitchen order not found with id: " + orderId
                        )
                );

        return OrderResponse.fromEntity(order);
    }

    @Override
    public OrderResponse updateKitchenOrderStatus(
            Long orderId,
            UpdateStatusRequest request) {

        Order order = orderRepository.findById(orderId)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Kitchen order not found with id: " + orderId
                        )
                );

        order.setStatus(request.getStatus());

        Order updatedOrder = orderRepository.save(order);

        return OrderResponse.fromEntity(updatedOrder);
    }
}