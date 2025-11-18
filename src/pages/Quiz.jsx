import { useState, useEffect, useCallback } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { QuestionCard } from '@/components/QuestionCard';
import { Timer } from '@/components/Timer';
import { quizQuestions, difficulties } from '@/data/quizData';
import { ArrowLeft, ArrowRight, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';
import { Header } from '@/components/Header';

const Quiz = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const category = searchParams.get('category');
  const difficulty = searchParams.get('difficulty');

  const [questions] = useState(quizQuestions[category][difficulty]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeSpent, setTimeSpent] = useState({});
  const [startTime, setStartTime] = useState(Date.now());
  const [timerKey, setTimerKey] = useState(0);

  const difficultyConfig = difficulties.find(d => d.id === difficulty);
  const currentQuestion = questions[currentQuestionIndex];

  useEffect(() => {
    setStartTime(Date.now());
    setTimerKey(prev => prev + 1);
  }, [currentQuestionIndex]);

  const recordTimeSpent = useCallback(() => {
    const elapsed = Math.floor((Date.now() - startTime) / 1000);
    setTimeSpent(prev => ({
      ...prev,
      [currentQuestionIndex]: elapsed
    }));
  }, [currentQuestionIndex, startTime]);

  const handleSelectAnswer = (answerIndex) => {
    setAnswers(prev => ({
      ...prev,
      [currentQuestionIndex]: answerIndex
    }));
  };

  const handleNext = () => {
    if (answers[currentQuestionIndex] === undefined) {
      toast.error('Please select an answer before proceeding');
      return;
    }
    
    recordTimeSpent();
    
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    }
  };

  const handlePrevious = () => {
    recordTimeSpent();
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const handleTimeUp = useCallback(() => {
    recordTimeSpent();
    
    if (currentQuestionIndex < questions.length - 1) {
      toast.warning('Time is up! Moving to next question');
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      handleSubmit();
    }
  }, [currentQuestionIndex, questions.length, recordTimeSpent]);

  const handleSubmit = () => {
    recordTimeSpent();
    
    const results = {
      category,
      difficulty,
      answers,
      timeSpent,
      questions,
      totalQuestions: questions.length
    };
    
    localStorage.setItem('quizResults', JSON.stringify(results));
    navigate('/results');
  };

  if (!category || !difficulty || !questions) {
    navigate('/select-category');
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-hero">
      <Header />
      <div className="p-4 py-8">
        <div className="max-w-3xl mx-auto space-y-6">
          
          <div className="text-center">
            <h1 className="text-xl md:text-2xl font-bold capitalize text-foreground">
              {category} - {difficulty}
            </h1>
          </div>
          
          <div className="w-10" />

        <Timer 
          key={timerKey}
          duration={difficultyConfig.time} 
          onTimeUp={handleTimeUp}
          isActive={true}
        />

        <QuestionCard
          question={currentQuestion}
          selectedAnswer={answers[currentQuestionIndex]}
          onSelectAnswer={handleSelectAnswer}
          questionNumber={currentQuestionIndex + 1}
          totalQuestions={questions.length}
        />

        <div className="flex justify-between gap-4">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={currentQuestionIndex === 0}
            className="flex-1"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Previous
          </Button>

          {currentQuestionIndex === questions.length - 1 ? (
            <Button
              onClick={handleSubmit}
              disabled={answers[currentQuestionIndex] === undefined}
              className="flex-1 bg-gradient-primary hover:opacity-90 shadow-glow"
            >
              Submit Quiz
              <CheckCircle className="ml-2 h-4 w-4" />
            </Button>
          ) : (
            <Button
              onClick={handleNext}
              disabled={answers[currentQuestionIndex] === undefined}
              className="flex-1 bg-gradient-primary hover:opacity-90"
            >
              Next
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          )}
        </div>

        <div className="flex justify-center gap-2 flex-wrap">
          {questions.map((_, idx) => (
            <button
              key={idx}
              onClick={() => {
                recordTimeSpent();
                setCurrentQuestionIndex(idx);
              }}
              className={`w-10 h-10 rounded-lg font-semibold transition-all ${
                idx === currentQuestionIndex
                  ? 'bg-primary text-primary-foreground shadow-glow'
                  : answers[idx] !== undefined
                  ? 'bg-success/20 text-success border-2 border-success'
                  : 'bg-muted text-muted-foreground border-2 border-border'
              }`}
            >
              {idx + 1}
            </button>
          ))}
        </div>
      </div>
      </div>
    </div>
  );
};

export default Quiz;
