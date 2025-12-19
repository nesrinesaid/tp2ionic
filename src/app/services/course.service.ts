import { Injectable } from '@angular/core';
import { Course } from '../models/course.model';

@Injectable({
  providedIn: 'root'
})
export class CoursesService {
  private courses: Course[] = [
    {
      id: '1',
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg',
      title: 'Angular',
      author: 'John Doe',
      keywords: ['angular', 'typescript', 'frontend'],
      images: []
    },
    {
      id: '2',
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/android/android-original.svg',
      title: 'Android',
      author: 'Jane Smith',
      keywords: ['android', 'mobile', 'kotlin'],
      images: []
    },
    {
      id: '3',
      icon: 'https://ionicframework.com/docs/icons/logo-ionic-icon.png',
      title: 'Ionic',
      author: 'Bob Wilson',
      keywords: ['ionic', 'mobile', 'hybrid'],
      images: []
    },
    {
      id: '4',
      icon: 'https://nestjs.com/img/logo-small.svg',
      title: 'Nest JS',
      author: 'Bart Simpson',
      keywords: ['backend', 'api', 'node', 'rest', 'typescript'],
      images: [
        'https://res.cloudinary.com/freeapublic/image/upload/v1/prisma/nestjs-prisma',
        'https://res.cloudinary.com/freeapublic/image/upload/v1/nestjs/official-nestjs-courses'
      ]
    }
  ];

  constructor() { }

  getAllCourses(): Course[] {
    return [...this.courses];
  }

  getCourseById(id: string): Course | undefined {
    return this.courses.find(course => course.id === id);
  }

  addCourse(course: Course): void {
    this.courses.push(course);
  }

  deleteCourse(id: string): void {
    this.courses = this.courses.filter(course => course.id !== id);
  }

  generateId(): string {
    return Date.now().toString();
  }
}