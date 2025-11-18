import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export const QuestionCard = ({ question, selectedAnswer, onSelectAnswer, questionNumber, totalQuestions }) => {
  return (
    <Card className="p-6 md:p-8 bg-card border-border shadow-lg">
      <div className="mb-6">
        <div className="flex justify-between items-center mb-4">
          <span className="text-sm font-medium text-muted-foreground">
            Question {questionNumber} of {totalQuestions}
          </span>
          <div className="flex gap-1">
            {Array.from({ length: totalQuestions }).map((_, idx) => (
              <div
                key={idx}
                className={`h-2 w-8 rounded-full transition-colors ${
                  idx < questionNumber ? 'bg-primary' : 'bg-muted'
                }`}
              />
            ))}
          </div>
        </div>
        <h2 className="text-xl md:text-2xl font-bold text-foreground leading-relaxed">
          {question.question}
        </h2>
      </div>
      
      <div className="grid gap-3">
        {question.options.map((option, index) => (
          <Button
            key={index}
            variant={selectedAnswer === index ? 'default' : 'outline'}
            className={`justify-start text-left p-4 h-auto transition-all ${
              selectedAnswer === index 
                ? 'bg-primary text-primary-foreground border-primary shadow-glow' 
                : 'hover:border-primary/50 hover:bg-accent'
            }`}
            onClick={() => onSelectAnswer(index)}
          >
            <span className="flex items-center gap-3 w-full">
              <span className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-semibold ${
                selectedAnswer === index 
                  ? 'bg-primary-foreground/20' 
                  : 'bg-muted'
              }`}>
                {String.fromCharCode(65 + index)}
              </span>
              <span className="flex-1 text-base">{option}</span>
            </span>
          </Button>
        ))}
      </div>
    </Card>
  );
};
