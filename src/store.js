import { configureStore } from '@reduxjs/toolkit'
import TaskReducer from './Reducers/TaskReducer'

export const store = configureStore({
  reducer: {
    task: TaskReducer,
  },
})
