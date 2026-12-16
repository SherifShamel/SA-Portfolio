import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './shared/components/navbar/navbar.component';
import { FloatingIconsComponent } from './shared/components/floating-icons/floating-icons.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavbarComponent, FloatingIconsComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('sa-portfolio');
}
