import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { 
  IonHeader, 
  IonToolbar, 
  IonTitle, 
  IonContent, 
  IonButton,
  IonIcon,
  IonInput,
  IonLabel,
  IonChip,
  IonItem,
  ActionSheetController,
  ToastController
} from '@ionic/angular/standalone';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { addIcons } from 'ionicons';
import { arrowBack, close, camera, images } from 'ionicons/icons';
import { CoursesService } from '../../services/course.service';
import { Course } from '../../models/course.model';

@Component({
  selector: 'app-add-course',
  templateUrl: './add-course.page.html',
  styleUrls: ['./add-course.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButton,
    IonIcon,
    IonInput,
    IonLabel,
    IonChip,
    IonItem
  ]
})
export class AddCoursePage implements OnInit {
  title: string = '';
  author: string = '';
  iconUrl: string = '';
  keywords: string[] = [];
  currentKeyword: string = '';
  additionalImages: string[] = [];

  constructor(
    private router: Router,
    private coursesService: CoursesService,
    private actionSheetController: ActionSheetController,
    private toastController: ToastController
  ) {
    addIcons({ arrowBack, close, camera, images });
  }

  ngOnInit() {}

  onKeywordInput(event: any) {
    const value = event.target.value;
    if (value.includes(' ')) {
      const words = value.trim().split(/\s+/);
      words.forEach((word: string) => {
        if (word && !this.keywords.includes(word.toLowerCase())) {
          this.keywords.push(word.toLowerCase());
        }
      });
      this.currentKeyword = '';
    } else {
      this.currentKeyword = value;
    }
  }

  removeKeyword(keyword: string) {
    this.keywords = this.keywords.filter(k => k !== keyword);
  }

  async addPhoto() {
    const actionSheet = await this.actionSheetController.create({
      header: 'Ajouter une photo',
      buttons: [
        {
          text: 'Prendre une photo',
          icon: 'camera',
          handler: () => {
            this.takePhoto();
          }
        },
        {
          text: 'Choisir depuis la galerie',
          icon: 'images',
          handler: () => {
            this.pickFromGallery();
          }
        },
        {
          text: 'Annuler',
          icon: 'close',
          role: 'cancel'
        }
      ]
    });

    await actionSheet.present();
  }

  async takePhoto() {
    try {
      const image = await Camera.getPhoto({
        quality: 90,
        allowEditing: false,
        resultType: CameraResultType.DataUrl,
        source: CameraSource.Camera
      });

      if (image.dataUrl) {
        this.additionalImages.push(image.dataUrl);
      }
    } catch (error) {
      console.error('Error taking photo:', error);
    }
  }

  async pickFromGallery() {
    try {
      const image = await Camera.getPhoto({
        quality: 90,
        allowEditing: false,
        resultType: CameraResultType.DataUrl,
        source: CameraSource.Photos
      });

      if (image.dataUrl) {
        this.additionalImages.push(image.dataUrl);
      }
    } catch (error) {
      console.error('Error picking from gallery:', error);
    }
  }

  removeImage(index: number) {
    this.additionalImages.splice(index, 1);
  }

  async saveCourse() {
    if (!this.title || !this.author || !this.iconUrl) {
      const toast = await this.toastController.create({
        message: 'Veuillez remplir tous les champs obligatoires',
        duration: 2000,
        position: 'bottom',
        color: 'danger'
      });
      await toast.present();
      return;
    }

    const newCourse: Course = {
      id: this.coursesService.generateId(),
      icon: this.iconUrl,
      title: this.title,
      author: this.author,
      keywords: this.keywords,
      images: this.additionalImages.length > 0 ? this.additionalImages : undefined
    };

    this.coursesService.addCourse(newCourse);

    const toast = await this.toastController.create({
      message: 'Cours créé avec succès!',
      duration: 2000,
      position: 'bottom',
      color: 'success'
    });
    await toast.present();

    this.router.navigate(['/courses']);
  }

  goBack() {
    this.router.navigate(['/courses']);
  }
}

