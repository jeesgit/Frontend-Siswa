import { BrowserRouter, Routes, Route } from "react-router-dom";
import SiswaList from "./components/SiswaList.jsx";
// import AddSiswa from "./components/AddSiswa.jsx";
// import EditSiswa from "./components/editSiswa.jsx";

function App() {
  return (
    <>
      <div className='container'>
          <BrowserRouter>
            <Routes>
               <Route path="/" element={<SiswaList/>} ></Route> 
            </Routes>
          </BrowserRouter>
      </div>
    </>
  )
}

export default App;