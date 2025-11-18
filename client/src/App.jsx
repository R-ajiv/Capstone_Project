import './index.css';
import Navbar from './Components/Navbar/Navbar';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './Pages/Home';
import Plant from './Pages/Plant';
import Footer from './Components/Footer/Footer';
import NewCollections from "./Components/NewCollections/NewCollections.jsx";
import axios from "axios";
import Login from "./Components/Login_Signup/Login.jsx";
import Signup from "./Components/Login_Signup/Signup.jsx";
import Profile from "./Components/Profile/Profile.jsx";
import Tour from "./Components/Tour/Tour.jsx";
import AboutUs from "./Components/AboutUs/AboutUs.jsx";
import AdminDashboard from "./Components/Admin/AdminDashboard.jsx";
import QuizManagement from "./Components/Admin/QuizManagement.jsx";
import QuizList from "./Components/Quiz/QuizList.jsx";
import QuizTaking from "./Components/Quiz/QuizTaking.jsx";

const App = () => {
    axios.defaults.baseURL = import.meta.env.VITE_SERVER_URL;
    axios.defaults.withCredentials = true;
    axios.defaults.timeout = 10000;

    return (
        <div>
            <BrowserRouter>
                <Navbar />
                <Routes>
                    <Route path='/' element={<Home />} />
                    <Route path='/collections' element={<NewCollections />} />
                    <Route path='/plant/:plant_id' element={<Plant />} />
                    <Route path='/login' element={<Login />} />
                    <Route path='/signup' element={<Signup />} />
                    <Route path='/profile' element={<Profile />} />
                    <Route path='/tour' element={<Tour />} />
                    <Route path='/about' element={<AboutUs />} />
                    <Route path='/admin/dashboard' element={<AdminDashboard />} />
                    <Route path='/admin/quizzes' element={<QuizManagement />} />
                    <Route path='/quizzes' element={<QuizList />} />
                    <Route path='/quiz/:quiz_id' element={<QuizTaking />} />
                </Routes>
                <Footer/>
            </BrowserRouter>
        </div>
    );
}

export default App;

