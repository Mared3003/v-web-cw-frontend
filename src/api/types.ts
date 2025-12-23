// Common API response structure
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

// Authentication types
export interface LoginRequest {
  username: string;
  password: string;
}
export interface LoginResponse {
  first_name: string;
  last_name: string;
  email: string;
  password?: string; 
  password_confirm?: string;
  detail?: string;
  token?: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  password_confirm: string;
  first_name: string;
  last_name: string;
}
export interface RegisterResponse<T = any> {
  first_name?: string;
  last_name?: string;
  email?: string;
  password?: string; 
  password_confirm?: string;
  detail?: string;
}

export interface AuthResponse {
  user: {
    id: string;
    email: string;
    name: string;
  };
  token: string;
  refreshToken: string;
}

export interface ProfileCourseProgress {
  id: number;
  title: string;
  slug: string;
  progress_percent: number;
}

export interface ProfileAchievements {
  id: number;
  title: string;
  description?: string;
  icon: string;
  awarded: boolean;
}

// Profile types
export interface ProfileResponse {
  user: {
    first_name: string;
    last_name: string;
    email: string;
    learning_objectives: string;
  };
  progress: ProfileCourseProgress[];
  achievements: ProfileAchievements[];
}

// Course types
export interface Course {
  id: number;
  title: string;
  short_description: string;
  description: string;
  logo: string;
  programming_language: string;
  level: string;
  slug: string;
  is_published: boolean;
  certificate_available: boolean;
  main_color: string;
  created_at: string;
  updated_at: string;

  modules?: Module[];
  is_enrolled?: boolean;
}

export interface Lesson {
  id: number;
  title: string;
  description: string;
  order: number;
  materials?: Material[];
  surveys?: Survey[];
  status: "STATUS_NOT_VIEWED" | "STATUS_VIEWED" | "STATUS_IN_PROGRESS" | "STATUS_COMPLETED";
}

// Варианты ответа на вопрос
export interface SurveyOption {
  id: number;
  text: string;
  selected_before?: boolean;
}

// Вопрос внутри опроса
export interface SurveyQuestion {
  id: number;
  text: string;
  is_multiple_choice: boolean;
  order: number;
  options: SurveyOption[];
  status: "STATUS_NOT_COMPLETED_YET" | "STATUS_COMPLETED_WITH_FAILS" | "STATUS_COMPLETED"
}

// Сам опрос
export interface Survey {
  id: number;
  title: string;
  description: string;
  is_active: boolean;
  questions: SurveyQuestion[];
  status: "STATUS_NOT_COMPLETED_YET" | "STATUS_COMPLETED_WITH_FAILS" | "STATUS_COMPLETED"
}

export interface LessonDetail {
  lesson: Lesson;
}

export interface Material {
  id: number;
  title: string;
  description: string;
  language: "LANGUAGE_RU" | "LANGUAGE_ENG";
  link: string;
  material_type: "MATERIAL_TYPE_TEXT" | "MATERIAL_TYPE_VIDEO" | "MATERIAL_TYPE_COURSE";
  status: "STATUS_NOT_COMPLETED" | "STATUS_COMPLETED"
}


export interface Module {
  id: number;
  title: string;
  description: string;
  order: number;
  lessons: Lesson[];
}

export interface CourseDetail {
  course: Course;
}


// Progress types
export interface UserProgress {
  courseId: string;
  completedLessons: string[];
  currentLesson: string;
  progressPercentage: number;
}

export interface CourseProgress {
  course_id: number,
  title: string,
  slug: SVGStringList,
  progress: {
    total_lessons: number,
    completed_lessons: number,
    total_surveys: number,
    completed_surveys: number,
    progress_percent: number,
  }
}

export interface UserProgressDetail {
  progress: CourseProgress[];
}

export interface UserAchievmentsDetail {
  achievements: ProfileAchievements[];
}

// AI Chat types
export interface ChatMessage {
  id: string;
  text: string;
  isBot: boolean;
  timestamp: Date;
}

export interface ChatRequest {
  message: string;
  context?: string;
  lessonId?: string;
}
