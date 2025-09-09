'use client';

import { useState } from 'react';
import Image from 'next/image';
import { CartItemType } from '@/types';
import { formatPrice } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { Checkbox } from '@/components/ui/Checkbox';

interface CartItemProps {
  item: CartItemType;
  isSelected: boolean;
  onToggle: (id: number) => void;
  onUpdateQuantity: (id: number, quantity: number) => void;
  onDelete: (id: number) => void;
}

export function CartItem({ 
  item, 
  isSelected, 
  onToggle, 
  onUpdateQuantity, 
  onDelete 
}: CartItemProps) {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showQuantityDeleteConfirm, setShowQuantityDeleteConfirm] = useState(false);

  const handleQuantityDecrease = () => {
    if (item.quantity === 1) {
      setShowQuantityDeleteConfirm(true);
    } else {
      onUpdateQuantity(item.id, item.quantity - 1);
    }
  };

  const handleDelete = () => {
    onDelete(item.id);
    setShowDeleteConfirm(false);
  };

  const handleQuantityDelete = () => {
    onDelete(item.id);
    setShowQuantityDeleteConfirm(false);
  };

  return (
    <>
      <div className="p-4 bg-white rounded-lg border border-gray-200">
        {/* Desktop Layout */}
        <div className="hidden sm:flex items-center gap-4">
          <Checkbox
            checked={isSelected}
            onChange={() => onToggle(item.id)}
          />
          
          <div className="relative w-20 h-20 flex-shrink-0">
            <Image
              src={item.imageUrl}
              alt={item.name}
              fill
              className="object-cover rounded-md"
            />
          </div>
          
          <div className="flex-1 min-w-0">
            <h3 className="font-medium text-gray-900 truncate">{item.name}</h3>
            <p className="text-lg font-bold text-gray-900 mt-1">
              {formatPrice(item.price)}원
            </p>
          </div>
          
          <div className="flex items-center gap-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={handleQuantityDecrease}
              className="w-8 h-8 p-0 flex items-center justify-center"
            >
              -
            </Button>
            <span className="w-8 text-center text-sm font-medium">
              {item.quantity}
            </span>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
              className="w-8 h-8 p-0 flex items-center justify-center"
            >
              +
            </Button>
          </div>
          
          <Button
            variant="danger"
            size="sm"
            onClick={() => setShowDeleteConfirm(true)}
          >
            삭제
          </Button>
        </div>

        {/* Mobile Layout */}
        <div className="sm:hidden">
          {/* First Row: Checkbox + Image + Product Info */}
          <div className="flex items-start gap-3 mb-3">
            <Checkbox
              checked={isSelected}
              onChange={() => onToggle(item.id)}
              className="mt-1"
            />
            
            <div className="relative w-16 h-16 flex-shrink-0">
              <Image
                src={item.imageUrl}
                alt={item.name}
                fill
                className="object-cover rounded-md"
              />
            </div>
            
            <div className="flex-1 min-w-0">
              <h3 className="font-medium text-gray-900 text-sm leading-tight mb-1">
                {item.name}
              </h3>
              <p className="text-base font-bold text-gray-900">
                {formatPrice(item.price)}원
              </p>
            </div>
          </div>
          
          {/* Second Row: Quantity Controls + Delete Button */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Button
                variant="secondary"
                size="sm"
                onClick={handleQuantityDecrease}
                className="w-8 h-8 p-0 flex items-center justify-center"
              >
                -
              </Button>
              <span className="w-8 text-center text-sm font-medium">
                {item.quantity}
              </span>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                className="w-8 h-8 p-0 flex items-center justify-center"
              >
                +
              </Button>
            </div>
            
            <Button
              variant="danger"
              size="sm"
              onClick={() => setShowDeleteConfirm(true)}
            >
              삭제
            </Button>
          </div>
        </div>
      </div>

      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg max-w-sm mx-4">
            <h3 className="text-lg font-medium mb-4">상품을 삭제하시겠습니까?</h3>
            <p className="text-gray-600 mb-6">{item.name}을(를) 장바구니에서 제거합니다.</p>
            <div className="flex gap-2 justify-end">
              <Button 
                variant="secondary"
                onClick={() => setShowDeleteConfirm(false)}
              >
                취소
              </Button>
              <Button 
                variant="danger"
                onClick={handleDelete}
              >
                삭제
              </Button>
            </div>
          </div>
        </div>
      )}

      {showQuantityDeleteConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg max-w-sm mx-4">
            <h3 className="text-lg font-medium mb-4">상품을 삭제하시겠습니까?</h3>
            <p className="text-gray-600 mb-6">수량이 1개이므로 상품이 장바구니에서 제거됩니다.</p>
            <div className="flex gap-2 justify-end">
              <Button 
                variant="secondary"
                onClick={() => setShowQuantityDeleteConfirm(false)}
              >
                취소
              </Button>
              <Button 
                variant="danger"
                onClick={handleQuantityDelete}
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