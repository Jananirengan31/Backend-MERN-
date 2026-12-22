import {analyseReview} from '../utils/reviewAnalyzer';
export const analyseReviews=(reviews)=>reviews.map(review=>({...review,...analyseReview(review)}));
