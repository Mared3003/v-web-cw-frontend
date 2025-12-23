import AchievementsDetail from "@/pages/AchievementsDetail";

// Base URL for the backend API
export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:9000/api';

// API endpoints
export const API_ENDPOINTS = {
  // Authentication
  auth: {
    login: '/auth-token/',
    register: '/auth/register/',
    logout: '/auth/logout',
    refresh: '/auth/refresh',
    profile: '/users/profile/'
  },
  
  // Courses
  courses: {
    list: '/courses',
    details: (slug: string) => `/courses/${slug}`,
    // lessons: (courseId: string) => `/courses/${courseId}/lessons`,
    lesson: (courseSlug: string, lessonId: string) => `/courses/${courseSlug}/lessons/${lessonId}`,
    progress: (courseId: string) => `/courses/${courseId}/progress`,
    markMaterialComplete: (courseId: string, lessonId: string, materialId: string) => `/courses/${courseId}/lessons/${lessonId}/materials/${materialId}/complete`,
    surveySaveAnswers: (courseId: string, lessonId: string, surveyId: string) => `/courses/${courseId}/lessons/${lessonId}/surveys/${surveyId}/save_answers`,
    progressDetail: () =>'/users/progress',
    AchievementsDetail: () =>'/users/achievements',
  },
  
  // User
  user: {
    profile: '/user/profile',
    progress: '/user/progress',
    achievements: '/user/achievements'
  },
  
  // AI Assistant
  ai: {
    chat: '/ai/chat',
    help: '/ai/help'
  }
} as const;
