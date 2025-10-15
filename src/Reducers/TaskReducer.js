import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { apiFetch } from '../util/apiFetch';

// export const fetchTask = createAsyncThunk(
//   'task/fetch',
//   async (payload, thunkAPI) => {
//     const {limit, page}=payload;
//     const response = await apiFetch(`${import.meta.env.VITE_API_URL}?limit=${limit}&page=${page}`,'GET')
//     return response 
//   }
// )

export const fetchTask = createAsyncThunk(
  'task/fetch',
  async ({ limit, page }) => {
    const response = await fetch(`${import.meta.env.VITE_API_URL}?limit=${limit}&page=${page}&sortBy=dueDate&order=desc`);
    const data = await response.json();
    const totalCount = data.length;
    return { data, totalCount };
  }
);

export const fetchTaskSearch = createAsyncThunk(
  'task/fetchSearch',
  async ({ limit, page,search }) => {
    const response = await fetch(`${import.meta.env.VITE_API_URL}?search=${search}&limit=${limit}&page=${page}&sortBy=dueDate&order=desc`);
    const data = await response.json();
    const totalCount = data.length;
    return { data, totalCount };
  }
);
export const updateTask = createAsyncThunk(
  'task/update',
  async (payload, thunkAPI) => {
    const { id, ...rest} = payload;
    const response = await apiFetch(`${import.meta.env.VITE_API_URL}/${id}`,"PUT",payload)
    return response 
  }
)
export const deleteTask = createAsyncThunk(
  'task/delete',
  async (payload, thunkAPI) => {
    const { id, ...rest } = payload;
    await apiFetch(`${import.meta.env.VITE_API_URL}/${id}`,'DELETE')
    return id 
  }
)
export const addTask = createAsyncThunk(
  'task/add',
  async (payload, thunkAPI) => {
    const response = await apiFetch(import.meta.env.VITE_API_URL,'POST',payload)
    return response 
  }
)

const taskSlice = createSlice({
  name: 'tasks',
  initialState: {
    value: [],
    selectedItem:null,
    status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
    error: null,
    totalCount:0
  },
  reducers:{
        selectedItem: (state, action) => {
        state.selectedItem=state.value.find((item) => item.id === action.payload.id)
        }  
    },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTask.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(fetchTask.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.value = action.payload.data
        state.totalCount=action.payload.totalCount
      })
      .addCase(fetchTask.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
      .addCase(addTask.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(addTask.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.value.push(action.payload)
      })
      .addCase(addTask.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
      .addCase(updateTask.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(updateTask.fulfilled, (state, action) => {
        state.status = 'succeeded'
        const index = state.value.findIndex((item) => item.id === action.payload.id)
        if (index !== -1) {
            state.value[index] = { ...state.value[index], ...action.payload } // merge updates
        }
      })
      .addCase(updateTask.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
      .addCase(deleteTask.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(deleteTask.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.value = state.value.filter((item) => item.id !== action.payload)
      })
      .addCase(deleteTask.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
      .addCase(fetchTaskSearch.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(fetchTaskSearch.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.value = action.payload.data
        state.totalCount=action.payload.totalCount
      })
      .addCase(fetchTaskSearch.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
  },
})
export const {selectedItem}=taskSlice.actions
export default taskSlice.reducer
