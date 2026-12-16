export const getSentiment=(rating)=>Number(rating)>=4?'Positive':Number(rating)===3?'Neutral':'Negative';
