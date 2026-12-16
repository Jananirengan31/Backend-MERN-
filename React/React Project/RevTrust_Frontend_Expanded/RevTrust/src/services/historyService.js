import {getItems,saveItems} from './storageService';
const KEY='revtrust_history';
export const getHistory=()=>getItems(KEY,[]);
export const saveHistory=(items)=>saveItems(KEY,items);
