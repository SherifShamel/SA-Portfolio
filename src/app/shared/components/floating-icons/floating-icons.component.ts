import { Component, OnInit } from '@angular/core';
import { FloatingIcon } from '../../../core/interfaces/floating-icon.interface';

@Component({
  selector: 'app-floating-icons',
  imports: [],
  templateUrl: './floating-icons.component.html',
  styleUrl: './floating-icons.component.css',
})
export class FloatingIconsComponent implements OnInit {
  private readonly files = [
    'angular',
    'typescript',
    'javascript',
    'csharp',
    'html5',
    'css3',
    'nodejs',
    'wordpress',
    'seo',
    'e-commerce',
  ];

  icons: FloatingIcon[] = [];

  ngOnInit(): void {
    const rand = (min: number, max: number) => Math.random() * (max - min) + min;

    // 2 copies of each icon = more density; adjust to taste
    this.icons = [...this.files, ...this.files].map((name) => {
      const duration = rand(18, 40);
      return {
        src: `assets/icons/${name}.svg`,
        size: rand(28, 60),
        left: rand(0, 100),
        duration,
        delay: -rand(0, duration), // negative so the screen is populated immediately
        drift: rand(-150, 150),
        rotate: rand(-360, 360),
        opacity: rand(0.08, 0.25)
      };
    });
  }
}
