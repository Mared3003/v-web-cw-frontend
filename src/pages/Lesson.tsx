import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { courseService } from "@/api/services/courseService";
import { Lesson as LessonType } from "@/api/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Send } from "lucide-react";
import { PageLayout } from "@/components/PageLayout";
import { MaterialCard } from "@/components/MaterialCard";
import { SurveyCard } from "@/components/SurveyCard";


const Lesson = () => {
  const { slug: courseSlug, lessonId } = useParams<{ slug: string; lessonId: string }>();
  const [lesson, setLesson] = useState<LessonType | null>(null);
  const [showConfetti, setShowConfetti] = useState(false);

  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Привет! Я ваш AI-ассистент. Готов помочь с изучением темы. Есть вопросы?",
      isBot: true
    }
  ]);
  const [newMessage, setNewMessage] = useState("");

  const sendMessage = () => {
    if (newMessage.trim()) {
      setMessages([
        ...messages,
        { id: Date.now(), text: newMessage, isBot: false },
        { id: Date.now() + 1, text: "Спасибо за вопрос! Я обрабатываю ваш запрос...", isBot: true }
      ]);
      setNewMessage("");
    }
  };

  useEffect(() => {
    const fetchLesson = async () => {
      if (!courseSlug || !lessonId) return;
      try {
        const data = await courseService.getLesson(courseSlug, lessonId);
        setLesson(data.lesson);
      } catch (error) {
        console.error("Ошибка загрузки урока:", error);
      }
    };

    fetchLesson();
  }, [courseSlug, lessonId]);

  return (
    <PageLayout>
      <div className="py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <Link to={`/course/${courseSlug}`}>
              <Button className="bg-purple-600 hover:bg-purple-700 text-white mb-4">
                ← Вернуться к курсу
              </Button>
            </Link>
            <h1 className="text-3xl font-bold mb-2">Урок: {lesson?.title || lessonId}</h1>
            <p className="text-gray-300 text-base">{lesson?.description || "Описание недоступно."}</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <Card className="bg-black border-2 border-purple-500 shadow-lg shadow-purple-500/50 mb-6">
                <CardHeader>
                  <CardTitle className="text-white">Материалы</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                {lesson?.materials?.map((material) => (
                  <MaterialCard
                    key={material.id}
                    material={material}
                    courseSlug={courseSlug}
                    lessonId={lessonId}
                  />
                ))}

                  <CardDescription
                    className="text-gray-400 text-sm italic border-t border-gray-700 pt-4"
                  >
                    После изучения материала вы можете задать вопросы AI-ассистенту.
                  </CardDescription>
                </CardContent>
              </Card>

              {/* Блок с опросами */}
              {lesson?.surveys?.length > 0 && (
                <Card className="bg-black border-2 border-purple-500 shadow-lg shadow-purple-500/50">
                  <CardHeader>
                    <CardTitle className="text-white">Опросы</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {lesson.surveys.map((survey) => (
                      <SurveyCard 
                        key={survey.id}
                        survey={survey}
                        courseSlug={courseSlug}
                        lessonId={lessonId}/>
                    ))}
                  </CardContent>
                </Card>
              )}

              {/* Блок с задачами от AI-ассистента */}
              <Card className="bg-black border-2 border-purple-500 shadow-lg shadow-purple-500/50 mt-6 relative overflow-hidden">
                <CardHeader>
                  <CardTitle className="text-white">Задачи от AI-ассистента</CardTitle>
                </CardHeader>

                <CardContent className="relative min-h-[200px] pointer-events-none select-none opacity-40">
                  {/* Затемняющая плашка */}
                  <div className="absolute inset-0 z-10 backdrop-blur-sm bg-black/10 flex items-center justify-center">
                    <div className="text-gray-300 text-base flex flex-col items-center">
                      <span className="mb-2">В разработке</span>
                      <div className="flex gap-1">
                        <span className="w-2 h-2 bg-purple-400 rounded-full typing-dot"></span>
                        <span className="w-2 h-2 bg-purple-400 rounded-full typing-dot"></span>
                        <span className="w-2 h-2 bg-purple-400 rounded-full typing-dot"></span>
                      </div>
                    </div>
                  </div>

                  {/* Скрытый (в будущем) контент */}
                  <p className="text-gray-400 text-sm">AI предложит персонализированные задачи после изучения материалов.</p>
                </CardContent>
              </Card>
            </div>

            <div className="lg:col-span-1">
              <Card className="relative bg-black border-2 border-purple-500 shadow-lg shadow-purple-500/50 h-[600px] flex flex-col overflow-hidden">
                {/* Заголовок остаётся видимым */}
                <CardHeader>
                  <CardTitle className="text-white">AI-ассистент</CardTitle>
                </CardHeader>

                {/* Содержимое + затемняющая плашка внутри него */}
                <CardContent className="relative flex-1 flex flex-col pointer-events-none select-none opacity-40">
                  {/* Затемняющая плашка */}
                  <div className="absolute inset-0 z-10 backdrop-blur-sm bg-black/10 flex items-center justify-center">
                    <div className="text-gray-300 text-base flex flex-col items-center">
                      <span className="mb-2">В разработке</span>
                      <div className="flex gap-1">
                        <span className="w-2 h-2 bg-purple-400 rounded-full typing-dot"></span>
                        <span className="w-2 h-2 bg-purple-400 rounded-full typing-dot"></span>
                        <span className="w-2 h-2 bg-purple-400 rounded-full typing-dot"></span>
                      </div>
                    </div>
                  </div>

                  {/* Обычный контент (затемнён и некликабелен) */}
                  <div className="flex-1 overflow-y-auto space-y-4 mb-4">
                    {messages.map((message) => (
                      <div
                        key={message.id}
                        className={`p-3 rounded-lg ${
                          message.isBot
                            ? "bg-purple-600 text-white ml-0 mr-8"
                            : "bg-gray-700 text-white mr-0 ml-8"
                        }`}
                      >
                        {message.text}
                      </div>
                    ))}
                  </div>

                  <div className="flex gap-2">
                    <Input
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      placeholder="Задайте вопрос..."
                      className="bg-gray-700 border-gray-600 text-white"
                      disabled
                    />
                    <Button size="icon" disabled className="bg-purple-600 opacity-60">
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

export default Lesson;
