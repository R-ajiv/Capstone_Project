import {useEffect, useState} from 'react';
import {useParams} from 'react-router-dom';
import axios from 'axios';
import { FaBookmark, FaPencilAlt, FaLeaf, FaSeedling, FaMapMarkerAlt, FaFlask, FaBook, FaCube } from 'react-icons/fa';

const PlantPage = () => {
    const {plant_id} = useParams();
    const [plant, setPlant] = useState(null);
    const [loading, setLoading] = useState(true);
    const [showPopup, setShowPopup] = useState(false);
    const [note, setNote] = useState('');
    const [activeTab, setActiveTab] = useState('overview');

    useEffect(() => {
        const fetchPlant = async () => {
            try {
                const response = await axios.get(`/plant/${plant_id}`);
                setPlant(response.data.plant);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching plant data:', error);
                setLoading(false);
            }
        };
        fetchPlant();
    }, [plant_id]);

    const handleAddBookmark = async () => {
        const token = localStorage.getItem('token');
        if (!token) {
            alert('Login/Signup for adding bookmark');
            return;
        }
        try {
            const headers = {
                'Content-Type': 'application/json',
                'auth-token': token
            };
            await axios.post('/user/addBookmark', {plant_id}, {headers});
            alert('Bookmark added successfully!');
        } catch (e) {
            console.error(e);
            alert('Failed to add bookmark');
        }
    };

    const handleAddNote = () => {
        const token = localStorage.getItem('token');
        if (!token) {
            alert('Login/Signup for adding note');
            return;
        }
        setShowPopup(true);
    };

    const handleNoteSubmit = async () => {
        if (!note.trim()) {
            alert('Please enter a note');
            return;
        }
        
        const token = localStorage.getItem('token');
        try {
            const headers = {
                'Content-Type': 'application/json',
                'auth-token': token
            };
            await axios.post('/user/addNote', { plant_id, note_text: note }, { headers });
            alert('Note added successfully!');
            setShowPopup(false);
            setNote('');
        } catch (e) {
            console.error(e);
            alert('Failed to add note');
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-xl">Loading plant details...</div>
            </div>
        );
    }

    if (!plant) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-xl text-red-600">Plant not found</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header Section */}
                <div className="bg-white rounded-lg shadow-lg overflow-hidden mb-6">
                    <div className="md:flex">
                        <div className="md:w-2/5">
                            <img 
                                className="w-full h-96 object-cover" 
                                alt={plant.common_names} 
                                src={plant.plantImage}
                            />
                        </div>
                        <div className="md:w-3/5 p-8">
                            <div className="flex items-center gap-2 mb-2">
                                <FaLeaf className="text-green-600 text-2xl" />
                                <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-semibold">
                                    {plant.ayush_system || 'Ayurveda'}
                                </span>
                                {plant.type && (
                                    <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold">
                                        {plant.type}
                                    </span>
                                )}
                            </div>
                            
                            <h1 className="text-4xl font-bold text-gray-900 mb-2">
                                {plant.common_names}
                            </h1>
                            <p className="text-xl italic text-gray-600 mb-6">
                                {plant.botanical_name}
                            </p>

                            <p className="text-gray-700 leading-relaxed mb-6">
                                {plant.description}
                            </p>

                            <div className="flex gap-4">
                                <button
                                    onClick={handleAddBookmark}
                                    className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition duration-200"
                                >
                                    <FaBookmark />
                                    Bookmark
                                </button>
                                <button
                                    onClick={handleAddNote}
                                    className="flex items-center gap-2 bg-gray-200 hover:bg-gray-300 text-gray-700 px-6 py-3 rounded-lg font-semibold transition duration-200"
                                >
                                    <FaPencilAlt />
                                    Add Note
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Tabs Navigation */}
                <div className="bg-white rounded-t-lg shadow-md">
                    <div className="flex border-b">
                        <button
                            onClick={() => setActiveTab('overview')}
                            className={`flex-1 px-6 py-4 text-center font-semibold transition duration-200 ${
                                activeTab === 'overview'
                                    ? 'border-b-4 border-green-600 text-green-600'
                                    : 'text-gray-600 hover:text-green-600'
                            }`}
                        >
                            <FaBook className="inline-block mr-2" />
                            Overview
                        </button>
                        <button
                            onClick={() => setActiveTab('medicinal')}
                            className={`flex-1 px-6 py-4 text-center font-semibold transition duration-200 ${
                                activeTab === 'medicinal'
                                    ? 'border-b-4 border-green-600 text-green-600'
                                    : 'text-gray-600 hover:text-green-600'
                            }`}
                        >
                            <FaFlask className="inline-block mr-2" />
                            Medicinal Uses
                        </button>
                        <button
                            onClick={() => setActiveTab('cultivation')}
                            className={`flex-1 px-6 py-4 text-center font-semibold transition duration-200 ${
                                activeTab === 'cultivation'
                                    ? 'border-b-4 border-green-600 text-green-600'
                                    : 'text-gray-600 hover:text-green-600'
                            }`}
                        >
                            <FaSeedling className="inline-block mr-2" />
                            Cultivation
                        </button>
                        <button
                            onClick={() => setActiveTab('3dmodel')}
                            className={`flex-1 px-6 py-4 text-center font-semibold transition duration-200 ${
                                activeTab === '3dmodel'
                                    ? 'border-b-4 border-green-600 text-green-600'
                                    : 'text-gray-600 hover:text-green-600'
                            }`}
                        >
                            <FaCube className="inline-block mr-2" />
                            3D Model
                        </button>
                    </div>
                </div>

                {/* Tab Content */}
                <div className="bg-white rounded-b-lg shadow-md p-8">
                    {activeTab === 'overview' && (
                        <div className="space-y-6">
                            <div>
                                <h3 className="text-2xl font-bold text-gray-900 mb-4">Plant Information</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="bg-gray-50 p-4 rounded-lg">
                                        <h4 className="font-semibold text-gray-700 mb-2 flex items-center gap-2">
                                            <FaLeaf className="text-green-600" />
                                            Habitat
                                        </h4>
                                        <p className="text-gray-600">{plant.habitat}</p>
                                    </div>

                                    {plant.region && (
                                        <div className="bg-gray-50 p-4 rounded-lg">
                                            <h4 className="font-semibold text-gray-700 mb-2 flex items-center gap-2">
                                                <FaMapMarkerAlt className="text-red-600" />
                                                Climate Region
                                            </h4>
                                            <p className="text-gray-600">{plant.region}</p>
                                        </div>
                                    )}

                                    {plant.parts_used && plant.parts_used.length > 0 && (
                                        <div className="bg-gray-50 p-4 rounded-lg">
                                            <h4 className="font-semibold text-gray-700 mb-2">Parts Used</h4>
                                            <div className="flex flex-wrap gap-2">
                                                {plant.parts_used.map((part, index) => (
                                                    <span key={index} className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
                                                        {part}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {plant.geographical_availability && plant.geographical_availability.length > 0 && (
                                        <div className="bg-gray-50 p-4 rounded-lg">
                                            <h4 className="font-semibold text-gray-700 mb-2">Geographical Availability</h4>
                                            <p className="text-gray-600">{plant.geographical_availability.join(', ')}</p>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {plant.category && plant.category.length > 0 && (
                                <div>
                                    <h4 className="font-semibold text-gray-700 mb-2">Categories</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {plant.category.map((cat, index) => (
                                            <span key={index} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                                                {cat}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === 'medicinal' && (
                        <div className="space-y-6">
                            <div>
                                <h3 className="text-2xl font-bold text-gray-900 mb-4">Medicinal Uses</h3>
                                <div className="bg-green-50 p-6 rounded-lg mb-6">
                                    <p className="text-gray-700 leading-relaxed">{plant.medicinal_uses}</p>
                                </div>
                            </div>

                            {plant.benefits && plant.benefits.length > 0 && (
                                <div>
                                    <h4 className="text-xl font-semibold text-gray-900 mb-4">Health Benefits</h4>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {plant.benefits.map((benefit, index) => (
                                            <div key={index} className="flex items-start gap-3 bg-gray-50 p-4 rounded-lg">
                                                <div className="w-2 h-2 bg-green-600 rounded-full mt-2"></div>
                                                <p className="text-gray-700">{benefit}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === 'cultivation' && (
                        <div className="space-y-6">
                            <div>
                                <h3 className="text-2xl font-bold text-gray-900 mb-4">Cultivation Methods</h3>
                                <div className="bg-blue-50 p-6 rounded-lg">
                                    <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                                        {plant.cultivation_methods}
                                    </p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {plant.habitat && (
                                    <div className="bg-gray-50 p-4 rounded-lg">
                                        <h4 className="font-semibold text-gray-700 mb-2">Natural Habitat</h4>
                                        <p className="text-gray-600">{plant.habitat}</p>
                                    </div>
                                )}
                                {plant.region && (
                                    <div className="bg-gray-50 p-4 rounded-lg">
                                        <h4 className="font-semibold text-gray-700 mb-2">Best Climate</h4>
                                        <p className="text-gray-600">{plant.region}</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {activeTab === '3dmodel' && (
                        <div className="text-center py-12">
                            {plant.threeDModel ? (
                                <div className="space-y-4">
                                    <h3 className="text-2xl font-bold text-gray-900 mb-4">3D Plant Model</h3>
                                    <p className="text-gray-600 mb-4">Interactive 3D model of {plant.common_names}</p>
                                    <div className="bg-gray-100 rounded-lg p-8">
                                        <p className="text-gray-500">3D Model Viewer Integration</p>
                                        <p className="text-sm text-gray-400 mt-2">Model URL: {plant.threeDModel}</p>
                                        <a 
                                            href={plant.threeDModel} 
                                            target="_blank" 
                                            rel="noopener noreferrer"
                                            className="inline-block mt-4 px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                                        >
                                            View 3D Model
                                        </a>
                                    </div>
                                </div>
                            ) : (
                                <p className="text-gray-500">No 3D model available for this plant</p>
                            )}
                        </div>
                    )}
                </div>
            </div>

            {/* Note Popup */}
            {showPopup && (
                <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
                    <div className="bg-white p-8 rounded-lg shadow-xl max-w-md w-full mx-4">
                        <h2 className="text-2xl font-bold mb-4 text-gray-900">Add Note</h2>
                        <p className="text-gray-600 mb-4">Add a personal note for {plant.common_names}</p>
                        <textarea
                            className="w-full p-3 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-green-500"
                            rows="5"
                            placeholder="Enter your notes here..."
                            value={note}
                            onChange={(e) => setNote(e.target.value)}
                        />
                        <div className="flex justify-end gap-3">
                            <button
                                onClick={() => {
                                    setShowPopup(false);
                                    setNote('');
                                }}
                                className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 font-semibold"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleNoteSubmit}
                                className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-semibold"
                            >
                                Save Note
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default PlantPage;