import { BrowserRouter, Route, Routes } from "react-router-dom";
import { useRef } from "react";
import LandingPage from "./pages/LandingPage";
import Quiz from "./components/Quiz";
import Questions from "./components/Questions";
import Result from "./components/Result";
import ScrollToTop from "./components/ScrollToTop";
function App() {
  return (

  <BrowserRouter>
  <ScrollToTop/>
    <Routes>
      <Route path="/" element={<LandingPage/>}/>
      <Route path="/quiz" element={<Quiz/>}/>
      <Route path="/questions" element={<Questions/>}></Route>
      <Route path="/result" element={<Result />}/>
    </Routes>
  </BrowserRouter>
  
  


);
}

export default App;
