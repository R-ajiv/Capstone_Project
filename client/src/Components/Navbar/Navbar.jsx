import {useState, useEffect} from 'react';
import {Link, useLocation} from 'react-router-dom';
import './Navbar.css';
import logo from '../../../public/assets/logo.jpg';
import {FaUserCircle} from "react-icons/fa";

const Navbar = () => {
    const { pathname } = useLocation();
    const [menu, setMenu] = useState(pathname === '/' ? 'home' : pathname);
    const [isToken, setIsToken] = useState('');
    const [dropdownVisible, setDropdownVisible] = useState(false);
    const [isAdmin, setIsAdmin] = useState(false);

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            setIsToken(token);
            checkAdminStatus(token);
        }
    }, [localStorage.getItem('token')]);

    const checkAdminStatus = async (token) => {
        try {
            const response = await fetch(`${import.meta.env.VITE_SERVER_URL}/user/profile`, {
                headers: {
                    'auth-token': token
                }
            });
            const data = await response.json();
            if (data.profile?.user_info?.role === 'admin') {
                setIsAdmin(true);
            }
        } catch (error) {
            console.error('Error checking admin status:', error);
        }
    };

    const toggleDropdown = () => {
        setDropdownVisible(!dropdownVisible);
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        setIsToken('');
        setIsAdmin(false);
        setDropdownVisible(false);
    };

    return (
        <div className='navbar'>
            <div className='nav-logo'>
                <img src={logo} alt="" width={50}/>
                <p>Herbal Harmony</p>
            </div>
            <ul className='nav-menu'>
                <li onClick={() => setMenu("home")}>
                    <Link style={{textDecoration: 'none'}} to='/'>Home</Link>
                    {menu === "home" ? <hr/> : null}
                </li>
                <li onClick={() => setMenu("collections")}>
                    <Link style={{textDecoration: 'none'}} to='/collections'>Collection</Link>
                    {menu === "collections" ? <hr/> : null}
                </li>
                <li onClick={() => setMenu("quizzes")}>
                    <Link style={{textDecoration: 'none'}} to='/quizzes'>Quizzes</Link>
                    {menu === "quizzes" ? <hr/> : null}
                </li>
                <li onClick={() => setMenu("tour")}>
                    <Link style={{textDecoration: 'none'}} to='/tour'>Tour</Link>
                    {menu === "tour" ? <hr/> : null}
                </li>
                <li onClick={() => setMenu("about")}>
                    <Link style={{textDecoration: 'none'}} to='/about'>About Us</Link>
                    {menu === "about" ? <hr/> : null}
                </li>
            </ul>

            {
                isToken ?
                    (<div className='nav-login-cart relative'>
                        <FaUserCircle className="text-3xl rounded-full cursor-pointer" onClick={toggleDropdown}/>
                        {dropdownVisible && (
                            <div
                                className='absolute top-12 right-2 bg-white border border-gray-300 rounded-lg shadow-lg z-50'>
                                <Link to='/profile' className='block px-5 py-2 text-black hover:bg-gray-200'
                                      onClick={() => setDropdownVisible(false)}>
                                    Profile
                                </Link>
                                {isAdmin && (
                                    <>
                                        <Link to='/admin/dashboard' className='block px-5 py-2 text-black hover:bg-gray-200'
                                              onClick={() => setDropdownVisible(false)}>
                                            Admin Dashboard
                                        </Link>
                                        <Link to='/admin/quizzes' className='block px-5 py-2 text-black hover:bg-gray-200'
                                              onClick={() => setDropdownVisible(false)}>
                                            Quiz Management
                                        </Link>
                                    </>
                                )}
                                <span className='block w-full text-left px-5 py-2 text-black hover:bg-gray-200 cursor-pointer text-red-500'
                                        onClick={handleLogout}>
                                    Logout
                                </span>
                            </div>
                        )}
                    </div>)
                    :
                    (<div className='nav-login-cart'>
                        <Link to='/login'>
                            <button>Login</button>
                        </Link>

                        <Link to='/signup'>
                            <button id='signup'>Signup</button>
                        </Link>
                    </div>)
            }
        </div>
    );
}

export default Navbar;
