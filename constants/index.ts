import { CartItemType } from '@/types';

export const DUMMY_CART_ITEMS: CartItemType[] = [
  { 
    id: 1, 
    name: '무선 블루투스 헤드폰', 
    price: 89000, 
    imageUrl: '/images/headphone.png', 
    quantity: 1 
  },
  { 
    id: 2, 
    name: '스마트워치', 
    price: 199000, 
    imageUrl: '/images/smartwatch.png', 
    quantity: 2 
  },
  { 
    id: 3, 
    name: '노트북 거치대', 
    price: 35000, 
    imageUrl: '/images/stand.png', 
    quantity: 1 
  },
  { 
    id: 4, 
    name: 'USB-C 충전 케이블', 
    price: 15000, 
    imageUrl: '/images/usbcable.png', 
    quantity: 3 
  },
];

export const SHIPPING_FEE = 3000;
export const FREE_SHIPPING_THRESHOLD = 50000;