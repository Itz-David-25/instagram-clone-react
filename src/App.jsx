// import './App.css'
import Sidebar from "./Sidebar";
import Feed from "./Feed";
import Suggestions from "./Suggestions";

function App(){
  return(
    <>
    <div className='d-flex vh-100 gap-3 p-2 bg-light'>
    <div className='w-20'><Sidebar /></div>
    <div className='w-30'><Feed /></div>
    <div className='w-50'><Suggestions /></div>
    </div>
    </>
  );
}
export default App;