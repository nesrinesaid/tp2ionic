import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CoursesListPage } from './courses-list.page';

describe('CoursesListPage', () => {
  let component: CoursesListPage;
  let fixture: ComponentFixture<CoursesListPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CoursesListPage],
    }).compileComponents();

    fixture = TestBed.createComponent(CoursesListPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});



