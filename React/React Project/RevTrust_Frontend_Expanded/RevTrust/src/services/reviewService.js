import {getItems,saveItems} from './storageService';
export const getReviews=()=>getItems('revtrust_reviews',[]);
export const saveReviews=(reviews)=>saveItems('revtrust_reviews',reviews);
