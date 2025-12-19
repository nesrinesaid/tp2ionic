import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'courses',
    pathMatch: 'full',
  },
  {
    path: 'courses',
    loadComponent: () => import('./pages/courses-list/courses-list.page').then(m => m.CoursesListPage)
  },
  {
    path: 'course/:id',
    loadComponent: () => import('./pages/course-detail/course-detail.page').then(m => m.CourseDetailPage)
  },
  {
    path: 'add-course',
    loadComponent: () => import('./pages/add-course/add-course.page').then(m => m.AddCoursePage)
  },
];