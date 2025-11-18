import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { categories, difficulties } from '@/data/quizData';
import { ArrowRight } from 'lucide-react';
import { Header } from '@/components/Header';

const CategorySelect = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedDifficulty, setSelectedDifficulty] = useState(null);

  const handleStart = () => {
    if (selectedCategory && selectedDifficulty) {
      navigate(`/quiz?category=${selectedCategory}&difficulty=${selectedDifficulty}`);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-hero">
      <Header />
      <div className="p-4 py-8">
      <div className="max-w-5xl mx-auto space-y-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground">Choose Your Challenge</h1>
          <p className="text-muted-foreground mt-1">Select a category and difficulty level</p>

        <div className="space-y-6">
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-foreground flex items-center gap-2">
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm font-bold">1</span>
              Select Category
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {categories.map((category) => (
                <Card
                  key={category.id}
                  className={`p-6 cursor-pointer transition-all hover:shadow-glow ${
                    selectedCategory === category.id
                      ? 'border-primary bg-accent shadow-glow'
                      : 'border-border hover:border-primary/50'
                  }`}
                  onClick={() => setSelectedCategory(category.id)}
                >
                  <div className="text-center space-y-2">
                    <div className="text-4xl">{category.icon}</div>
                    <h3 className="font-semibold text-foreground">{category.name}</h3>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-foreground flex items-center gap-2">
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm font-bold">2</span>
              Select Difficulty
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {difficulties.map((difficulty) => (
                <Card
                  key={difficulty.id}
                  className={`p-6 cursor-pointer transition-all hover:shadow-glow ${
                    selectedDifficulty === difficulty.id
                      ? 'border-primary bg-accent shadow-glow'
                      : 'border-border hover:border-primary/50'
                  }`}
                  onClick={() => setSelectedDifficulty(difficulty.id)}
                >
                  <div className="space-y-2">
                    <h3 className="font-bold text-xl text-foreground">{difficulty.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      ⏱️ {difficulty.time} seconds per question
                    </p>
                    <div className={`inline-block px-3 py-1 rounded-full text-xs font-semibold bg-${difficulty.color}/10 text-${difficulty.color}`}>
                      {difficulty.name} Level
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          <div className="flex justify-center pt-4">
            <Button
              size="lg"
              onClick={handleStart}
              disabled={!selectedCategory || !selectedDifficulty}
              className="px-8 bg-gradient-primary hover:opacity-90 shadow-glow transition-all disabled:opacity-50"
            >
              Start Quiz
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
};

export default CategorySelect;
