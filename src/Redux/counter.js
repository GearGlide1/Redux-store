import{createSlice}from'@reduxjs/toolkit';

export const counter= createSlice({
    name:'counter',
    initialState:1,
    reducers:{
        increment:(state)=>state + 1,
        decrement:(state)=>state - 1
    }
})
console.log(counter);


export default counter