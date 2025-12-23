import { useState, useEffect } from "react";
import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { User, BookOpen, Trophy, Loader } from "lucide-react";

import { PageLayout } from "@/components/PageLayout";

import { profileService } from "@/api/services/profileService";
import type { ProfileResponse } from "@/api/types";

import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const [profileData, setProfileData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    learning_objectives: ''
  });
  const [originalData, setOriginalData] = useState<ProfileResponse['user'] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [courseProgress, setCourseProgress] = useState<ProfileResponse["progress"]>([]);
  const [achievements, setAchievements] = useState<ProfileResponse["achievements"]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        const response = await profileService.getProfile();
        const userData = response.user;
        
        setProfileData({
          firstName: userData.first_name,
          lastName: userData.last_name,
          email: userData.email,
          learning_objectives: userData.learning_objectives
        });
        setOriginalData(userData);
        setCourseProgress(response.progress);
        setAchievements(response.achievements);
        setError("");
      } catch (err: any) {
        console.error('Profile fetch error:', err);
        setError("Ошибка загрузки профиля. Попробуйте позже.");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setProfileData({
      ...profileData,
      [e.target.name]: e.target.value
    });
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      const updateData = {
        first_name: profileData.firstName,
        last_name: profileData.lastName,
        learning_objectives: profileData.learning_objectives
      };
      
      await profileService.updateProfile(updateData);
      setError("");
      console.log('Профиль сохранен успешно');
    } catch (err: any) {
      console.error('Profile save error:', err);
      setError("Ошибка сохранения профиля. Попробуйте позже.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <PageLayout>
        <div className="py-20 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Loader className="h-8 w-8 animate-spin mx-auto mb-4" />
            <p className="text-xl text-gray-300">Загрузка профиля...</p>
          </div>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <div className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Мой профиль
            </h1>
            <p className="text-xl text-gray-300">
              Управляйте своим профилем и отслеживайте прогресс обучения
            </p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-900/50 border border-red-500 rounded-lg">
              <p className="text-red-200">{error}</p>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Основная информация */}
            <div className="lg:col-span-3">
              <Card className="bg-black border-2 border-purple-500 shadow-lg shadow-purple-500/50 mb-6">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <User className="h-5 w-5" />
                    Личная информация
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName" className="text-gray-200">Имя</Label>
                      <Input
                        id="firstName"
                        name="firstName"
                        value={profileData.firstName}
                        onChange={handleInputChange}
                        className="bg-gray-700 border-gray-600 text-white"
                      />
                    </div>
                    <div>
                      <Label htmlFor="lastName" className="text-gray-200">Фамилия</Label>
                      <Input
                        id="lastName"
                        name="lastName"
                        value={profileData.lastName}
                        onChange={handleInputChange}
                        className="bg-gray-700 border-gray-600 text-white"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="email" className="text-gray-200">Email</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={profileData.email}
                      disabled
                      className="bg-gray-700 border-gray-600 text-white"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="learning_objectives" className="text-gray-200">Цели обучения</Label>
                    <Input
                      id="learning_objectives"
                      name="learning_objectives"
                      value={profileData.learning_objectives}
                      onChange={handleInputChange}
                      className="bg-gray-700 border-gray-600 text-white"
                    />
                  </div>
                  
                  <Button 
                    onClick={handleSave}
                    disabled={saving}
                    className="w-full bg-purple-600 hover:bg-purple-700 text-white disabled:opacity-50"
                  >
                    {saving ? (
                      <>
                        <Loader className="h-4 w-4 animate-spin mr-2" />
                        Сохранение...
                      </>
                    ) : (
                      'Сохранить изменения'
                    )}
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Статистика */}
            <div className="lg:col-span-2 space-y-6">
              <Card className="bg-black border-2 border-purple-500 shadow-lg shadow-purple-500/50">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <BookOpen className="h-5 w-5" />
                    Прогресс
                  </CardTitle>
                </CardHeader>

                <CardContent className="space-y-4 pb-4">
                  {courseProgress.map((course) => (
                    <div key={course.id}>
                      <CardDescription className="text-gray-300">{course.title}</CardDescription>
                      <div className="w-full bg-gray-700 rounded-full h-2 mt-1">
                        <div
                          className="bg-purple-500 h-2 rounded-full transition-all duration-500"
                          style={{ width: `${course.progress_percent}%` }}
                        />
                      </div>
                      <span className="text-sm text-gray-400">{course.progress_percent}% пройдено</span>
                    </div>
                  ))}

                  <div className="mt-3 flex justify-center">
                    <Button
                      onClick={() => navigate("/progress")}
                      className="bg-gray-800 border border-purple-600 text-white hover:bg-gray-700 hover:border-purple-400 transition-all duration-200 flex items-center gap-2"
                    >
                      Подробнее
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>

              </Card>

              <Card className="bg-black border-2 border-purple-500 shadow-lg shadow-purple-500/50">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Trophy className="h-5 w-5" />
                    Достижения
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {achievements.length === 0 ? (
                    <div className="text-gray-400 text-sm italic text-center">
                      Нет полученных достижений
                    </div>
                  ) : (
                    <div className="grid grid-cols-3 gap-4">
                      {achievements.map((ach) => (
                        <div key={ach.id} className="flex flex-col items-center text-center">
                          <div className="w-16 h-16 rounded-full border border-purple-500 bg-gray-800 flex items-center justify-center overflow-hidden">
                            <img
                              src={ach.icon}
                              alt={ach.title}
                              className={`w-10 h-10 object-contain ${!ach.awarded ? "grayscale opacity-50" : ""}`}
                            />
                          </div>
                            <span
                              className={`mt-2 text-xs leading-tight ${ach.awarded ? "text-white" : "text-gray-500"}`}
                            >
                              {ach.title}
                            </span>
                        </div>                      
                      ))}
                    </div>
                  )}
                  <div className="mt-4 flex justify-center">
                    <Button
                      onClick={() => navigate("/achievements")}
                      className="bg-gray-800 border border-purple-600 text-white hover:bg-gray-700 hover:border-purple-400 transition-all duration-200 flex items-center gap-2"
                    >
                      Подробнее
                      <ArrowRight className="w-4 h-4" />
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

export default Profile;
