
import './App.css'
import TaskItem from './components/TaskItem'

function App() {
 
  

  return (
    <>
      <div className="flex min-h-screen flex flex-col  justify-center bg-gray-100 p-2">
      <div className='flex flex-row mt-5 justify-center items-center'><h1 className="text-5xl font-bold text-orange-800">Task Tracker</h1></div>
      <TaskItem/>
    </div>
    </>
  )
}

export default App
