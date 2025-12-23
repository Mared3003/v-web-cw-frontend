
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Navigation } from "@/components/Navigation";
import { Check } from "lucide-react";

import { PageLayout } from "@/components/PageLayout";

const pricingPlans = [
  {
    name: 'Базовый',
    price: '990₽',
    period: '/месяц',
    description: 'Идеально для начинающих',
    features: [
      'Доступ к 1 языку программирования',
      'Базовые практические задания',
      'AI-ассистент с ограничениями',
      'Сертификат об окончании',
      'Поддержка в рабочие дни'
    ],
    popular: false,
    buttonText: 'Начать обучение'
  },
  {
    name: 'Средний',
    price: '1990₽',
    period: '/месяц',
    description: 'Для активного изучения',
    features: [
      'Доступ к 3 языкам программирования',
      'Все практические задания',
      'Полноценный AI-ассистент',
      'Персональные рекомендации',
      'Приоритетная поддержка',
      'Карьерные консультации'
    ],
    popular: true,
    buttonText: 'Выбрать план'
  },
  {
    name: 'Профессиональный',
    price: '3990₽',
    period: '/месяц',
    description: 'Максимальные возможности',
    features: [
      'Доступ ко всем языкам',
      'Продвинутые проекты',
      'Персональный AI-ментор',
      'Один на один сессии',
      'Помощь в трудоустройстве',
      'Доступ к закрытому сообществу',
      'Индивидуальный план обучения'
    ],
    popular: false,
    buttonText: 'Получить максимум'
  }
];

const Pricing = () => {
  return (
    <PageLayout>
      
      <div className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Выберите свой тариф
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Начните обучение с подходящего тарифа. Все планы включают доступ к платформе и AI-ассистенту.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => (
              <Card 
                key={index} 
                className={`bg-gray-800 border-gray-700 relative transition-all duration-300 hover:transform hover:scale-105 ${
                  plan.popular ? 'border-purple-500 ring-2 ring-purple-500/20' : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-purple-500 to-gold-400 text-white px-4 py-2 rounded-full text-sm font-medium">
                      Популярный
                    </span>
                  </div>
                )}
                
                <CardHeader className="text-center">
                  <CardTitle className="text-2xl font-bold text-white">
                    {plan.name}
                  </CardTitle>
                  <div className="mt-4">
                    <span className="text-4xl font-bold text-white">{plan.price}</span>
                    <span className="text-gray-400">{plan.period}</span>
                  </div>
                  <CardDescription className="text-gray-300 mt-2">
                    {plan.description}
                  </CardDescription>
                </CardHeader>
                
                <CardContent>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-gray-300">
                        <Check className="h-5 w-5 text-green-400 mr-3 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  
                  <Button 
                    className={`w-full py-3 text-lg font-medium transition-all duration-300 ${
                      plan.popular 
                        ? 'bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white' 
                        : 'bg-gray-700 hover:bg-gray-600 text-white border border-gray-600'
                    }`}
                  >
                    {plan.buttonText}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <p className="text-gray-400">
              Все тарифы включают 7-дневный пробный период. Отмена в любое время.
            </p>
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

export default Pricing;
