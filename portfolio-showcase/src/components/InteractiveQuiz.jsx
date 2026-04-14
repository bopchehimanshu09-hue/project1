import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, RotateCcw, ArrowRight } from 'lucide-react';

const InteractiveQuiz = ({ darkMode }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [showResult, setShowResult] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);

  const questions = [
    {
      id: 1,
      question: "What's your preferred way to style components?",
      options: [
        { id: 'a', text: 'Inline styles and CSS modules', tech: 'React' },
        { id: 'b', text: 'Utility-first like Tailwind', tech: 'Vue' },
        { id: 'c', text: 'CSS-in-JS libraries', tech: 'Angular' },
        { id: 'd', text: 'Plain CSS with preprocessors', tech: 'Svelte' },
      ],
    },
    {
      id: 2,
      question: "How do you handle state management?",
      options: [
        { id: 'a', text: 'Context API and hooks', tech: 'React' },
        { id: 'b', text: 'Vuex or Pinia', tech: 'Vue' },
        { id: 'c', text: 'RxJS and NgRx', tech: 'Angular' },
        { id: 'd', text: 'Stores with simple syntax', tech: 'Svelte' },
      ],
    },
    {
      id: 3,
      question: "What type of projects do you enjoy most?",
      options: [
        { id: 'a', text: 'Complex dashboards and apps', tech: 'React' },
        { id: 'b', text: 'Progressive web apps', tech: 'Vue' },
        { id: 'c', text: 'Enterprise-level applications', tech: 'Angular' },
        { id: 'd', text: 'Lightweight, fast experiences', tech: 'Svelte' },
      ],
    },
    {
      id: 4,
      question: "Preferred learning style?",
      options: [
        { id: 'a', text: 'Extensive documentation', tech: 'React' },
        { id: 'b', text: 'Step-by-step guides', tech: 'Vue' },
        { id: 'c', text: 'Structured courses', tech: 'Angular' },
        { id: 'd', text: 'Learn by doing', tech: 'Svelte' },
      ],
    },
    {
      id: 5,
      question: "What matters most in a framework?",
      options: [
        { id: 'a', text: 'Ecosystem and community', tech: 'React' },
        { id: 'b', text: 'Ease of use', tech: 'Vue' },
        { id: 'c', text: 'Built-in features', tech: 'Angular' },
        { id: 'd', text: 'Performance and simplicity', tech: 'Svelte' },
      ],
    },
  ];

  const techResults = {
    React: {
      title: 'You are React!',
      description: 'You value flexibility, a massive ecosystem, and component-based architecture. You love building complex, scalable applications with endless possibilities.',
      color: '#61dafb',
      icon: '⚛️',
    },
    Vue: {
      title: 'You are Vue!',
      description: 'You appreciate simplicity, gentle learning curve, and elegant design. You prefer progressive adoption and clean, maintainable code.',
      color: '#42b883',
      icon: '💚',
    },
    Angular: {
      title: 'You are Angular!',
      description: 'You love structure, TypeScript, and comprehensive solutions. You excel at building enterprise-grade applications with strong conventions.',
      color: '#dd0031',
      icon: '🅰️',
    },
    Svelte: {
      title: 'You are Svelte!',
      description: 'You value performance, simplicity, and writing less code. You prefer compile-time magic over runtime overhead.',
      color: '#ff3e00',
      icon: '🔥',
    },
  };

  const handleAnswerSelect = (answerId, tech) => {
    setSelectedAnswer(answerId);
  };

  const handleNext = () => {
    if (selectedAnswer) {
      const answer = questions[currentQuestion].options.find(o => o.id === selectedAnswer);
      setAnswers([...answers, answer.tech]);
      setSelectedAnswer(null);
      
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
      } else {
        setShowResult(true);
      }
    }
  };

  const calculateResult = () => {
    const counts = answers.reduce((acc, tech) => {
      acc[tech] = (acc[tech] || 0) + 1;
      return acc;
    }, {});
    
    return Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0];
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setAnswers([]);
    setShowResult(false);
    setSelectedAnswer(null);
  };

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  if (showResult) {
    const resultTech = calculateResult();
    const result = techResults[resultTech];

    return (
      <motion.div 
        className="quiz-result"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <motion.div 
          className="result-icon"
          style={{ backgroundColor: result.color }}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', delay: 0.2 }}
        >
          {result.icon}
        </motion.div>

        <h2>{result.title}</h2>
        <p className="result-description">{result.description}</p>

        <div className="result-summary">
          <h3>Your Answers:</h3>
          <div className="answers-grid">
            {answers.map((answer, index) => (
              <motion.div
                key={index}
                className="answer-badge"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <CheckCircle size={16} />
                <span>{questions[index].options.find(o => o.tech === answer)?.text}</span>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.button
          className="reset-btn"
          onClick={resetQuiz}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <RotateCcw size={20} />
          Take Quiz Again
        </motion.button>
      </motion.div>
    );
  }

  return (
    <motion.div 
      className="interactive-quiz"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="quiz-header">
        <h2>Which Tech Stack Are You?</h2>
        <div className="progress-container">
          <div className="progress-bar" style={{ width: `${progress}%` }} />
          <span className="progress-text">{Math.round(progress)}%</span>
        </div>
        <p className="question-counter">
          Question {currentQuestion + 1} of {questions.length}
        </p>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestion}
          className="question-card"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.3 }}
        >
          <h3>{questions[currentQuestion].question}</h3>

          <div className="options-grid">
            {questions[currentQuestion].options.map((option) => (
              <motion.button
                key={option.id}
                className={`option-card ${selectedAnswer === option.id ? 'selected' : ''}`}
                onClick={() => handleAnswerSelect(option.id, option.tech)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="option-letter">{option.id.toUpperCase()}</span>
                <span className="option-text">{option.text}</span>
              </motion.button>
            ))}
          </div>

          <motion.button
            className="next-btn"
            onClick={handleNext}
            disabled={!selectedAnswer}
            whileHover={{ scale: selectedAnswer ? 1.05 : 1 }}
            whileTap={{ scale: selectedAnswer ? 0.95 : 1 }}
          >
            {currentQuestion < questions.length - 1 ? 'Next Question' : 'See Results'}
            <ArrowRight size={20} />
          </motion.button>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
};

export default InteractiveQuiz;
