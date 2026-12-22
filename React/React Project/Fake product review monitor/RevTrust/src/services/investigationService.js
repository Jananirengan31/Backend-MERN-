import {getItems,saveItems} from './storageService';
const KEY='revtrust_investigation';
export const getInvestigation=()=>getItems(KEY,[]);
export const saveInvestigation=(items)=>saveItems(KEY,items);
