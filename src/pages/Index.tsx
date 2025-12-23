import { useEffect, useState } from "react";
import { Hero } from "@/components/Hero";
import { CourseCard } from "@/components/CourseCard";
import { PageLayout } from "@/components/PageLayout";
import { courseService } from "@/api/services/courseService";
import { Course } from "@/api/types";

const Index = () => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const data = await courseService.getCourses();

        // Маппим курсы с добавлением кнопок и цветов
        const mapped = data.map((course) => ({
          ...course,
          icon: course.logo.startsWith("http")
            ? course.logo
            : `${import.meta.env.VITE_API_BASE_URL}${course.logo}`,
          buttonText: "Перейти",
          buttonAction: "outline",
        }));

        setCourses(mapped);
      } catch (err: any) {
        console.error(err);
        setError("Не удалось загрузить курсы.");
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  return (
    <PageLayout>
      <Hero />

      <section className="py-12 px-4">
        <div className="max-w-6xl mx-auto">
          {loading && <p className="text-center text-gray-300">Загрузка курсов...</p>}
          {error && <p className="text-center text-red-400">{error}</p>}

          {!loading && !error && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {courses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          )}
        </div>
      </section>
    </PageLayout>
  );
};

export default Index;
