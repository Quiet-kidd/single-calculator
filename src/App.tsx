import { BrowserRouter, Route, Routes} from "react-router-dom";
import Home from "./pages/Home";
import Survey from "./pages/Survey";
import './index.css'

function App() {

  return (
    <>
        <BrowserRouter>
        <Routes>
            <Route path="/" element={<Home/>} />
            <Route path="/quiz" element={<Survey/>} />
        </Routes>
        </BrowserRouter>
    </>
  )
}

export default App
