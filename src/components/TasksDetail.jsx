import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { updateTask } from '../Reducers/TaskReducer';
import ItemForm from './ItemForm';

const TasksDetail = () => {
    const dispatch = useDispatch()
    const [selected, setSelected]=useState(null);
    const selectedItem = useSelector((state) => state.task.selectedItem)
   
    useEffect(()=>{
        console.log(selectedItem)
        setSelected({...selectedItem, dueDate:new Date(selectedItem?.dueDate).toISOString().slice(0, 16)});
    },[selectedItem]);

    const handleTitleInput=(event)=>{
        setSelected({...selected,title:event.target.value})
    }
    const handleDueDateInput=(event)=>{
        setSelected({...selected, dueDate:Math.floor(new Date('2025-10-17T00:00:00Z').getTime() / 1000)})
    }
    const handleStatusInput=(event)=>{
        setSelected({...selected,status:event.target.value})
    }
    const handleSubmit=()=>{
        dispatch(updateTask(selected));
        setSelected(null);
    }

    return (
        <div>
            
            <ItemForm handleDueDateInput={handleDueDateInput} handleStatusInput={handleStatusInput}
            handleTitleInput={handleTitleInput} handleSubmit={handleSubmit} selected={selected} />
        </div>
    );
};

export default TasksDetail;