import React, { useEffect, useState } from 'react';
import TasksDetail from './TasksDetail';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTask, selectedItem } from '../Reducers/TaskReducer';
import AddItem from './AddItem';
import Operations from './Operations';
import Pagination from './Pagination';

const TaskItem = () => {
  const dispatch = useDispatch()
  const tasks = useSelector((state) => state.task.value)
  const status = useSelector((state) => state.task.status)
  
    const [openIndex, setOpenIndex] = useState(null);
    const toggle = (index,item) => {
        dispatch(selectedItem(item));
        setOpenIndex(openIndex === index ? null : index);
       
    };

    useEffect(()=>{
        dispatch(fetchTask({limit:10,page:1}));
    },[dispatch,tasks.value]);
    
    return (
        <div className="w-full max-w-2xl mx-auto mt-10">
          <div className='pt-5 pb-5'>
        <Pagination/>
      </div>
      {status==='loading'&&<div className='h-[100vh] flex flex-row items-center justify-center text-5xl text-red-300'>Loading...</div>}
      {tasks?.map((item, index) => (
        <div
          key={index}
          className="border border-gray-200 dark:border-gray-700 rounded-xl mb-2 overflow-hidden"
        >
          <button
            onClick={() => toggle(index,item)}
            className="w-full flex justify-between items-center p-4 text-left font-medium text-gray-800 dark:text-gray-200 bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition"
          >
            <span className='flex flex-row items-center gap-3'>{item.title}<span className='text-xs text-red-500 uppercase italic'>{item.status}</span>
            <span className='text-xs text-slate-500 uppercase italic'>{new Date(item.dueDate*1000).toISOString()}</span>
            </span>
            <span className="ml-2 text-gray-500">
              {openIndex === index ? "−" : "+"}
            </span>
          </button>

          {openIndex === index && (
            <div className="p-4 bg-white transition-all dark:bg-gray-900 text-gray-700 dark:text-gray-300">
              <TasksDetail/>
              <Operations/>
            </div>
          )}
        </div>
      ))}
      <div>
        <AddItem/>
      </div>
      <div className='pt-5'>
        <Pagination/>
      </div>
    </div>
    );
};

export default TaskItem;