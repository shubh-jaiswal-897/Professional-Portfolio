/* ==========================================================================
   CODE SNIPPETS & ZERO-GRAVITY CARDS CONTROLLER
   ========================================================================== */

export const CODE_SNIPPETS = {
  python: `# Samachar India API Stream (Python / Django REST Framework)
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status

class SamacharIndiaStream(APIView):
    """
    Live News headlines aggregator view categorized into:
    Politics, Business, Tech, and Sports.
    """
    def get(self, request):
        category = request.GET.get('cat', 'tech')
        headlines = NewsAggregator.fetch_top_headlines(category=category)
        return Response({
            'status': 'success',
            'category': category,
            'count': len(headlines),
            'data': headlines
        }, status=status.HTTP_200_OK)`,

  django: `# Restaurant Inventory POS Controller (Django Backend)
from django.shortcuts import get_object_or_404
from django.http import JsonResponse
from django.contrib.auth.decorators import login_required
from .models import Table, Invoice, OrderItem

@login_required
@role_required(['Manager', 'Cashier'])
def process_table_bill(request, table_id):
    """
    Generates tax-inclusive invoice for specified table with RBAC checks.
    """
    table = get_object_or_404(Table, id=table_id)
    items = OrderItem.objects.filter(table=table, status='SERVED')
    invoice = table.calculate_totals(tax_rate=0.05)
    invoice.status = 'PAID'
    invoice.save()
    table.is_occupied = False
    table.save()
    return JsonResponse({
        'status': 'success',
        'bill_no': invoice.code,
        'total_amount': invoice.grand_total
    })`,

  c: `// Low-Level Dynamic Memory Allocator (C Language)
#include <stdio.h>
#include <stdlib.h>

typedef struct Node {
    int data;
    struct Node* next;
} Node;

Node* create_node(int val) {
    Node* new_node = (Node*)malloc(sizeof(Node));
    if (!new_node) {
        fprintf(stderr, "Memory Allocation Failed in Zero-Gravity Heap\\n");
        return NULL;
    }
    new_node->data = val;
    new_node->next = NULL;
    return new_node;
}`,

  java: `// Big Mart Order Processing Service (Java OOP)
package com.shubh.bigmart.service;

import com.shubh.bigmart.model.Cart;
import com.shubh.bigmart.model.Order;
import com.shubh.bigmart.model.User;
import org.springframework.stereotype.Service;

@Service
public class OrderService {
    public Order createOrder(User user, Cart cart) {
        Order order = new Order(user.getId());
        order.setItems(cart.getItems());
        order.setTotalAmount(cart.calculateTotal());
        order.setStatus("PROCESSING");
        return orderRepository.save(order);
    }
}`
};

export function initZeroGravityCards() {
  const stage = document.getElementById('zero-gravity-stage');
  const cards = document.querySelectorAll('.glass-code-card');

  if (!stage || cards.length === 0) return;

  // Parallax tilt on mouse movement across stage
  stage.addEventListener('mousemove', (e) => {
    const rect = stage.getBoundingClientRect();
    const mouseX = e.clientX - rect.left - rect.width / 2;
    const mouseY = e.clientY - rect.top - rect.height / 2;

    cards.forEach((card) => {
      const speed = parseFloat(card.getAttribute('data-speed')) || 1;
      const rotateX = (-mouseY * 0.03 * speed).toFixed(2);
      const rotateY = (mouseX * 0.03 * speed).toFixed(2);
      const translateX = (mouseX * 0.02 * speed).toFixed(2);
      const translateY = (mouseY * 0.02 * speed).toFixed(2);

      card.style.transform = `translate3d(${translateX}px, ${translateY}px, 0px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });
  });

  stage.addEventListener('mouseleave', () => {
    cards.forEach((card) => {
      card.style.transform = `translate3d(0, 0, 0) rotateX(0deg) rotateY(0deg)`;
    });
  });
}
