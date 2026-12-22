export const getItems=(key,fallback=[])=>{try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}};
export const saveItems=(key,value)=>{localStorage.setItem(key,JSON.stringify(value));return value};
export const removeItem=(key)=>localStorage.removeItem(key);
