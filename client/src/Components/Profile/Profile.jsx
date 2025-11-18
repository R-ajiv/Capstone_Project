import {useEffect, useState} from 'react';
import axios from "axios";
import {FaPencilAlt, FaTrophy} from "react-icons/fa";

const Profile = () => {
    const [profile, setProfile] = useState(null);
    const [quizResults, setQuizResults] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [activeTab, setActiveTab] = useState('bookmarks');

    useEffect(() => {
        const token = localStorage.getItem('token');
        const fetchProfile = async () => {
            try {
                const response = await axios.get('/user/profile', {
                    headers: {
                        'Content-Type': 'application/json',
                        'auth-token': token,
                    }
                });
                setProfile(response.data.profile);
                console.log(response.data.profile);
            } catch (err) {
                setError(err.message);
            }
        };

        const fetchQuizResults = async () => {
            try {
                const response = await axios.get('/quiz/results', {
                    headers: {
                        'auth-token': token,
                    }
                });
                setQuizResults(response.data.results);
            } catch (err) {
                console.error('Error fetching quiz results:', err);
            }
        };

        fetchProfile();
        fetchQuizResults();
        setLoading(false);
    }, []);

    if (loading) {
        return <div className="h-screen w-screen flex justify-center items-center">Loading...</div>;
    }

    if (!profile) {
        return;
    }

    return (
        <div className="mx-auto p-6 min-h-screen flex gap-4 w-full">
            {/* Left side - Profile details */}
            <div className="w-full md:w-1/3 p-4">
                <div className="bg-white p-6 shadow-md rounded-md">
                    <img
                        src={profile.user_info.profile_img}
                        alt="Person"
                        className="rounded-full w-48 h-48 mx-auto object-cover"
                    />
                    <h2 className="text-2xl text-center mt-4">{profile.user_info.name}</h2>
                    <p className="text-gray-600 text-center mt-2">{profile.user_info.username}</p>
                    <div className="mt-4">
                        <p className="text-gray-700">Email: {profile.user_info.email}</p>
                    </div>

                    {/* Stats */}
                    <div className="mt-6 pt-6 border-t">
                        <h3 className="text-lg font-semibold mb-4">Statistics</h3>
                        <div className="space-y-3">
                            <div className="flex justify-between">
                                <span className="text-gray-600">Bookmarks</span>
                                <span className="font-semibold">{profile.bookmarks?.length || 0}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Notes</span>
                                <span className="font-semibold">{profile.notes?.length || 0}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Quizzes Taken</span>
                                <span className="font-semibold">{quizResults.length}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right side - Tabs */}
            <div className="flex flex-col gap-4 w-full">
                {/* Tab Navigation */}
                <div className="bg-white rounded-md shadow-md">
                    <div className="flex border-b">
                        <button
                            onClick={() => setActiveTab('bookmarks')}
                            className={`flex-1 px-6 py-3 text-center font-semibold ${
                                activeTab === 'bookmarks'
                                    ? 'border-b-2 border-blue-600 text-blue-600'
                                    : 'text-gray-600'
                            }`}
                        >
                            Bookmarks
                        </button>
                        <button
                            onClick={() => setActiveTab('notes')}
                            className={`flex-1 px-6 py-3 text-center font-semibold ${
                                activeTab === 'notes'
                                    ? 'border-b-2 border-blue-600 text-blue-600'
                                    : 'text-gray-600'
                            }`}
                        >
                            Notes
                        </button>
                        <button
                            onClick={() => setActiveTab('quizzes')}
                            className={`flex-1 px-6 py-3 text-center font-semibold ${
                                activeTab === 'quizzes'
                                    ? 'border-b-2 border-blue-600 text-blue-600'
                                    : 'text-gray-600'
                            }`}
                        >
                            Quiz History
                        </button>
                    </div>
                </div>

                {/* Tab Content */}
                <div className="bg-white p-6 shadow-md rounded-md">
                    {activeTab === 'bookmarks' && (
                        <div>
                            <h3 className="text-xl font-semibold mb-4">Bookmarked Plants</h3>
                            {profile.bookmarks?.length === 0 ? (
                                <p className="text-gray-500">No bookmarks yet</p>
                            ) : (
                                <div className="space-y-4">
                                    {profile.bookmarks?.map(({plant_id: plant, _id: id}) => (
                                        <div key={id} className="flex items-center p-4 border rounded-lg hover:shadow-md transition">
                                            <img
                                                src={plant.plantImage}
                                                alt={plant.botanical_name}
                                                className="w-20 h-20 rounded-md object-cover mr-4"
                                            />
                                            <div>
                                                <h4 className="text-lg font-medium">{plant.common_names}</h4>
                                                <h4 className="text-sm italic text-gray-600">{plant.botanical_name}</h4>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === 'notes' && (
                        <div>
                            <h3 className="text-xl font-semibold mb-4">My Notes</h3>
                            {profile.notes?.length === 0 ? (
                                <p className="text-gray-500">No notes yet</p>
                            ) : (
                                <div className="space-y-4">
                                    {profile.notes?.map(({plant_id: plant, note_text}) => (
                                        <div key={plant._id} className="p-4 border rounded-lg hover:shadow-md transition">
                                            <div className="flex mb-3">
                                                <img
                                                    src={plant.plantImage}
                                                    alt={plant.botanical_name}
                                                    className="w-16 h-16 object-cover rounded-md mr-4"
                                                />
                                                <div>
                                                    <h4 className="text-lg font-medium">{plant.common_names}</h4>
                                                    <h4 className="text-sm italic text-gray-600">{plant.botanical_name}</h4>
                                                </div>
                                            </div>
                                            <div className="bg-gray-50 p-3 rounded-md flex items-start gap-3">
                                                <FaPencilAlt className="h-4 w-4 mt-1 text-gray-600"/>
                                                <p className="text-gray-700">{note_text}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === 'quizzes' && (
                        <div>
                            <h3 className="text-xl font-semibold mb-4">Quiz History</h3>
                            {quizResults.length === 0 ? (
                                <p className="text-gray-500">No quiz attempts yet. <a href="/quizzes" className="text-blue-600">Take a quiz!</a></p>
                            ) : (
                                <div className="space-y-4">
                                    {quizResults.map((result) => (
                                        <div key={result._id} className="p-4 border rounded-lg hover:shadow-md transition">
                                            <div className="flex justify-between items-start mb-3">
                                                <div>
                                                    <h4 className="text-lg font-semibold">{result.quiz_id?.title}</h4>
                                                    <p className="text-sm text-gray-600">{result.quiz_id?.description}</p>
                                                    <p className="text-xs text-gray-500 mt-1">
                                                        {new Date(result.createdAt).toLocaleDateString()}
                                                    </p>
                                                </div>
                                                <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
                                                    result.quiz_id?.difficulty === 'Easy'
                                                        ? 'bg-green-100 text-green-800'
                                                        : result.quiz_id?.difficulty === 'Medium'
                                                        ? 'bg-yellow-100 text-yellow-800'
                                                        : 'bg-red-100 text-red-800'
                                                }`}>
                                                    {result.quiz_id?.difficulty}
                                                </span>
                                            </div>
                                            <div className="flex items-center gap-4">
                                                <div className="flex items-center gap-2">
                                                    <FaTrophy className={`h-5 w-5 ${
                                                        result.percentage >= 80 ? 'text-yellow-500' :
                                                        result.percentage >= 60 ? 'text-gray-400' :
                                                        'text-orange-500'
                                                    }`}/>
                                                    <span className="text-2xl font-bold text-gray-900">
                                                        {result.percentage.toFixed(0)}%
                                                    </span>
                                                </div>
                                                <div className="text-sm text-gray-600">
                                                    {result.score} / {result.total_questions} correct
                                                </div>
                                                <div className="text-sm text-gray-600 ml-auto">
                                                    Time: {Math.floor(result.time_taken / 60)}:{(result.time_taken % 60).toString().padStart(2, '0')}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Profile;
