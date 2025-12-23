import { useEffect, useState } from "react";
import { PageLayout } from "@/components/PageLayout";
import { Loader } from "lucide-react";
import { courseService } from "@/api/services/courseService";
import { CourseProgress } from "@/api/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const ProgressDetail = () => {
  const [progress, setProgress] = useState<CourseProgress[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProgress = async () => {
      try {
        const response = await courseService.getUserProgressDetail();
        setProgress(response.progress);
      } catch (err: any) {
        console.error("Ошибка получения прогресса:", err);
        setError("Не удалось загрузить данные о прогрессе");
      } finally {
        setLoading(false);
      }
    };

    fetchProgress();
  }, []);

  return (
    <PageLayout>
      <div className="py-20 px-4 max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-center text-white mb-10">Подробный прогресс</h1>

        {loading ? (
          <div className="flex justify-center items-center h-40">
            <Loader className="h-6 w-6 animate-spin text-gray-300" />
          </div>
        ) : error ? (
          <p className="text-center text-red-400">{error}</p>
        ) : (
          <div className="space-y-6">
            {progress.map((course) => (
              <Card key={course.course_id} className="bg-black border border-purple-500">
                <CardHeader>
                  <CardTitle className="text-white">{course.title}</CardTitle>
                  <CardDescription className="text-gray-400">
                    Пройдено {course.progress.progress_percent}%
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div
                      className="bg-purple-500 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${course.progress.progress_percent}%` }}
                    />
                  </div>

                  <div className="text-sm text-gray-300 space-y-1">
                    <p>Уроков завершено: {course.progress.completed_lessons} из {course.progress.total_lessons}</p>
                    <p>Опросов пройдено: {course.progress.completed_surveys} из {course.progress.total_surveys}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </PageLayout>
  );
};

export default ProgressDetail;
