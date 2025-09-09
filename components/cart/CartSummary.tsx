'use client';

import { formatPrice } from '@/lib/utils';
import { Button } from '@/components/ui/Button';

interface CartSummaryProps {
  subtotal: number;
  shippingFee: number;
  total: number;
  selectedCount: number;
}

export function CartSummary({ subtotal, shippingFee, total, selectedCount }: CartSummaryProps) {
  const handleCheckout = () => {
    alert('결제 기능은 아직 구현되지 않았습니다.');
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 sticky top-4">
      <h2 className="text-xl font-bold text-gray-900 mb-6">주문 요약</h2>
      
      <div className="space-y-4 mb-6">
        <div className="flex justify-between">
          <span className="text-gray-600">상품 금액</span>
          <span className="font-medium">{formatPrice(subtotal)}원</span>
        </div>
        
        <div className="flex justify-between">
          <span className="text-gray-600">배송비</span>
          <span className="font-medium">
            {shippingFee === 0 ? '무료' : `${formatPrice(shippingFee)}원`}
          </span>
        </div>
        
        {subtotal > 0 && subtotal < 50000 && (
          <p className="text-sm text-gray-500">
            50,000원 이상 구매 시 배송비 무료
          </p>
        )}
        
        <hr className="border-gray-200" />
        
        <div className="flex justify-between text-lg font-bold">
          <span>총 결제금액</span>
          <span className="text-blue-600">{formatPrice(total)}원</span>
        </div>
      </div>
      
      <Button
        className="w-full"
        size="lg"
        onClick={handleCheckout}
        disabled={subtotal === 0}
      >
        {subtotal === 0 
          ? '상품을 선택해주세요' 
          : `${formatPrice(total)}원 결제하기`
        }
      </Button>
      
      {selectedCount > 0 && (
        <p className="text-sm text-gray-500 mt-3 text-center">
          선택한 상품 {selectedCount}개
        </p>
      )}
    </div>
  );
}