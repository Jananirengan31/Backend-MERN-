import {getItems,saveItems} from './storageService';
const KEY='revtrust_audit';
export const getAudit=()=>getItems(KEY,[]);
export const saveAudit=(items)=>saveItems(KEY,items);
