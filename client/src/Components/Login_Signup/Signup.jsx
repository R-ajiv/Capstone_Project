import React, {useState} from "react";
import {CiUser} from "react-icons/ci";
import {RiLockPasswordLine} from "react-icons/ri";
import plant from "/plant-bg.jpg";
import {useNavigate} from "react-router-dom";
import axios from "axios";

const Signup = () => {
    const navigate = useNavigate();
    const [signupData, setSignupData] = useState({name: '', username: '', email: '', password: ''});

    const handleChange = (e) => {
        const {name, value} = e.target;
        setSignupData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    const signupHandler = async (e) => {
        e.preventDefault();
        const response = await axios.post('/signup', signupData);
        const token = response.data.token;

        localStorage.setItem('token', token);
        navigate('/');
    }

    return (
        <div className="px-4 max-w-1xl mx-auto lg:space-x-10 flex justify-center items-center h-screen">
            <div className="lg:w-[30%]">
                <div className="text-center py-4">
                    <h1 className="text-7xl font-semibold mb-4">
                        Sign Up
                    </h1>
                    <p className="font-light text-lg mb-4">
                        Please sign up to access our services
                    </p>
                </div>
                <form onSubmit={signupHandler}>
                    <div className="my-4 flex items-center space-x-1 bg-gray-200 rounded-lg p-2">
                        <CiUser className="text-xl"/>
                        <input
                            className="bg-transparent w-full outline-none"
                            type="text"
                            name="name"
                            value={signupData.name}
                            onChange={handleChange}
                            placeholder="Name"
                        />
                    </div>
                    <div className="my-4 flex items-center space-x-1 bg-gray-200 rounded-lg p-2">
                        <CiUser className="text-xl"/>
                        <input
                            className="bg-transparent w-full outline-none"
                            type="text"
                            name="username"
                            value={signupData.username}
                            onChange={handleChange}
                            placeholder="Username"
                        />
                    </div>
                    <div className="my-4 flex items-center space-x-1 bg-gray-200 rounded-lg p-2">
                        <CiUser className="text-xl"/>
                        <input
                            className="bg-transparent w-full outline-none"
                            type="email"
                            name="email"
                            value={signupData.email}
                            onChange={handleChange}
                            placeholder="Email"
                        />
                    </div>
                    <div className="my-4 flex items-center space-x-1 bg-gray-200 rounded-lg p-2">
                        <RiLockPasswordLine className="text-xl"/>
                        <input
                            className="bg-transparent w-full outline-none"
                            type="password"
                            name="password"
                            value={signupData.password}
                            onChange={handleChange}
                            placeholder="Password"
                        />
                    </div>
                    <button className="bg-black text-white rounded-lg w-full p-2 mb-4">Sign up</button>
                </form>
                <div className="pb-4 text-sm flex items-center justify-between">
                    <p>Already have an account?</p>
                    <button onClick={() => navigate('/login')} className="font-semibold underline">Login</button>
                </div>
            </div>

            <div className="hidden lg:block">
                <img className="rounded-2xl" src={plant} alt=""/>
            </div>
        </div>
    );
};

export default Signup;