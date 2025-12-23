
import { Navigation } from "@/components/Navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

import { PageLayout } from "@/components/PageLayout";

const faqData = [
  {
    question: "Как начать обучение?",
    answer: "Зарегистрируйтесь на платформе, выберите язык программирования и начните изучение по интерактивному роадмапу."
  },
  {
    question: "Сколько стоит обучение?",
    answer: "У нас есть несколько тарифных планов: Базовый (990₽/мес), Средний (1990₽/мес) и Профессиональный (3990₽/мес)."
  },
  {
    question: "Как работает AI-ассистент?",
    answer: "AI-ассистент отвечает на ваши вопросы по темам обучения, помогает с практическими заданиями и дает персональные рекомендации."
  },
  {
    question: "Можно ли получить сертификат?",
    answer: "Да, после прохождения курса вы получите сертификат о завершении обучения."
  }
];

const FAQ = () => {
  return (
    <PageLayout>
      
      <div className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Часто задаваемые вопросы
            </h1>
            <p className="text-xl text-gray-300">
              Ответы на популярные вопросы о платформе
            </p>
          </div>

          <div className="space-y-6">
            {faqData.map((faq, index) => (
              <Card key={index} className="bg-black border-2 border-purple-500 shadow-lg shadow-purple-500/50">
                <CardHeader>
                  <CardTitle className="text-white">{faq.question}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-300 text-base">
                    {faq.answer}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

export default FAQ;
