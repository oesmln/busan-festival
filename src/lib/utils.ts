import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatTitle(title: string | undefined): string {
  if (!title) return '';
  // (한,영,중간,중번,일) 혹은 유사한 언어 표시 태그를 제거합니다.
  return title.replace(/\s*\([가-힣,a-zA-Z\s]*\)\s*$/, '').replace(/\(한,영,중간,중번,일\)/g, '').trim();
}
