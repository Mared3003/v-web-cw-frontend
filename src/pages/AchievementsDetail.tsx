// src/pages/AchievementsDetail.tsx
import { useEffect, useState } from "react";
import { PageLayout } from "@/components/PageLayout";
import { Loader } from "lucide-react";
import { courseService } from "@/api/services/courseService";
import { ProfileAchievements } from "@/api/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const AchievementsDetail = () => {
  const [achievements, setAchievements] = useState<ProfileAchievements[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAchievements = async () => {
      try {
        const response = await courseService.getUserAchievementsDetail(); // или profileService.getUserAchievementsDetail()
        setAchievements(response.achievements);
      } catch (err: any) {
        console.error("Ошибка получения достижений:", err);
        setError("Не удалось загрузить достижения.");
      } finally {
        setLoading(false);
      }
    };

    fetchAchievements();
  }, []);

  return (
    <PageLayout>
      <div className="py-20 px-4 max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-center text-white mb-10">Все достижения</h1>

        {loading ? (
          <div className="flex justify-center items-center h-40">
            <Loader className="h-6 w-6 animate-spin text-gray-300" />
          </div>
        ) : error ? (
          <p className="text-center text-red-400">{error}</p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
            {achievements.map((ach) => (
            <Card
              key={ach.id}
              className={`text-center ${
                ach.awarded
                  ? "bg-purple-800/40 border-2 border-purple-500 shadow-[0_0_8px_2px_rgba(168,85,247,0.4)]"
                  : "bg-black border border-purple-500"
              }`}
            >
              <CardHeader>
                <div className="flex justify-center">
                  <div
                    className={`w-16 h-16 rounded-full flex items-center justify-center overflow-hidden ${
                      ach.awarded
                        ? "bg-purple-700/30 border border-purple-400"
                        : "bg-gray-800 border border-purple-500"
                    }`}
                  >
                    <img
                      src={ach.icon}
                      alt={ach.title}
                      className={`object-contain ${ach.awarded ? "w-11 h-11" : "w-10 h-10 grayscale opacity-50"}`}
                    />
                  </div>
                </div>
                <CardTitle className={`mt-2 text-sm font-semibold ${ach.awarded ? "text-white" : "text-gray-500"}`}>
                  {ach.title}
                </CardTitle>
                {ach.description && (
                  <CardDescription className={`text-xs ${ach.awarded ? "text-purple-300" : "text-gray-400"}`}>
                    {ach.description}
                  </CardDescription>
                )}
              </CardHeader>
            </Card>                       
            ))}
          </div>
        )}
      </div>
    </PageLayout>
  );
};

export default AchievementsDetail;
