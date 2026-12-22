export const requiredReviewColumns=['rating','reviewText'];
export const hasRequiredColumns=(headers=[])=>requiredReviewColumns.every(column=>headers.some(h=>h.toLowerCase().replaceAll(' ','')===column.toLowerCase()));
