import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios'
let Api = 'https://64f845be824680fd217f5861.mockapi.io/api/ismo/exam'
export const GetData = createAsyncThunk('todos/getData', async () => {
  const response = await axios.get(Api)
  try {
	return response.data
  } catch (error) {
	console.error(error);
		
  }
})

export const DeleteData = createAsyncThunk('todos/deleteData', async (id: string,{ dispatch, rejectWithValue }) => {
  await axios.delete(`${Api}/${id}`)
dispatch(GetData())
  return id
})

export const AddData = createAsyncThunk('todos/addData', async (data: any,{dispatch}) => {
  const response = await axios.post(Api, data)
  dispatch(GetData())
  return response.data
})

export const EditUser = createAsyncThunk('todos/editData', async (data: any,{dispatch}) => {
  const response = await axios.put(`${Api}/${data.id}`, data)
  dispatch(GetData())
  return response.data
})

export const TodoSlice = createSlice({
  name: 'todos',
  initialState: {
	data: [],
	loading: false
  },
  reducers: {
   
  },
  extraReducers:(builder)=>{
	builder
		.addCase(GetData.pending, (state) => {
			state.loading = true
		})
		.addCase(GetData.fulfilled, (state, action) => {
			state.loading = false
			state.data = action.payload
		})
		.addCase(GetData.rejected, (state) => {
			state.loading = false
		})
  }
})


export default TodoSlice.reducer
