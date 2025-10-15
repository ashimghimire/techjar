import React from 'react';

const ItemForm = ({handleDueDateInput,handleStatusInput,handleSubmit,handleTitleInput,selected}) => {
    return (
        <div>
            <form name="tasks">
                <div className="flex flex-row p-2 gap-2 bg-slate-300 rounded-md">
                    <div className="flex flex-col basis-1/2 gap-5">
                        <input type="text" onChange={handleTitleInput} placeholder='title' value={selected?.title??''} name="title"/>
                    <input type="date" placeholder='Enter due date' onChange={handleDueDateInput} value={selected?.dueDate
                                    ? new Date(selected.dueDate).toISOString().split('T')[0]: ''} name="dueDate"/>

                    </div>
                    <div className="flex flex-col basis-1/2 gap-5">
                                                   <select name="status" onChange={handleStatusInput} value={selected?.status??''} id="status">
                            {/* <option value="all">All</option> */}
                            <option value="pending">Pending</option>
                            <option value="done">Done</option>
                          </select>
                          <button onClick={handleSubmit} type='button'>Submit</button>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default ItemForm;