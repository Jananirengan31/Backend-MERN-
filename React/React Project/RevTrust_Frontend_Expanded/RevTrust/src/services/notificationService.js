import {getItems,saveItems} from './storageService';
const KEY='revtrust_notification';
export const getNotification=()=>getItems(KEY,[]);
export const saveNotification=(items)=>saveItems(KEY,items);
