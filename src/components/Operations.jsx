import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { deleteTask } from '../Reducers/TaskReducer';

const Operations = () => {
    const dispatch = useDispatch()
    const selectedItem = useSelector((state) => state.task.selectedItem)
   
    const handleDelete=()=>{
        dispatch(deleteTask({id:selectedItem.id}))
    }
    return (
        <div className='pt-5'>
            <button className='delete' onClick={handleDelete} type='button'>Delete</button>
        </div>
    );
};

export default Operations;