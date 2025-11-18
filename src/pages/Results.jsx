import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Trophy, Clock, CheckCircle, XCircle, Home, RotateCcw } from 'lucide-react';
import { Header } from '@/components/Header';

const Results = () => {
  const navigate = useNavigate();
  const [results, setResults] = useState(null);
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const savedResults = localStorage.getItem('quizResults');
    if (!savedResults) {
      navigate('/');
      return;
    }

    const data = JSON.parse(savedResults);
    setResults(data);

    let correct = 0;
    let incorrect = 0;
    let totalTime = 0;
    const timeData = [];

    data.questions.forEach((question, idx) => {
      const userAnswer = data.answers[idx];
      const isCorrect = userAnswer === question.correctAnswer;
      
      if (isCorrect) correct++;
      else if (userAnswer !== undefined) incorrect++;
      
      const time = data.timeSpent[idx] || 0;
      totalTime += time;
      
      timeData.push({
        name: `Q${idx + 1}`,
        time: time,
        status: isCorrect ? 'Correct' : userAnswer !== undefined ? 'Incorrect' : 'Skipped'
      });
    });

    const unanswered = data.totalQuestions - correct - incorrect;
    const percentage = Math.round((correct / data.totalQuestions) * 100);

    setStats({
      correct,
      incorrect,
      unanswered,
      totalTime,
      percentage,
      timeData,
      pieData: [
        { name: 'Correct', value: correct, color: 'hsl(var(--success))' },
        { name: 'Incorrect', value: incorrect, color: 'hsl(var(--destructive))' },
        { name: 'Unanswered', value: unanswered, color: 'hsl(30, 100%, 50%)' }
      ]
    });
  }, [navigate]);

  if (!results || !stats) return null;

  return (
    <div className="min-h-screen bg-gradient-hero">
      <Header />
      <div className="p-4 py-8">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-4">
            <Trophy className="w-10 h-10 text-primary" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground">Quiz Complete!</h1>
          <p className="text-xl text-muted-foreground capitalize">
            {results.category} - {results.difficulty}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="p-6 text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-3">
              <Trophy className="w-6 h-6 text-primary" />
            </div>
            <div className="text-3xl font-bold text-foreground mb-1">{stats.percentage}%</div>
            <div className="text-sm text-muted-foreground">Score</div>
          </Card>

          <Card className="p-6 text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-success/10 mb-3">
              <CheckCircle className="w-6 h-6 text-success" />
            </div>
            <div className="text-3xl font-bold text-success mb-1">{stats.correct}</div>
            <div className="text-sm text-muted-foreground">Correct</div>
          </Card>

          <Card className="p-6 text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-destructive/10 mb-3">
              <XCircle className="w-6 h-6 text-destructive" />
            </div>
            <div className="text-3xl font-bold text-destructive mb-1">{stats.incorrect}</div>
            <div className="text-sm text-muted-foreground">Incorrect</div>
          </Card>

          <Card className="p-6 text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-secondary/10 mb-3">
              <Clock className="w-6 h-6 text-secondary" />
            </div>
            <div className="text-3xl font-bold text-foreground mb-1">{stats.totalTime}s</div>
            <div className="text-sm text-muted-foreground">Total Time</div>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6">
            <h2 className="text-xl font-bold text-foreground mb-4">Performance Overview</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={stats.pieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {stats.pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </Card>

          <Card className="p-6">
            <h2 className="text-xl font-bold text-foreground mb-4">Time Spent Per Question</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={stats.timeData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))', 
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '0.5rem'
                  }} 
                />
                <Legend />
                <Bar dataKey="time" fill="hsl(var(--primary))" name="Seconds" />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </div>

        <Card className="p-6">
          <h2 className="text-xl font-bold text-foreground mb-4">Question Review</h2>
          <div className="space-y-4">
            {results.questions.map((question, idx) => {
              const userAnswer = results.answers[idx];
              const isCorrect = userAnswer === question.correctAnswer;
              const timeSpent = results.timeSpent[idx] || 0;

              return (
                <div key={idx} className="p-4 border border-border rounded-lg">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <h3 className="font-semibold text-foreground flex-1">
                      {idx + 1}. {question.question}
                    </h3>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-muted-foreground">{timeSpent}s</span>
                      {userAnswer !== undefined ? (
                        isCorrect ? (
                          <CheckCircle className="w-5 h-5 text-success flex-shrink-0" />
                        ) : (
                          <XCircle className="w-5 h-5 text-destructive flex-shrink-0" />
                        )
                      ) : (
                        <span className="text-xs text-muted-foreground">Unanswered</span>
                      )}
                    </div>
                  </div>
                  <div className="grid gap-2">
                    {question.options.map((option, optIdx) => (
                      <div
                        key={optIdx}
                        className={`p-3 rounded-lg text-sm ${
                          optIdx === question.correctAnswer
                            ? 'bg-success/10 border border-success text-success-foreground'
                            : userAnswer === optIdx
                            ? 'bg-destructive/10 border border-destructive text-destructive'
                            : 'bg-muted/50'
                        }`}
                      >
                        <span className="font-medium mr-2">{String.fromCharCode(65 + optIdx)}.</span>
                        {option}
                        {optIdx === question.correctAnswer && (
                          <span className="ml-2 text-xs text-success">(Correct Answer)</span>
                        )}
                        {userAnswer === optIdx && optIdx !== question.correctAnswer && (
                          <span className="ml-2 text-xs text-destructive">(Your Answer)</span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        <div className="flex flex-wrap justify-center gap-4">
          <Button
            size="lg"
            onClick={() => navigate('/select-category')}
            className="bg-gradient-primary hover:opacity-90 shadow-glow"
          >
            <RotateCcw className="mr-2 h-5 w-5" />
            Take Another Quiz
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => navigate('/')}
          >
            <Home className="mr-2 h-5 w-5" />
            Back to Home
          </Button>
        </div>
      </div>
      </div>
    </div>
  );
};

export default Results;
