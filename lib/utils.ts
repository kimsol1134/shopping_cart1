export function formatPrice(price: number): string {
  return price.toLocaleString('ko-KR');
}

export function cn(...classes: string[]) {
  return classes.filter(Boolean).join(' ');
}