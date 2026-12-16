export const isValidEmail=(value)=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
export const isValidProductUrl=(value)=>/^https?:\/\//i.test(value);
