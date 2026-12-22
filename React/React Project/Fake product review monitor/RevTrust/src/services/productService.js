import {getItems,saveItems} from './storageService';
export const getProducts=()=>getItems('revtrust_products',[]);
export const addProduct=(product)=>{const next=[{id:crypto.randomUUID?.()||String(Date.now()),...product,createdAt:new Date().toISOString()},...getProducts()];saveItems('revtrust_products',next);return next};
