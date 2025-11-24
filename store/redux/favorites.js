import { createSlice } from "@reduxjs/toolkit";

const favoritesSlice = createSlice({
    name:"favorites",
    initialState:{
        ids:[]
    },
    reducers: {                             //these are the functions that are responsible for the change of state 
        addFavorite:(state, action) => {
            state.ids.push(action.payload.id);          //push is used to push a new item in the array 
        },
        removeFavorite:(state, action)=>{
            state.ids.splice(state.ids.indexOf(action.payload.id),1)                 //splice is used to remove an item from the array
        }
    }   
});
export const addFavorite = favoritesSlice.actions.addFavorite
export const removeFavorite = favoritesSlice.actions.removeFavorite
export default favoritesSlice.reducer ;