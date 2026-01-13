'use client'

import { useState, useEffect } from "react";
import Image from "next/image";

interface Question {
    id: number;
    question: string;
    image?: string;
}

interface TestsProps {
    onComplete?: () => void;
}

export default function Tests({ onComplete }: TestsProps) {
    const [questions, setQuestions] = useState<Question[]>([]);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [answers, setAnswers] = useState<Record<number, string>>({});
    const [shaking, setShaking] = useState(false);

    useEffect(() => {
        // Fetch questions from server (no answers included)
        fetch('/api/get-questions')
            .then(res => res.json())
            .then(data => setQuestions(data.questions))
            .catch(err => console.error('Error fetching questions:', err));
    }, []);

    // Check if 10 questions are completed and call onComplete
    useEffect(() => {
        if (currentQuestionIndex >= 10 && onComplete) {
            onComplete();
        }
    }, [currentQuestionIndex, onComplete]);

    const currentQuestion = questions[currentQuestionIndex];

    const validateAnswer = async (questionId: number) => {
        const answer = answers[questionId];
        if (!answer) return;
        
        try {
            const response = await fetch('/api/validate-answer', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ questionId, answer }),
            });

            const data = await response.json();
            
            // Only advance to next question if answer is correct
            if (data.correct) {
                setTimeout(() => {
                    setCurrentQuestionIndex(prev => prev + 1);
                }, 1000);
            } else {
                // Shake button on incorrect answer
                setShaking(true);
                setTimeout(() => {
                    setShaking(false);
                }, 1000);
            }
        } catch (error) {
            console.error('Error validating answer:', error);
        }
    };

    if (questions.length === 0) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <p>Loading questions...</p>
            </div>
        );
    }

    // Check if all questions are completed
    const allQuestionsCompleted = currentQuestionIndex >= questions.length;

    return (
        <div className="flex items-center justify-center min-h-screen">
            <div className="max-w-2xl w-full px-8">
                {allQuestionsCompleted ? (
                    <div className="text-center">
                        <h2 className="text-2xl font-semibold mb-4 text-green-600">🎉 Congratulations!</h2>
                        <p className="text-lg">You&apos;ve answered all questions correctly!</p>
                    </div>
                ) : (
                    /* Current question */
                    currentQuestion && (
                        <div className="text-center">
                            {currentQuestion.image && (
                                <div className="mb-6 flex justify-center">
                                    <div className="relative w-full max-w-lg rounded-lg shadow-lg overflow-hidden" style={{ minHeight: '200px', maxHeight: '500px' }}>
                                        <Image 
                                            src={currentQuestion.image} 
                                            alt={currentQuestion.question} 
                                            fill
                                            className="object-contain"
                                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                        />
                                    </div>
                                </div>
                            )}
                            <h2 className="text-xl font-semibold mb-6">{currentQuestion.question}</h2>
                            <div className="flex gap-2 justify-center">
                                <input
                                    type="text"
                                    value={answers[currentQuestion.id] || ''}
                                    onChange={(e) => setAnswers(prev => ({ ...prev, [currentQuestion.id]: e.target.value }))}
                                    className="bg-blue-300 border border-blue-300 rounded px-3 py-2 flex-1 max-w-md"
                                    placeholder="Enter your answer"
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter' && answers[currentQuestion.id]) {
                                            validateAnswer(currentQuestion.id);
                                        }
                                    }}
                                />
                                <button
                                    onClick={() => validateAnswer(currentQuestion.id)}
                                    disabled={!answers[currentQuestion.id]}
                                    className={`bg-blue-300 text-white px-4 py-2 rounded hover:bg-blue-300 disabled:bg-gray-400 ${shaking ? 'animate-shake' : ''}`}
                                >
                                    Submit
                                </button>
                            </div>
                        </div>
                    )
                )}
            </div>
        </div>
    );
}