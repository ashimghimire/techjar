import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTask } from '../Reducers/TaskReducer';
import ItemForm from './ItemForm';

const AddItem = () => {
    const dispatch = useDispatch()
    const [selected,setSelected]=useState({
        status:'done',
        title:'',
        dueDate:Date.now()
    });
   

    const handleTitleInput=(event)=>{
        setSelected({...selected,title:event.target.value})
    }
    const handleDueDateInput=(event)=>{
        setSelected({...selected,dueDate:Math.floor(new Date('2025-10-17T00:00:00Z').getTime() / 1000)})
    }
    const handleStatusInput=(event)=>{
        setSelected({...selected,status:event.target.value})
    }
    const handleSubmit=()=>{
        dispatch(addTask(selected));
    }

    return (
        <div>
            <ItemForm handleDueDateInput={handleDueDateInput} handleStatusInput={handleStatusInput}
            handleTitleInput={handleTitleInput} handleSubmit={handleSubmit} selected={selected} />
        </div>
    );
};

export default AddItem;