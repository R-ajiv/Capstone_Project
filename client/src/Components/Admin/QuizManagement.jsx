import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const QuizManagement = () => {
    const navigate = useNavigate();
    const [quizzes, setQuizzes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showAddModal, setShowAddModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [selectedQuiz, setSelectedQuiz] = useState(null);

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token) {
            navigate('/login');
            return;
        }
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

    const handleDelete = async (quizId) => {
        if (!window.confirm('Are you sure you want to delete this quiz?')) {
            return;
        }

        try {
            const token = localStorage.getItem('token');
            await axios.delete(`/quiz/delete/${quizId}`, {
                headers: { 'auth-token': token }
            });
            alert('Quiz deleted successfully!');
            fetchQuizzes();
        } catch (error) {
            console.error('Error deleting quiz:', error);
            alert(error.response?.data?.message || 'Failed to delete quiz');
        }
    };

    const handleEdit = (quiz) => {
        setSelectedQuiz(quiz);
        setShowEditModal(true);
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-xl">Loading...</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">Quiz Management</h1>
                    <button
                        onClick={() => setShowAddModal(true)}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold shadow-md transition duration-200"
                    >
                        + Create New Quiz
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {quizzes.map((quiz) => (
                        <div key={quiz._id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition duration-200">
                            <div className="flex justify-between items-start mb-3">
                                <h3 className="text-xl font-bold text-gray-900">{quiz.title}</h3>
                                <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                                    quiz.difficulty === 'Easy' ? 'bg-green-100 text-green-800' :
                                    quiz.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                                    'bg-red-100 text-red-800'
                                }`}>
                                    {quiz.difficulty}
                                </span>
                            </div>
                            <p className="text-gray-600 text-sm mb-4">{quiz.description}</p>
                            <div className="space-y-2 mb-4">
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">Questions:</span>
                                    <span className="font-semibold">{quiz.questions?.length || 0}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">AYUSH System:</span>
                                    <span className="font-semibold">{quiz.ayush_system}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">Time Limit:</span>
                                    <span className="font-semibold">{quiz.time_limit}s</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">Status:</span>
                                    <span className={`font-semibold ${quiz.is_active ? 'text-green-600' : 'text-red-600'}`}>
                                        {quiz.is_active ? 'Active' : 'Inactive'}
                                    </span>
                                </div>
                            </div>
                            <div className="flex space-x-3">
                                <button
                                    onClick={() => handleEdit(quiz)}
                                    className="flex-1 bg-blue-50 text-blue-600 px-4 py-2 rounded-md hover:bg-blue-100 font-semibold"
                                >
                                    Edit
                                </button>
                                <button
                                    onClick={() => handleDelete(quiz._id)}
                                    className="flex-1 bg-red-50 text-red-600 px-4 py-2 rounded-md hover:bg-red-100 font-semibold"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {quizzes.length === 0 && (
                    <div className="text-center py-12">
                        <p className="text-gray-500 text-lg">No quizzes found. Create your first quiz!</p>
                    </div>
                )}
            </div>

            {showAddModal && (
                <QuizFormModal
                    isOpen={showAddModal}
                    onClose={() => setShowAddModal(false)}
                    onSuccess={fetchQuizzes}
                />
            )}

            {showEditModal && (
                <QuizFormModal
                    isOpen={showEditModal}
                    onClose={() => {
                        setShowEditModal(false);
                        setSelectedQuiz(null);
                    }}
                    onSuccess={fetchQuizzes}
                    quiz={selectedQuiz}
                />
            )}
        </div>
    );
};

const QuizFormModal = ({ isOpen, onClose, onSuccess, quiz = null }) => {
    const isEdit = Boolean(quiz);
    const [formData, setFormData] = useState({
        title: quiz?.title || '',
        description: quiz?.description || '',
        ayush_system: quiz?.ayush_system || 'General',
        difficulty: quiz?.difficulty || 'Medium',
        time_limit: quiz?.time_limit || 600,
        is_active: quiz?.is_active !== undefined ? quiz.is_active : true,
        questions: quiz?.questions || [
            {
                question_text: '',
                options: ['', '', '', ''],
                correct_answer: 0,
                explanation: ''
            }
        ]
    });

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : (name === 'time_limit' ? parseInt(value) : value)
        }));
    };

    const handleQuestionChange = (index, field, value) => {
        const updatedQuestions = [...formData.questions];
        updatedQuestions[index] = {
            ...updatedQuestions[index],
            [field]: value
        };
        setFormData(prev => ({ ...prev, questions: updatedQuestions }));
    };

    const handleOptionChange = (questionIndex, optionIndex, value) => {
        const updatedQuestions = [...formData.questions];
        updatedQuestions[questionIndex].options[optionIndex] = value;
        setFormData(prev => ({ ...prev, questions: updatedQuestions }));
    };

    const addQuestion = () => {
        setFormData(prev => ({
            ...prev,
            questions: [
                ...prev.questions,
                {
                    question_text: '',
                    options: ['', '', '', ''],
                    correct_answer: 0,
                    explanation: ''
                }
            ]
        }));
    };

    const removeQuestion = (index) => {
        if (formData.questions.length === 1) {
            alert('Quiz must have at least one question');
            return;
        }
        const updatedQuestions = formData.questions.filter((_, i) => i !== index);
        setFormData(prev => ({ ...prev, questions: updatedQuestions }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const token = localStorage.getItem('token');
            const url = isEdit ? `/quiz/update/${quiz._id}` : '/quiz/create';
            const method = isEdit ? 'put' : 'post';

            await axios[method](url, formData, {
                headers: { 'auth-token': token }
            });

            alert(`Quiz ${isEdit ? 'updated' : 'created'} successfully!`);
            onSuccess();
            onClose();
        } catch (error) {
            console.error('Error saving quiz:', error);
            alert(error.response?.data?.error || `Failed to ${isEdit ? 'update' : 'create'} quiz`);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 overflow-y-auto">
            <div className="bg-white rounded-lg p-8 max-w-4xl w-full mx-4 my-8 max-h-[90vh] overflow-y-auto">
                <h2 className="text-2xl font-bold mb-6">{isEdit ? 'Edit' : 'Create'} Quiz</h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Quiz Title *
                            </label>
                            <input
                                type="text"
                                name="title"
                                value={formData.title}
                                onChange={handleChange}
                                required
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Description *
                            </label>
                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                required
                                rows="2"
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                AYUSH System
                            </label>
                            <select
                                name="ayush_system"
                                value={formData.ayush_system}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            >
                                <option value="General">General</option>
                                <option value="Ayurveda">Ayurveda</option>
                                <option value="Siddha">Siddha</option>
                                <option value="Unani">Unani</option>
                                <option value="Homeopathy">Homeopathy</option>
                                <option value="Yoga & Naturopathy">Yoga & Naturopathy</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Difficulty
                            </label>
                            <select
                                name="difficulty"
                                value={formData.difficulty}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            >
                                <option value="Easy">Easy</option>
                                <option value="Medium">Medium</option>
                                <option value="Hard">Hard</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Time Limit (seconds)
                            </label>
                            <input
                                type="number"
                                name="time_limit"
                                value={formData.time_limit}
                                onChange={handleChange}
                                min="60"
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <div className="flex items-center">
                            <input
                                type="checkbox"
                                name="is_active"
                                checked={formData.is_active}
                                onChange={handleChange}
                                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                            />
                            <label className="ml-2 block text-sm text-gray-700">
                                Active (visible to users)
                            </label>
                        </div>
                    </div>

                    <div className="border-t pt-6">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-semibold">Questions</h3>
                            <button
                                type="button"
                                onClick={addQuestion}
                                className="bg-blue-100 text-blue-600 px-4 py-2 rounded-md hover:bg-blue-200 font-semibold"
                            >
                                + Add Question
                            </button>
                        </div>

                        {formData.questions.map((question, qIndex) => (
                            <div key={qIndex} className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
                                <div className="flex justify-between items-start mb-3">
                                    <h4 className="font-semibold text-gray-700">Question {qIndex + 1}</h4>
                                    {formData.questions.length > 1 && (
                                        <button
                                            type="button"
                                            onClick={() => removeQuestion(qIndex)}
                                            className="text-red-600 hover:text-red-800 text-sm"
                                        >
                                            Remove
                                        </button>
                                    )}
                                </div>

                                <div className="space-y-3">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Question Text *
                                        </label>
                                        <input
                                            type="text"
                                            value={question.question_text}
                                            onChange={(e) => handleQuestionChange(qIndex, 'question_text', e.target.value)}
                                            required
                                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        />
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                        {question.options.map((option, oIndex) => (
                                            <div key={oIndex}>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                                    Option {oIndex + 1} *
                                                </label>
                                                <input
                                                    type="text"
                                                    value={option}
                                                    onChange={(e) => handleOptionChange(qIndex, oIndex, e.target.value)}
                                                    required
                                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                />
                                            </div>
                                        ))}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Correct Answer *
                                        </label>
                                        <select
                                            value={question.correct_answer}
                                            onChange={(e) => handleQuestionChange(qIndex, 'correct_answer', parseInt(e.target.value))}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        >
                                            <option value={0}>Option 1</option>
                                            <option value={1}>Option 2</option>
                                            <option value={2}>Option 3</option>
                                            <option value={3}>Option 4</option>
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Explanation (Optional)
                                        </label>
                                        <textarea
                                            value={question.explanation}
                                            onChange={(e) => handleQuestionChange(qIndex, 'explanation', e.target.value)}
                                            rows="2"
                                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="flex justify-end space-x-4 pt-4 border-t">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                        >
                            {isEdit ? 'Update' : 'Create'} Quiz
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default QuizManagement;

