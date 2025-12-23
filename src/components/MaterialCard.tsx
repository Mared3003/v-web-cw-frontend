import { useState } from "react";
import {
  BookOpen,
  FileText,
  Video,
  ExternalLink,
  CheckCircle,
} from "lucide-react";
import { Material } from "@/api/types";
import { Button } from "@/components/ui/button";
import { courseService } from "@/api/services/courseService";
import clsx from "clsx";

interface MaterialCardProps {
  material: Material;
  courseSlug: string;
  lessonId: string;
}

export const MaterialCard = ({ material, courseSlug, lessonId }: MaterialCardProps) => {
  const [status, setStatus] = useState<Material["status"]>(material.status);
  const [loading, setLoading] = useState(false);
  const [isFlipping, setIsFlipping] = useState(false);

  const isCompleted = status === "STATUS_COMPLETED";

  const getIcon = () => {
    switch (material.material_type) {
      case "MATERIAL_TYPE_TEXT":
        return <FileText className="text-purple-300 w-5 h-5" />;
      case "MATERIAL_TYPE_VIDEO":
        return <Video className="text-purple-300 w-5 h-5" />;
      case "MATERIAL_TYPE_COURSE":
        return <BookOpen className="text-purple-300 w-5 h-5" />;
      default:
        return <FileText className="text-purple-300 w-5 h-5" />;
    }
  };

  const getLanguageCode = () => {
    switch (material.language) {
      case "LANGUAGE_RU":
        return "RU";
      case "LANGUAGE_ENG":
        return "ENG";
      default:
        return "";
    }
  };

  const markAsCompleted = async () => {
    try {
      setLoading(true);
      setIsFlipping(true);
      await courseService.markMaterialComplete(courseSlug, String(lessonId), String(material.id));
      setTimeout(() => {
        setStatus("STATUS_COMPLETED");
        setIsFlipping(false);
      }, 2000);
    } catch (error) {
      console.error("Ошибка при отметке материала как пройденного", error);
      setIsFlipping(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="perspective-[1000px] w-full h-full">
        <div
            className={clsx(
            "relative w-full transition-transform duration-700 transform-style-preserve-3d",
            isFlipping ? "rotate-y-180" : ""
            )}
            style={{ height: "100%" }}
        >
            {/* Front */}
            <div className="backface-hidden w-full">
            <div className="flex items-start gap-4 bg-gray-800 border border-gray-700 px-4 py-4 rounded-lg hover:border-purple-500 transition">
                <div className="flex flex-col items-center justify-start w-6">
                {getIcon()}
                <span className="text-xs text-gray-400 mt-1">{getLanguageCode()}</span>
                </div>

                <div className="flex-1">
                <h4 className="text-white text-lg font-semibold mb-1">{material.title}</h4>
                <p className="text-gray-400 text-sm mb-2">{material.description}</p>

                {material.link && (
                    <a
                    href={material.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-purple-400 underline text-sm inline-flex items-center gap-1"
                    >
                    Перейти к материалу <ExternalLink className="w-3 h-3" />
                    </a>
                )}

                <div className="mt-3">
                    {isCompleted ? (
                    <div className="inline-flex items-center text-green-400 text-sm font-medium">
                        <CheckCircle className="w-4 h-4 mr-1" />
                        Пройдено
                    </div>
                    ) : (
                    <Button
                        onClick={markAsCompleted}
                        size="sm"
                        disabled={loading}
                        className="text-sm bg-purple-600 hover:bg-purple-700 text-white px-3 py-1 rounded"
                    >
                        ✓ Отметить как пройденное
                    </Button>
                    )}
                </div>
                </div>
            </div>
            </div>

            {/* Back */}
            <div className="backface-hidden rotate-y-180 w-full absolute top-0 left-0 h-full">
            <div className="flex items-center justify-center bg-purple-700 text-white text-lg font-semibold rounded-lg h-full px-4 py-6">
                🎉 Отлично!
            </div>
            </div>
        </div>
        </div>
  );
};
