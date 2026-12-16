import {getItems,saveItems} from './storageService';
const demoAccounts=[{name:'Demo Customer',email:'customer@revtrust.demo',password:'demo123',role:'customer'},{name:'Demo Admin',email:'admin@revtrust.demo',password:'demo123',role:'admin'},{name:'Demo Moderator',email:'moderator@revtrust.demo',password:'demo123',role:'moderator'}];
export const registerUser=(user)=>{const users=getItems('revtrust_users',[]);if(users.some(x=>x.email===user.email))throw new Error('An account with this email already exists.');saveItems('revtrust_users',[...users,user]);return user};
export const loginUser=(email,password)=>{const user=[...demoAccounts,...getItems('revtrust_users',[])].find(x=>x.email===email&&x.password===password);if(!user)throw new Error('Email or password is incorrect.');localStorage.setItem('revtrust_session',JSON.stringify(user));return user};
export const logoutUser=()=>localStorage.removeItem('revtrust_session');
