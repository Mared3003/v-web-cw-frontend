
import { Navigation } from "@/components/Navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

import { PageLayout } from "@/components/PageLayout";

const Platform = () => {
  return (
    <PageLayout>
      
      <div className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              О платформе
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-gold-400 block">
                CodeMentor Pro
              </span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Современная платформа для изучения программирования с персональным AI-ассистентом
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="bg-black border-2 border-purple-500 shadow-lg shadow-purple-500/50">
              <CardHeader>
                <CardTitle className="text-white">Интерактивное обучение</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-300">
                  Пройдите обучение по интерактивным роадмапам с практическими заданиями
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="bg-black border-2 border-purple-500 shadow-lg shadow-purple-500/50">
              <CardHeader>
                <CardTitle className="text-white">AI-ассистент</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-300">
                  Персональный помощник поможет разобраться с любой темой
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="bg-black border-2 border-purple-500 shadow-lg shadow-purple-500/50">
              <CardHeader>
                <CardTitle className="text-white">Карьерный рост</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-300">
                  Развивайте навыки и стройте успешную карьеру в IT
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

export default Platform;
