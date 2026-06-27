export const validateRequired = (s: string) => s.trim().length > 0;
export const validateEmail = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s.trim());
export const validatePhone = (s: string) => /^[\+]?[\d\s\-\(\)]{9,15}$/.test(s.trim());
export const validateAge = (n: number) => Number.isInteger(n) && n >= 1 && n <= 120;
export const validateMinLength = (s: string, min: number) => s.trim().length >= min;
