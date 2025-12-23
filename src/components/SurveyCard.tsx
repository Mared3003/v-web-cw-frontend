import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import { Survey } from "@/api/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { courseService } from "@/api/services/courseService";

interface SurveyCardProps {
  survey: Survey;
  courseSlug: string;
  lessonId: string;
}

const getStatusLabel = (status: Survey["status"]) => {
  switch (status) {
    case "STATUS_COMPLETED":
      return <span className="text-green-400 bg-green-900 text-xs font-semibold px-2 py-1 rounded-md">Пройден</span>;
    case "STATUS_COMPLETED_WITH_FAILS":
      return <span className="text-yellow-400 bg-yellow-900 text-xs font-semibold px-2 py-1 rounded-md">Есть ошибки</span>;
    case "STATUS_NOT_COMPLETED_YET":
    default:
      return <span className="text-gray-400 bg-gray-800 text-xs font-semibold px-2 py-1 rounded-md">Не пройден</span>;
  }
};

export const SurveyCard = ({ survey: initialSurvey, courseSlug, lessonId }: SurveyCardProps) => {
  const [survey, setSurvey] = useState<Survey>(initialSurvey);
  const [expanded, setExpanded] = useState(false);
  const [answers, setAnswers] = useState<{ [questionId: number]: number[] }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isReadOnly = survey.status === "STATUS_COMPLETED";

  // Инициализация выбранных ответов из selected_before
  useEffect(() => {
    const initialAnswers: { [questionId: number]: number[] } = {};
    survey.questions.forEach((q) => {
      const selected = q.options.filter((o) => o.selected_before).map((o) => o.id);
      if (selected.length > 0) {
        initialAnswers[q.id] = selected;
      }
    });
    setAnswers(initialAnswers);
  }, [survey]);

  const handleOptionSelect = (questionId: number, optionId: number, isMultiple: boolean) => {
    if (isReadOnly) return;

    setAnswers((prev) => {
      const current = prev[questionId] || [];

      if (isMultiple) {
        return {
          ...prev,
          [questionId]: current.includes(optionId)
            ? current.filter((id) => id !== optionId)
            : [...current, optionId]
        };
      } else {
        return {
          ...prev,
          [questionId]: [optionId]
        };
      }
    });
  };

  const getSubmissionPayload = () => ({
    survey_id: survey.id,
    questions: survey.questions.map((q) => ({
      question_id: q.id,
      answers: answers[q.id] || []
    }))
  });

  const handleSubmit = async (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsSubmitting(true);
    setError(null);

    try {
      const payload = getSubmissionPayload();
      const response = await courseService.saveSurveyAsnwers(courseSlug, lessonId, survey.id.toString(), payload);

      setSurvey(response); // Обновляем UI свежими данными (включает status, selected_before)
    } catch (err) {
      console.error("Ошибка отправки опроса:", err);
      setError("Ошибка отправки. Попробуйте позже.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className={`bg-gradient-to-r from-gray-900 to-gray-800 border border-purple-700 transition-all duration-300 hover:shadow-xl ${expanded ? "shadow-purple-700/40" : ""}`}>
      <CardHeader onClick={() => setExpanded((prev) => !prev)} className="cursor-pointer py-4 px-6">
        <div className="flex items-center justify-between w-full">
          <div className="flex items-center">
            <ChevronDown className={`text-purple-400 w-5 h-5 transform transition-transform duration-200 ${expanded ? "rotate-180" : ""}`} />
            <CardTitle className="text-white text-lg ml-3">{survey.title}</CardTitle>
          </div>
          {getStatusLabel(survey.status)}
        </div>
      </CardHeader>

      {expanded && (
        <CardContent className="space-y-6 pt-0 pb-6 px-6 animate-fade-in">
          {survey.description && <p className="text-gray-300 text-sm italic">{survey.description}</p>}

          {survey.questions.map((question) => (
            <div
              key={question.id}
              className="bg-gray-800 border border-gray-700 px-4 py-3 rounded-lg space-y-2"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <p className="text-white font-medium">{question.text}</p>
                <span className={`text-xs font-semibold px-2 py-1 rounded-md ${
                  question.status === "STATUS_COMPLETED"
                    ? "text-green-400 bg-green-900"
                    : question.status === "STATUS_COMPLETED_WITH_FAILS"
                    ? "text-yellow-400 bg-yellow-900"
                    : "text-gray-400 bg-gray-800"
                }`}>
                  {question.status === "STATUS_COMPLETED"
                    ? "✓ верно"
                    : question.status === "STATUS_COMPLETED_WITH_FAILS"
                    ? "ошибки"
                    : "не пройден"}
                </span>
              </div>

              <div className="space-y-1">
                {question.options.map((option) => {
                  const checked = (answers[question.id] || []).includes(option.id);
                  const highlight = option.selected_before && isReadOnly;

                  return (
                    <label
                      key={option.id}
                      className={`flex items-center gap-2 cursor-pointer ${
                        highlight ? "text-white font-semibold" : "text-gray-300"
                      }`}
                    >
                      <input
                        type={question.is_multiple_choice ? "checkbox" : "radio"}
                        name={`question-${question.id}`}
                        value={option.id}
                        checked={checked}
                        onChange={() => handleOptionSelect(question.id, option.id, question.is_multiple_choice)}
                        className="accent-purple-500"
                        disabled={isReadOnly}
                      />
                      {option.text}
                    </label>
                  );
                })}
              </div>
            </div>
          ))}

          {error && <p className="text-sm text-red-400">{error}</p>}

          <Button
            onClick={handleSubmit}
            disabled={isReadOnly || isSubmitting}
            className={`w-full mt-4 ${isReadOnly ? "bg-green-600 hover:bg-green-700" : "bg-purple-600 hover:bg-purple-700"}`}
          >
            {isReadOnly ? "Опрос завершён" : isSubmitting ? "Отправка..." : "Отправить"}
          </Button>
        </CardContent>
      )}
    </Card>
  );
};
