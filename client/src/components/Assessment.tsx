import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Building2, Shield, Zap, CheckCircle2 } from "lucide-react";
import { Assessment as AssessmentType } from "@/data/assessmentData";

interface AssessmentProps {
  assessment: AssessmentType;
  onClose: () => void;
}

const iconMap = {
  Building2,
  Shield,
  Zap,
};

export default function Assessment({ assessment, onClose }: AssessmentProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showResults, setShowResults] = useState(false);

  const Icon = iconMap[assessment.icon as keyof typeof iconMap];
  const totalQuestions = assessment.questions.length;
  const progress = ((currentQuestion + 1) / totalQuestions) * 100;

  const handleOptionSelect = (optionIndex: number) => {
    setSelectedOption(optionIndex);
  };

  const handleNext = () => {
    if (selectedOption !== null) {
      const newAnswers = [...answers];
      newAnswers[currentQuestion] = selectedOption;
      setAnswers(newAnswers);

      if (currentQuestion < totalQuestions - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedOption(newAnswers[currentQuestion + 1] ?? null);
      } else {
        setShowResults(true);
      }
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      setSelectedOption(answers[currentQuestion - 1] ?? null);
    }
  };

  const calculateScore = () => {
    const totalScore = answers.reduce((sum, answer) => sum + (4 - answer), 0);
    const maxScore = totalQuestions * 4;
    return Math.round((totalScore / maxScore) * 100);
  };

  const getScoreLevel = (score: number) => {
    if (score >= 80)
      return { level: "Advanced", color: "text-green-600", bg: "bg-green-50" };
    if (score >= 60)
      return {
        level: "Intermediate",
        color: "text-blue-600",
        bg: "bg-blue-50",
      };
    if (score >= 40)
      return {
        level: "Developing",
        color: "text-yellow-600",
        bg: "bg-yellow-50",
      };
    return { level: "Beginning", color: "text-red-600", bg: "bg-red-50" };
  };

  if (showResults) {
    const score = calculateScore();
    const scoreLevel = getScoreLevel(score);

    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <Card className="max-w-2xl w-full p-8 max-h-[90vh] overflow-y-auto">
          <div className="text-center">
            <div
              className={`inline-flex p-4 rounded-full ${scoreLevel.bg} mb-4`}
            >
              <CheckCircle2 className={`w-12 h-12 ${scoreLevel.color}`} />
            </div>
            <h2 className="text-3xl font-bold mb-2">Assessment Complete!</h2>
            <p className="text-gray-600 mb-6">{assessment.title}</p>

            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-8 mb-6">
              <div className="text-6xl font-bold mb-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {score}%
              </div>
              <div className={`text-xl font-semibold ${scoreLevel.color}`}>
                {scoreLevel.level} Level
              </div>
            </div>

            <div className="text-left bg-gray-50 rounded-lg p-6 mb-6">
              <h3 className="font-semibold text-lg mb-3">What This Means:</h3>
              <p className="text-gray-700 mb-4">
                Based on your responses, your organization is at the{" "}
                <strong>{scoreLevel.level}</strong> stage of{" "}
                {assessment.title.toLowerCase()}. This assessment helps identify
                areas for improvement and growth.
              </p>
              <p className="text-gray-700">
                Our team at MAVYN can provide personalized recommendations and
                solutions to help you advance to the next level. Contact us to
                discuss your specific needs and how we can support your journey.
              </p>
            </div>

            <div className="flex gap-4">
              <Button onClick={onClose} variant="outline" className="flex-1">
                Close
              </Button>
              <Button
                onClick={() => (window.location.hash = "/contact")}
                className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
              >
                Get Expert Guidance
              </Button>
            </div>
          </div>
        </Card>
      </div>
    );
  }

  const question = assessment.questions[currentQuestion];

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="max-w-3xl w-full p-6 md:p-8 max-h-[90vh] overflow-y-auto">
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div
                className={`p-2 rounded-lg ${
                  assessment.color === "blue"
                    ? "bg-blue-100"
                    : assessment.color === "purple"
                      ? "bg-purple-100"
                      : assessment.color === "green"
                        ? "bg-green-100"
                        : "bg-blue-100"
                }`}
              >
                <Icon
                  className={`w-6 h-6 ${
                    assessment.color === "blue"
                      ? "text-blue-600"
                      : assessment.color === "purple"
                        ? "text-purple-600"
                        : assessment.color === "green"
                          ? "text-green-600"
                          : "text-blue-600"
                  }`}
                />
              </div>
              <h2 className="text-xl font-bold">{assessment.title}</h2>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 text-2xl leading-none"
            >
              ×
            </button>
          </div>

          <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
            <span>
              Question {currentQuestion + 1} of {totalQuestions}
            </span>
            <span>{Math.round(progress)}% Complete</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        <div className="mb-8">
          <div className="text-sm font-medium text-blue-600 mb-2">
            {question.category}
          </div>
          <h3 className="text-xl font-semibold mb-6">{question.question}</h3>

          <div className="space-y-3">
            {question.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleOptionSelect(index)}
                className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                  selectedOption === index
                    ? assessment.color === "blue"
                      ? "border-blue-500 bg-blue-50"
                      : assessment.color === "purple"
                        ? "border-purple-500 bg-purple-50"
                        : assessment.color === "green"
                          ? "border-green-500 bg-green-50"
                          : "border-blue-500 bg-blue-50"
                    : "border-gray-200 hover:border-gray-300 bg-white"
                }`}
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`w-5 h-5 rounded-full border-2 flex-shrink-0 mt-0.5 flex items-center justify-center ${
                      selectedOption === index
                        ? assessment.color === "blue"
                          ? "border-blue-500 bg-blue-500"
                          : assessment.color === "purple"
                            ? "border-purple-500 bg-purple-500"
                            : assessment.color === "green"
                              ? "border-green-500 bg-green-500"
                              : "border-blue-500 bg-blue-500"
                        : "border-gray-300"
                    }`}
                  >
                    {selectedOption === index && (
                      <div className="w-2 h-2 bg-white rounded-full" />
                    )}
                  </div>
                  <span className="text-gray-700">{option}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="flex gap-4">
          <Button
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
            variant="outline"
            className="flex-1"
          >
            Previous
          </Button>
          <Button
            onClick={handleNext}
            disabled={selectedOption === null}
            className={`flex-1 ${
              assessment.color === "blue"
                ? "bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800"
                : assessment.color === "purple"
                  ? "bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800"
                  : assessment.color === "green"
                    ? "bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800"
                    : "bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800"
            } text-white`}
          >
            {currentQuestion === totalQuestions - 1 ? "View Results" : "Next"}
          </Button>
        </div>
      </Card>
    </div>
  );
}
