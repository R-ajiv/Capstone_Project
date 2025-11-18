import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const QuizList = () => {
    const navigate = useNavigate();
    const [quizzes, setQuizzes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('All');

    useEffect(() => {
        fetchQuizzes();
    }, []);

    const fetchQuizzes = async () => {
        try {
            const response = await axios.get('/quiz/all');
            setQuizzes(response.data.quizzes);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching quizzes:', error);
            setLoading(false);
        }
    };

    const filteredQuizzes = filter === 'All'
        ? quizzes
        : quizzes.filter(quiz => quiz.difficulty === filter || quiz.ayush_system === filter);

    const handleStartQuiz = (quizId) => {
        const token = localStorage.getItem('token');
        if (!token) {
            alert('Please login to take the quiz');
            navigate('/login');
            return;
        }
        navigate(`/quiz/${quizId}`);
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-xl">Loading quizzes...</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">
                        Test Your Knowledge
                    </h1>
                    <p className="text-lg text-gray-600">
                        Challenge yourself with quizzes about herbal medicine and AYUSH systems
                    </p>
                </div>

                <div className="flex flex-wrap gap-2 justify-center mb-8">
                    {['All', 'Easy', 'Medium', 'Hard', 'Ayurveda', 'Siddha', 'Unani', 'Homeopathy', 'General'].map(
                        (filterOption) => (
                            <button
                                key={filterOption}
                                onClick={() => setFilter(filterOption)}
                                className={`px-4 py-2 rounded-lg font-semibold transition duration-200 ${
                                    filter === filterOption
                                        ? 'bg-blue-600 text-white'
                                        : 'bg-white text-gray-700 hover:bg-gray-100'
                                }`}
                            >
                                {filterOption}
                            </button>
                        )
                    )}
                </div>

                {filteredQuizzes.length === 0 ? (
                    <div className="text-center py-12">
                        <p className="text-gray-500 text-lg">No quizzes available at the moment</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredQuizzes.map((quiz) => (
                            <div
                                key={quiz._id}
                                className="bg-white rounded-lg shadow-md hover:shadow-xl transition duration-300 overflow-hidden"
                            >
                                <div className="p-6">
                                    <div className="flex justify-between items-start mb-3">
                                        <h3 className="text-xl font-bold text-gray-900 flex-1">
                                            {quiz.title}
                                        </h3>
                                        <span
                                            className={`px-3 py-1 text-xs font-semibold rounded-full ${
                                                quiz.difficulty === 'Easy'
                                                    ? 'bg-green-100 text-green-800'
                                                    : quiz.difficulty === 'Medium'
                                                    ? 'bg-yellow-100 text-yellow-800'
                                                    : 'bg-red-100 text-red-800'
                                            }`}
                                        >
                                            {quiz.difficulty}
                                        </span>
                                    </div>

                                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                                        {quiz.description}
                                    </p>

                                    <div className="space-y-2 mb-4 text-sm">
                                        <div className="flex justify-between">
                                            <span className="text-gray-500">Questions:</span>
                                            <span className="font-semibold text-gray-900">
                                                {quiz.questions?.length || 0}
                                            </span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-gray-500">System:</span>
                                            <span className="font-semibold text-gray-900">
                                                {quiz.ayush_system}
                                            </span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-gray-500">Time Limit:</span>
                                            <span className="font-semibold text-gray-900">
                                                {Math.floor(quiz.time_limit / 60)} minutes
                                            </span>
                                        </div>
                                    </div>

                                    <button
                                        onClick={() => handleStartQuiz(quiz._id)}
                                        className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-lg font-semibold transition duration-200"
                                    >
                                        Start Quiz
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default QuizList;

