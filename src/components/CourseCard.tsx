import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Course } from "@/api/types";

interface CourseCardProps {
  course: Course;
}

const getLevelLabel = (level: string) => {
  switch (level) {
    case "LEVEL_BEGINNER":
      return { text: "Новичкам", color: "bg-green-600 text-white" };
    case "LEVEL_INTERMEDIATE":
      return { text: "Средний", color: "bg-yellow-500 text-black" };
    case "LEVEL_ADVANCED":
      return { text: "Продвинутый", color: "bg-red-600 text-white" };
    default:
      return null;
  }
};

export const CourseCard = ({ course }: CourseCardProps) => {
  const getButtonVariant = () => {
    return course.is_enrolled ? "default" : "outline";
  };

  const getButtonLink = () => {
    return `/course/${course.slug}`;
  };

  const level = getLevelLabel(course.level);

  return (
    <Card className="relative bg-black border-2 border-purple-500 shadow-lg shadow-purple-500/50 hover:shadow-purple-500/70 transition-all duration-300 hover:transform hover:scale-105 group">
      {/* МЕТКА УРОВНЯ (только если определена) */}
      {level && (
        <div className={`absolute top-4 right-4 px-3 py-1 rounded text-sm font-medium ${level.color}`}>
          {level.text}
        </div>
      )}

      <CardHeader className="text-center pb-4">
        <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 overflow-hidden">
          <img
            src={course.logo}
            alt={`${course.title} logo`}
            className="w-16 h-16 object-contain"
          />
        </div>
        <CardTitle className="text-2xl font-bold text-white">
          {course.title}
        </CardTitle>
      </CardHeader>

      <CardContent className="text-center">
        <CardDescription className="text-gray-300 mb-6 line-height-relaxed">
          {course.short_description}
        </CardDescription>

        <Link to={getButtonLink()}>
          <Button
            variant={getButtonVariant()}
            className={`w-full py-3 text-lg font-medium transition-all duration-300 ${
              course.is_enrolled
                ? "bg-purple-600 hover:bg-purple-700 text-white"
                : "border-gold-400 text-gold-400 hover:bg-gold-400 hover:text-gray-900"
            }`}
          >
            {
            course.is_enrolled
            ? "Перейти"
            : "Записаться"
            }
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
};
