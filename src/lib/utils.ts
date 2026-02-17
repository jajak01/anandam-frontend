import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number, discountPrice?: number): string {
  if (discountPrice && discountPrice > 0 && price > discountPrice) {
    return `${discountPrice.toLocaleString()} - ${price.toLocaleString()}`;
  }
  return price.toLocaleString();
}

export function getFinalPrice(price: number, discountPrice?: number): number {
  return Math.max(0, price - (discountPrice || 0));
}

export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null;

  return function executedFunction(...args: Parameters<T>) {
    const later = () => {
      timeout = null;
      func(...args);
    };

    if (timeout) {
      clearTimeout(timeout);
    }
    timeout = setTimeout(later, wait);
  };
}

export function formatDate(dateString?: string): string {
  if (!dateString) return 'N/A';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function getImageUrl(url?: string): string {
  if (!url) return 'https://via.placeholder.com/300x300?text=No+Image';
  return url;
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
}
