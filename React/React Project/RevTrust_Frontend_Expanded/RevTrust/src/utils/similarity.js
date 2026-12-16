export const normalizeText=(value='')=>String(value).toLowerCase().replace(/[^a-z0-9 ]/g,'').replace(/\s+/g,' ').trim();
export const areSimilarReviews=(a,b)=>{const x=normalizeText(a),y=normalizeText(b);return Boolean(x&&y&&(x===y||x.includes(y)||y.includes(x)))};
