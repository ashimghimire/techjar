import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTask, fetchTaskSearch } from '../Reducers/TaskReducer';

const Pagination = () => {
  const totalCount = useSelector((state) => state.task.totalCount)
  const dispatch=useDispatch();
  const [currentPage,setCurrentPage]=useState(1);
  const [searchTerm, setSearchTerm] = useState('');


  const handleNext=()=>{
    if(totalCount>0)
    {   
        setCurrentPage(prevPage => {
        const nextPage = prevPage + 1;
        dispatch(fetchTask({ limit: 10, page: nextPage }));
        return nextPage;
        });
    }
  }

    const handlePrev=()=>{
     if(currentPage>1){
        setCurrentPage(prevPage => {
        const nextPage = prevPage -1;
        dispatch(fetchTask({ limit: 10, page: nextPage }));
        return nextPage;
        });
    }
}

    const pageInputHandle=(event)=>{
         setCurrentPage(prevPage => {
        try{
        const nextPage = event.target.value;
        dispatch(fetchTask({ limit: 10, page: nextPage }));
        return nextPage;
        } catch(e){
            window.alert("wrong input"+e);
            return prevPage;
        }
        });
    }

  useEffect(() => {
    const delay = 500;
    const handler = setTimeout(() => {
      if (searchTerm.trim() !== '') {
        dispatch(fetchTaskSearch({ limit: 10, page: 1, search: searchTerm }));
      }
    }, delay);
    return () => clearTimeout(handler);
  }, [searchTerm, dispatch]);

    const handleSearchInput = (event) => {
    setSearchTerm(event.target.value);
    };

    const clearSearch=()=>{
        dispatch(fetchTask({limit:10,page:currentPage}));
    }

    
  
    return (
        <div className='flex flex-row gap-2'>
            <button className='pagination' onClick={handlePrev}>Prev</button>
            <input type='number' className='pagination-input' value={currentPage} onChange={pageInputHandle}></input>
            <button className='pagination' onClick={handleNext}>Next</button>
            <input type='text' onChange={handleSearchInput} value={searchTerm} className='pagination-input-search' placeholder='search'></input>
            <button className='pagination' onClick={clearSearch}>Clear</button>
        </div>
    );
};

export default Pagination;