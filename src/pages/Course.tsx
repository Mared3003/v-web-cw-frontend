import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { courseService } from "@/api/services/courseService";
import { CourseDetail } from "@/api/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageLayout } from "@/components/PageLayout";
import { Book, FileText } from "lucide-react";
import clsx from "clsx";
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";


const CoursePage = () => {
  const { slug } = useParams<{ slug: string }>();
  const [course, setCourse] = useState<CourseDetail | null>(null);
  const [expandedModuleId, setExpandedModuleId] = useState<number | null>(null);

  const navigate = useNavigate();
  const isAuthenticated = !!Cookies.get("auth_token");

  useEffect(() => {
    const fetchData = async () => {
      if (!slug) return;
      try {
        const data = await courseService.getCourse(slug);
        setCourse(data);
      } catch (error) {
        console.error("Ошибка загрузки курса:", error);
      }
    };

    fetchData();
  }, [slug]);

  if (!course) {
    return (
      <PageLayout centerContent>
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Курс не найден</h1>
          <Link to="/">
            <Button>Вернуться на главную</Button>
          </Link>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <div className="max-w-4xl mx-auto text-center mb-12">
        <img
          src={course.course.logo}
          alt={`${course.course.title} logo`}
          className="w-24 h-24 mx-auto mb-4 object-contain"
        />
        <h1 className="text-4xl font-bold mb-4">{course.course.title}</h1>
        <p className="text-gray-300">{course.course.description}</p>
      </div>

      <div className="max-w-4xl mx-auto space-y-6">
        <h2 className="text-3xl font-semibold text-white mb-4">Модули</h2>

        {course.course.modules?.map((module, moduleIndex) => {
        const hasLessons = module.lessons && module.lessons.length > 0;
        const isExpanded = expandedModuleId === module.id;

        return (
          <Card
            key={module.id}
            className={`bg-gradient-to-r from-gray-900 to-gray-800 border border-purple-700 transition-all duration-300 hover:shadow-xl ${
              isExpanded ? "shadow-purple-700/40" : ""
            }`}
          >
            <CardHeader
              onClick={() => {
                if (hasLessons) {
                  setExpandedModuleId(isExpanded ? null : module.id);
                }
              }}
              className={`${hasLessons ? "cursor-pointer" : ""} py-4`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Book className="text-purple-400 w-5 h-5 shrink-0" />
                  <CardTitle className="text-lg text-white">
                    {moduleIndex + 1}. {module.title}
                  </CardTitle>
                </div>

                {hasLessons && (
                  <div className="text-sm text-purple-400 font-medium bg-gray-800 px-3 py-1 rounded">
                    Занятий: {module.lessons.length}
                  </div>
                )}
              </div>
              <p className="text-gray-400 mt-2 ml-8">{module.description}</p>
            </CardHeader>

            <div
              className={clsx(
                "overflow-hidden transition-max-height duration-500 ease-in-out",
                isExpanded ? "max-h-[10000px] opacity-100" : "max-h-0 opacity-0"
              )}
            >
              <CardContent className="space-y-4 pb-6 pt-2">
                <h3 className="text-base font-semibold text-white mb-1 ml-1">Занятия</h3>

                {module.lessons.map((lesson, lessonIndex) => (
                  <div
                    key={lesson.id}
                    onClick={() => {
                      if (isAuthenticated) {
                        navigate(`/course/${slug}/lesson/${lesson.id}`);
                      } else {
                        navigate("/auth");
                      }
                    }}
                    className="relative flex items-start gap-4 bg-gray-800 border border-gray-700 px-4 py-3 rounded-lg hover:border-purple-500 transition mb-3 cursor-pointer"
                  >
                    <FileText className="text-purple-300 w-5 h-5 mt-1" />

                    <div className="flex-1">
                      <h4 className="text-white font-medium text-base">
                        {lessonIndex + 1}. {lesson.title}
                      </h4>
                      <p className="text-gray-400 text-sm">{lesson.description}</p>
                    </div>

                    <div className={`absolute top-2 right-3 text-xs font-medium px-2 py-0.5 rounded-full
                      ${
                        lesson.status === "STATUS_COMPLETED"
                          ? "bg-green-600 text-white"
                          : lesson.status === "STATUS_IN_PROGRESS"
                          ? "bg-gray-600 text-white"
                          : lesson.status === "STATUS_VIEWED"
                          ? "bg-blue-600 text-white"
                          : "bg-gray-700 text-gray-400"
                      }`}>
                      {lesson.status === "STATUS_COMPLETED"
                        ? "Завершено"
                        : lesson.status === "STATUS_IN_PROGRESS"
                        ? "В процессе"
                        : lesson.status === "STATUS_VIEWED"
                        ? "Просмотрено"
                        : "Не начато"}
                    </div>
                  </div>
                ))}
              </CardContent>
            </div>
          </Card>
        );
      })}
      </div>
    </PageLayout>
  );
};

export default CoursePage;
