
import { apiRequest } from '../Request';
import { API_ENDPOINTS } from '../config';
import { Course, Lesson, UserProgress, CourseDetail, LessonDetail, Survey, UserProgressDetail, UserAchievmentsDetail } from '../types';

export class CourseService {
  async getCourses() {
    return apiRequest.get<Course[]>(API_ENDPOINTS.courses.list);
  }

  async getCourse(courseSlug: string) {
    return apiRequest.get<CourseDetail>(API_ENDPOINTS.courses.details(courseSlug));
  }

  // async getLessons(courseId: string) {
  //   return apiRequest.get<Lesson[]>(API_ENDPOINTS.courses.lessons(courseId));
  // }

  async getLesson(courseSlug: string, lessonId: string) {
    return apiRequest.get<LessonDetail>(
      API_ENDPOINTS.courses.lesson(courseSlug, lessonId)
    );
  }

  async markLessonComplete(courseId: string, lessonId: string) {
    return apiRequest.post(
      API_ENDPOINTS.courses.progress(courseId),
      { lessonId, completed: true }
    );
  }

  async markMaterialComplete(courseId: string, lessonId: string, materialId: string) {
    return apiRequest.post(
      API_ENDPOINTS.courses.markMaterialComplete(courseId, lessonId, materialId),
    );
  }

  async saveSurveyAsnwers(courseId: string, lessonId: string, surveyId: string, answerData: any) {
    return apiRequest.post<Survey>(
      API_ENDPOINTS.courses.surveySaveAnswers(courseId, lessonId, surveyId),
      answerData
    )
  }

  async getUserProgress(courseId: string) {
    return apiRequest.get<UserProgress>(
      API_ENDPOINTS.courses.progress(courseId)
    );
  }

  async getUserProgressDetail() {
    return apiRequest.get<UserProgressDetail>(
      API_ENDPOINTS.courses.progressDetail()
    );
  };
  
  async getUserAchievementsDetail() {
    return apiRequest.get<UserAchievmentsDetail>(
      API_ENDPOINTS.courses.AchievementsDetail()
    );
  }
}

export const courseService = new CourseService();
