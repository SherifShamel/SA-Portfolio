import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FrameworkProjectsComponent } from './framework-projects.component';

describe('FrameworkProjectsComponent', () => {
  let component: FrameworkProjectsComponent;
  let fixture: ComponentFixture<FrameworkProjectsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FrameworkProjectsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FrameworkProjectsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
