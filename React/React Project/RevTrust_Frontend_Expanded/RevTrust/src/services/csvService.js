export const validateReviewRows=(rows)=>rows.map((row,index)=>({...row,_row:index+2,_valid:Boolean((row.reviewText||row.reviewtext||row.review)&&Number(row.rating)>=1&&Number(row.rating)<=5)}));
