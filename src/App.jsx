import './App.css'
import LandingPage from './pages/LandingPage';
import LoginPage from "./pages/LoginPage";
import ProfilePage from "./pages/ProfilePage";
import SignUpPage from "./pages/SignUpPage";
import {BrowserRouter, Routes, Route} from "react-router-dom";


function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage/>}/>
          <Route path="/login" element={<LoginPage/>}/>
          <Route path="/profile" element={<ProfilePage/>}/>
          <Route path="/signup" element={<SignUpPage/>}/>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
