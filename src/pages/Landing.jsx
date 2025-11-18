import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Trophy, Zap } from 'lucide-react';
import { Header } from '@/components/Header';

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-hero">
      <Header />
      <div className="flex items-center justify-center p-4 min-h-[calc(100vh-4rem)]">
      <div className="max-w-4xl w-full text-center space-y-8 animate-in fade-in duration-700">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/50 rounded-full border border-accent-foreground/10 mb-4">
            <Sparkles className="h-4 w-4 text-accent-foreground" />
            <span className="text-sm font-medium text-accent-foreground">Test Your Knowledge</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold bg-gradient-primary bg-clip-text text-transparent leading-tight">
            GenZ Quizz App
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
            Challenge yourself with interactive quizzes across multiple categories and difficulty levels
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-6 py-8">
          <div className="flex items-center gap-3 px-6 py-3 bg-card rounded-xl border border-border shadow-sm">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Trophy className="h-6 w-6 text-primary" />
            </div>
            <div className="text-left">
              <div className="text-2xl font-bold text-foreground">6</div>
              <div className="text-sm text-muted-foreground">Categories</div>
            </div>
          </div>
          
          <div className="flex items-center gap-3 px-6 py-3 bg-card rounded-xl border border-border shadow-sm">
            <div className="p-2 bg-secondary/10 rounded-lg">
              <Zap className="h-6 w-6 text-secondary" />
            </div>
            <div className="text-left">
              <div className="text-2xl font-bold text-foreground">3</div>
              <div className="text-sm text-muted-foreground">Difficulty Levels</div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <Button 
            size="lg" 
            onClick={() => navigate('/select-category')}
            className="text-lg px-8 py-6 bg-gradient-primary hover:opacity-90 shadow-glow transition-all"
          >
            Start Quiz Now
          </Button>
          
          <p className="text-sm text-muted-foreground">
            🎯 Track your progress • ⏱️ Timed challenges • 📊 Detailed analytics
          </p>
        </div>
      </div>
      </div>
    </div>
  );
};

export default Landing;
