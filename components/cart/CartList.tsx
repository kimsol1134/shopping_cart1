'use client';

import { useState } from 'react';
import { CartItemType } from '@/types';
import { Button } from '@/components/ui/Button';
import { Checkbox } from '@/components/ui/Checkbox';
import { CartItem } from './CartItem';

interface CartListProps {
  items: CartItemType[];
  selectedIds: Set<number>;
  isAllSelected: boolean;
  onToggleItem: (id: number) => void;
  onToggleAll: () => void;
  onUpdateQuantity: (id: number, quantity: number) => void;
  onDeleteItem: (id: number) => void;
  onDeleteSelected: () => void;
}

export function CartList({
  items,
  selectedIds,
  isAllSelected,
  onToggleItem,
  onToggleAll,
  onUpdateQuantity,
  onDeleteItem,
  onDeleteSelected,
}: CartListProps) {
  const [showDeleteSelectedConfirm, setShowDeleteSelectedConfirm] = useState(false);

  const handleDeleteSelected = () => {
    onDeleteSelected();
    setShowDeleteSelectedConfirm(false);
  };

  if (items.length === 0) {
    return (
      <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
        <p className="text-gray-500 text-lg">장바구니가 비어있습니다.</p>
      </div>
    );
  }

  return (
    <>
      <div className="bg-white rounded-lg border border-gray-200">
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <Checkbox
            checked={isAllSelected}
            onChange={onToggleAll}
            label={`전체 선택 (${selectedIds.size}/${items.length})`}
            className="font-medium"
          />
          <Button
            variant="danger"
            size="sm"
            onClick={() => setShowDeleteSelectedConfirm(true)}
            disabled={selectedIds.size === 0}
          >
            선택 삭제
          </Button>
        </div>
        
        <div className="divide-y divide-gray-200">
          {items.map((item) => (
            <CartItem
              key={item.id}
              item={item}
              isSelected={selectedIds.has(item.id)}
              onToggle={onToggleItem}
              onUpdateQuantity={onUpdateQuantity}
              onDelete={onDeleteItem}
            />
          ))}
        </div>
      </div>

      {showDeleteSelectedConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg max-w-sm mx-4">
            <h3 className="text-lg font-medium mb-4">선택한 상품을 삭제하시겠습니까?</h3>
            <p className="text-gray-600 mb-6">
              선택한 {selectedIds.size}개의 상품이 장바구니에서 제거됩니다.
            </p>
            <div className="flex gap-2 justify-end">
              <Button 
                variant="secondary"
                onClick={() => setShowDeleteSelectedConfirm(false)}
              >
                취소
              </Button>
              <Button 
                variant="danger"
                onClick={handleDeleteSelected}
              >
                삭제
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}