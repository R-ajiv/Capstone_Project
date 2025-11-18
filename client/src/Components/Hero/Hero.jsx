import React, { useState, useEffect } from 'react';
import hero_img from '../../../public/assets/heroimg.webp';
import { Link } from "react-router-dom";
import { FaLeaf, FaSearch, FaFlask, FaBookOpen, FaAward } from 'react-icons/fa';

const Hero = () => {
    const [currentStat, setCurrentStat] = useState(0);
    const stats = [
        { icon: <FaLeaf />, value: '500+', label: 'Medicinal Plants' },
        { icon: <FaFlask />, value: '5', label: 'AYUSH Systems' },
        { icon: <FaBookOpen />, value: '1000+', label: 'Research Articles' },
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentStat((prev) => (prev + 1) % stats.length);
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className='relative bg-gradient-to-r from-green-50 to-blue-50 overflow-hidden min-h-screen'>
            {/* Background decoration */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute top-10 left-10 w-72 h-72 bg-green-600 rounded-full blur-3xl"></div>
                <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-600 rounded-full blur-3xl"></div>
            </div>

            <div className='container mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10'>
                <div className="flex flex-col md:flex-row items-center gap-12">
                    {/* Left Content */}
                    <div className="flex-1 space-y-6">
                        <div className="flex items-center gap-3 animate-fade-in">
                            <FaLeaf className="text-green-600 text-3xl" />
                            <span className="px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-semibold">
                                Traditional Medicine Database
                            </span>
                        </div>

                        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
                            Roots And <span className="text-green-600">Remedies</span>
                        </h1>
                        
                        <p className="text-2xl text-gray-600 font-light">
                            Cultivating knowledge, harvesting wellness
                        </p>

                        <p className="text-lg text-gray-600 max-w-xl">
                            Explore India's rich heritage of medicinal plants through our comprehensive AYUSH database. 
                            Discover traditional remedies backed by modern research.
                        </p>

                        <div className="flex flex-wrap gap-4 pt-4">
                            <Link to='/collections'>
                                <button className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                                    <FaSearch />
                                    Explore Plants
                                </button>
                            </Link>
                            <Link to='/quizzes'>
                                <button className="flex items-center gap-2 bg-white hover:bg-gray-50 text-green-600 border-2 border-green-600 px-8 py-4 rounded-lg font-semibold text-lg transition duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                                    <FaAward />
                                    Take Quiz
                                </button>
                            </Link>
                        </div>

                        {/* Animated Stats */}
                        <div className="flex gap-8 pt-6">
                            {stats.map((stat, index) => (
                                <div 
                                    key={index}
                                    className={`flex items-center gap-3 transition-opacity duration-500 ${
                                        index === currentStat ? 'opacity-100' : 'opacity-50'
                                    }`}
                                >
                                    <div className="text-3xl text-green-600">{stat.icon}</div>
                                    <div>
                                        <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                                        <div className="text-sm text-gray-600">{stat.label}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right Image */}
                    <div className="flex-1 relative">
                        <div className="relative">
                            <div className="absolute inset-0 bg-gradient-to-br from-green-400 to-blue-500 rounded-3xl transform rotate-6 opacity-20"></div>
                            <img 
                                src={hero_img} 
                                alt="Herbal Plants" 
                                className="relative rounded-3xl shadow-2xl w-full h-auto object-cover transform hover:scale-105 transition duration-300"
                            />
                        </div>
                        
                        {/* Floating badges */}
                        <div className="absolute -top-4 -left-4 bg-white px-4 py-2 rounded-full shadow-lg">
                            <span className="text-green-600 font-semibold">🌿 Verified Information</span>
                        </div>
                        <div className="absolute -bottom-4 -right-4 bg-white px-4 py-2 rounded-full shadow-lg">
                            <span className="text-blue-600 font-semibold">📚 Research Based</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Hero;
