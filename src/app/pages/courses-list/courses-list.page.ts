import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { 
  IonHeader, 
  IonToolbar, 
  IonTitle, 
  IonContent, 
  IonList, 
  IonItem, 
  IonLabel, 
  IonIcon,
  IonButton
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { add, chevronForward } from 'ionicons/icons';
import { CoursesService } from '../../services/course.service';
import { Course } from '../../models/course.model';

@Component({
  selector: 'app-courses-list',
  templateUrl: './courses-list.page.html',
  styleUrls: ['./courses-list.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonList,
    IonItem,
    IonLabel,
    IonIcon,
    IonButton
  ]
})
export class CoursesListPage implements OnInit {
  courses: Course[] = [];

  constructor(
    private coursesService: CoursesService,
    private router: Router
  ) {
    addIcons({ add, chevronForward });
  }

  ngOnInit() {
    this.loadCourses();
  }

  ionViewWillEnter() {
    this.loadCourses();
  }

  loadCourses() {
    this.courses = this.coursesService.getAllCourses();
  }

  navigateToAddCourse() {
    this.router.navigate(['/add-course']);
  }

  navigateToCourseDetail(courseId: string) {
    this.router.navigate(['/course', courseId]);
  }
}


