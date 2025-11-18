import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const QuizTaking = () => {
    const { quiz_id } = useParams();
    const navigate = useNavigate();
    const [quiz, setQuiz] = useState(null);
    const [loading, setLoading] = useState(true);
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [answers, setAnswers] = useState([]);
    const [timeLeft, setTimeLeft] = useState(0);
    const [showResult, setShowResult] = useState(false);
    const [result, setResult] = useState(null);

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token) {
            navigate('/login');
            return;
        }
        fetchQuiz();
    }, [quiz_id]);

    useEffect(() => {
        if (timeLeft > 0 && !showResult) {
            const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
            return () => clearTimeout(timer);
        } else if (timeLeft === 0 && quiz && !showResult) {
            handleSubmit();
        }
    }, [timeLeft, showResult]);

    const fetchQuiz = async () => {
        try {
            const response = await axios.get(`/quiz/${quiz_id}`);
            setQuiz(response.data.quiz);
            setTimeLeft(response.data.quiz.time_limit);
            setAnswers(new Array(response.data.quiz.questions.length).fill(null));
            setLoading(false);
        } catch (error) {
            console.error('Error fetching quiz:', error);
            alert('Failed to load quiz');
            navigate('/quizzes');
        }
    };

    const handleAnswerSelect = (answerIndex) => {
        const newAnswers = [...answers];
        newAnswers[currentQuestion] = answerIndex;
        setAnswers(newAnswers);
    };

    const handleNext = () => {
        if (currentQuestion < quiz.questions.length - 1) {
            setCurrentQuestion(currentQuestion + 1);
        }
    };

    const handlePrevious = () => {
        if (currentQuestion > 0) {
            setCurrentQuestion(currentQuestion - 1);
        }
    };

    const handleSubmit = async () => {
        const timeTaken = quiz.time_limit - timeLeft;
        const formattedAnswers = answers.map((answer, index) => ({
            question_index: index,
            selected_answer: answer !== null ? answer : 0
        }));

        try {
            const token = localStorage.getItem('token');
            const response = await axios.post(
                `/quiz/submit/${quiz_id}`,
                {
                    answers: formattedAnswers,
                    time_taken: timeTaken
                },
                {
                    headers: { 'auth-token': token }
                }
            );
            setResult(response.data.result);
            setShowResult(true);
        } catch (error) {
            console.error('Error submitting quiz:', error);
            alert('Failed to submit quiz');
        }
    };

    const formatTime = (seconds) => {
        const minutes = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${minutes}:${secs.toString().padStart(2, '0')}`;
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-xl">Loading quiz...</div>
            </div>
        );
    }

    if (showResult) {
        return (
            <div className="min-h-screen bg-gray-50 py-8">
                <div className="max-w-3xl mx-auto px-4">
                    <div className="bg-white rounded-lg shadow-lg p-8">
                        <div className="text-center mb-6">
                            <h2 className="text-3xl font-bold text-gray-900 mb-2">Quiz Completed!</h2>
                            <p className="text-gray-600">{quiz.title}</p>
                        </div>

                        <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-6 mb-6">
                            <div className="text-center">
                                <div className="text-6xl font-bold text-green-600 mb-2">
                                    {result.percentage.toFixed(1)}%
                                </div>
                                <div className="text-xl text-gray-700">
                                    {result.score} out of {result.total_questions} correct
                                </div>
                            </div>
                        </div>

                        <div className="space-y-4 mb-6">
                            {result.answers.map((answer, index) => (
                                <div
                                    key={index}
                                    className={`p-4 rounded-lg border-2 ${
                                        answer.is_correct
                                            ? 'border-green-500 bg-green-50'
                                            : 'border-red-500 bg-red-50'
                                    }`}
                                >
                                    <div className="flex justify-between items-start mb-2">
                                        <span className="font-semibold text-gray-900">
                                            Question {index + 1}
                                        </span>
                                        <span
                                            className={`px-3 py-1 rounded-full text-sm font-semibold ${
                                                answer.is_correct
                                                    ? 'bg-green-100 text-green-800'
                                                    : 'bg-red-100 text-red-800'
                                            }`}
                                        >
                                            {answer.is_correct ? 'Correct' : 'Wrong'}
                                        </span>
                                    </div>
                                    <p className="text-gray-700">{quiz.questions[index].question_text}</p>
                                </div>
                            ))}
                        </div>

                        <div className="flex justify-center space-x-4">
                            <button
                                onClick={() => navigate('/quizzes')}
                                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold"
                            >
                                Back to Quizzes
                            </button>
                            <button
                                onClick={() => navigate('/profile')}
                                className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 font-semibold"
                            >
                                View Profile
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    const question = quiz.questions[currentQuestion];
    const progress = ((currentQuestion + 1) / quiz.questions.length) * 100;

    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="max-w-4xl mx-auto px-4">
                <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                    <div className="bg-blue-600 text-white p-6">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-2xl font-bold">{quiz.title}</h2>
                            <div className="text-xl font-semibold">
                                Time: {formatTime(timeLeft)}
                            </div>
                        </div>
                        <div className="w-full bg-blue-400 rounded-full h-2">
                            <div
                                className="bg-white h-2 rounded-full transition-all duration-300"
                                style={{ width: `${progress}%` }}
                            ></div>
                        </div>
                        <div className="text-sm mt-2">
                            Question {currentQuestion + 1} of {quiz.questions.length}
                        </div>
                    </div>

                    <div className="p-8">
                        <div className="mb-8">
                            <h3 className="text-xl font-semibold text-gray-900 mb-6">
                                {question.question_text}
                            </h3>

                            <div className="space-y-3">
                                {question.options.map((option, index) => (
                                    <button
                                        key={index}
                                        onClick={() => handleAnswerSelect(index)}
                                        className={`w-full text-left p-4 rounded-lg border-2 transition duration-200 ${
                                            answers[currentQuestion] === index
                                                ? 'border-blue-600 bg-blue-50'
                                                : 'border-gray-300 hover:border-blue-300 hover:bg-gray-50'
                                        }`}
                                    >
                                        <div className="flex items-center">
                                            <div
                                                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center mr-3 ${
                                                    answers[currentQuestion] === index
                                                        ? 'border-blue-600 bg-blue-600'
                                                        : 'border-gray-400'
                                                }`}
                                            >
                                                {answers[currentQuestion] === index && (
                                                    <div className="w-3 h-3 bg-white rounded-full"></div>
                                                )}
                                            </div>
                                            <span className="text-gray-900">{option}</span>
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="flex justify-between">
                            <button
                                onClick={handlePrevious}
                                disabled={currentQuestion === 0}
                                className={`px-6 py-3 rounded-lg font-semibold ${
                                    currentQuestion === 0
                                        ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                }`}
                            >
                                Previous
                            </button>

                            {currentQuestion === quiz.questions.length - 1 ? (
                                <button
                                    onClick={handleSubmit}
                                    className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-semibold"
                                >
                                    Submit Quiz
                                </button>
                            ) : (
                                <button
                                    onClick={handleNext}
                                    className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold"
                                >
                                    Next
                                </button>
                            )}
                        </div>
                    </div>
                </div>

                <div className="mt-6 bg-white rounded-lg shadow p-4">
                    <div className="flex flex-wrap gap-2">
                        {quiz.questions.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setCurrentQuestion(index)}
                                className={`w-10 h-10 rounded-lg font-semibold ${
                                    index === currentQuestion
                                        ? 'bg-blue-600 text-white'
                                        : answers[index] !== null
                                        ? 'bg-green-100 text-green-800'
                                        : 'bg-gray-200 text-gray-700'
                                }`}
                            >
                                {index + 1}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default QuizTaking;

