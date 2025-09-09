'use client';

import { useCart } from '@/hooks/useCart';
import { CartList } from '@/components/cart/CartList';
import { CartSummary } from '@/components/cart/CartSummary';

export default function CartPage() {
  const {
    cartItems,
    selectedIds,
    subtotal,
    shippingFee,
    total,
    isAllSelected,
    toggleItem,
    toggleAll,
    updateQuantity,
    deleteItem,
    deleteSelected,
  } = useCart();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">장바구니</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <CartList
              items={cartItems}
              selectedIds={selectedIds}
              isAllSelected={isAllSelected}
              onToggleItem={toggleItem}
              onToggleAll={toggleAll}
              onUpdateQuantity={updateQuantity}
              onDeleteItem={deleteItem}
              onDeleteSelected={deleteSelected}
            />
          </div>
          
          <div className="lg:col-span-1">
            <CartSummary
              subtotal={subtotal}
              shippingFee={shippingFee}
              total={total}
              selectedCount={selectedIds.size}
            />
          </div>
        </div>
      </div>
    </div>
  );
}