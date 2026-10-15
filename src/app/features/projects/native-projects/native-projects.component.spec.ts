import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NativeProjectsComponent } from './native-projects.component';

describe('NativeProjectsComponent', () => {
  let component: NativeProjectsComponent;
  let fixture: ComponentFixture<NativeProjectsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NativeProjectsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NativeProjectsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
