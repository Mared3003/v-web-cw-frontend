import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { Loader } from "lucide-react";

import Cookies from "js-cookie";
import { authService } from "@/api/services/authService";
import { apiRequest } from "@/api/Request";
import type { LoginRequest, RegisterRequest } from "@/api/types";

import { PageLayout } from "@/components/PageLayout";

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    firstName: '',
    lastName: ''
  });
  const [formError, setFormError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setFormError("");

    try {
      if (isLogin) {
        const loginData: LoginRequest = {
          username: formData.email,
          password: formData.password,
        };
        
        const response = await authService.login(loginData);
        const token = response.token;
      
        if (token) {
          // Сохраняем токен в куки
          Cookies.set("auth_token", token, { expires: 7 });
          
          // Небольшая задержка для гарантии сохранения токена
          await new Promise(resolve => setTimeout(resolve, 100));
          
          navigate("/profile");
        } else {
          setFormError("Ошибка входа.");
        }
      } else {
        const registerData: RegisterRequest = {
          email: formData.email,
          password: formData.password,
          password_confirm: formData.confirmPassword,
          first_name: formData.firstName,
          last_name: formData.lastName,
        };
        
        await authService.register(registerData);

        // Автоматический вход после регистрации
        const loginData: LoginRequest = {
          username: formData.email,
          password: formData.password,
        };
        
        const loginResponse = await authService.login(loginData);
        const token = loginResponse.token;
      
        if (token) {
          // Сохраняем токен в куки
          Cookies.set("auth_token", token, { expires: 7 });
          
          // Небольшая задержка для гарантии сохранения токена
          await newe(resolve => setTimeout(resolve, 100));
           Promis
          navigate("/profile");
        } else {
          setFormError("Ошибка входа после регистрации.");
        }
      }
    } catch (error: any) {
      console.error('Auth error:', error);
      if (error.email) {
        setFormError(error.email[0]);
      } else if (error.non_field_errors) {
        setFormError(error.non_field_errors[0]);
      } else {
        setFormError("Ошибка сервера. Попробуйте позже.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <PageLayout centerContent>
      <Card className="w-full max-w-md bg-black border-2 border-purple-500 shadow-lg shadow-purple-500/50">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold text-white">
            {isLogin ? 'Вход' : 'Регистрация'}
          </CardTitle>
          <CardDescription className="text-gray-300">
            {isLogin 
              ? 'Войдите в свой аккаунт для продолжения обучения' 
              : 'Создайте аккаунт для начала обучения'
            }
          </CardDescription>
        </CardHeader>
        
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="firstName" className="text-gray-200">Имя</Label>
                  <Input
                    id="firstName"
                    name="firstName"
                    type="text"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    className="bg-gray-800 border-gray-600 text-white focus:border-purple-500 focus:ring-purple-500"
                    required={!isLogin}
                    disabled={loading}
                  />
                </div>
                <div>
                  <Label htmlFor="lastName" className="text-gray-200">Фамилия</Label>
                  <Input
                    id="lastName"
                    name="lastName"
                    type="text"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    className="bg-gray-800 border-gray-600 text-white focus:border-purple-500 focus:ring-purple-500"
                    required={!isLogin}
                    disabled={loading}
                  />
                </div>
              </div>
            )}
            
            <div>
              <Label htmlFor="email" className="text-gray-200">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleInputChange}
                className="bg-gray-800 border-gray-600 text-white focus:border-purple-500 focus:ring-purple-500"
                required
                disabled={loading}
              />
            </div>
            
            <div>
              <Label htmlFor="password" className="text-gray-200">Пароль</Label>
              <Input
                id="password"
                name="password"
                type="password"
                value={formData.password}
                onChange={handleInputChange}
                className="bg-gray-800 border-gray-600 text-white focus:border-purple-500 focus:ring-purple-500"
                required
                disabled={loading}
              />
            </div>
            
            {!isLogin && (
              <div>
                <Label htmlFor="confirmPassword" className="text-gray-200">Подтвердите пароль</Label>
                <Input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  className="bg-gray-800 border-gray-600 text-white focus:border-purple-500 focus:ring-purple-500"
                  required
                  disabled={loading}
                />
              </div>
            )}
            
            <Button 
              type="submit" 
              disabled={loading}
              className="w-full bg-purple-600 hover:bg-purple-700 text-white disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader className="h-4 w-4 animate-spin mr-2" />
                  {isLogin ? 'Вход...' : 'Регистрация...'}
                </>
              ) : (
                isLogin ? 'Войти' : 'Зарегистрироваться'
              )}
            </Button>
          </form>
          
          {formError && (
            <div className="mt-4 p-3 bg-red-900/50 border border-red-500 rounded-lg">
              <p className="text-red-200 text-sm">{formError}</p>
            </div>
          )}
          
          <div className="mt-6 text-center">
            <button
              onClick={() => {
                if (!loading) {
                  setIsLogin(!isLogin);
                  setFormError("");
                }
              }}
              disabled={loading}
              className="text-purple-400 hover:text-purple-300 underline disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLogin 
                ? 'Нет аккаунта? Зарегистрируйтесь' 
                : 'Уже есть аккаунт? Войдите'
              }
            </button>
          </div>
        </CardContent>
      </Card>
    </PageLayout>
  );
};

export default Auth;
