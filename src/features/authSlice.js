import { createSlice } from "@reduxjs/toolkit";
import CryptoJS from "crypto-js";

const initialState = {
    users: {},
    currentUser: "",
    error: null
}

//Ideally it should be done via backend API but for this assignment, I am using hashing 
//as we can't host react + express app in vercel or netlify. I usually work with backend
//apis to autheticate users. For this assignment, I am trying to be little secure with hashing
//instead of just storing password as string.  

const hashPassword= (password) => {
    return CryptoJS.SHA256(password).toString();
}

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers : {
        login: (state,action) =>{

            const{username,password} = action.payload;
            if(!state.users[username]){
                state.error = "User not found !!";
                return;
            }

            const hashed = hashPassword(password);
            if(state.users[username].password !== hashed){
                state.error = "Password Incorrect";
                return;
            }
            state.currentUser = username;
            state.error = null;

        },
        logout: (state) =>{
            state.currentUser = null;
            state.error = null;
        },
        signup: (state,action) =>{
            const{name, phone, username, password, company, isAgency} = action.payload;
            if(state.users[username]){
                state.error = "User already exists!!";
                return;
            }
            state.users[username] ={
                name,
                phone,
                username,
                password: hashPassword(password),
                company,
                isAgency,
                profileDesc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",

            }
            state.error = null;
        }
    }
})

export const {login, logout, signup} = authSlice.actions;
export default authSlice.reducer;