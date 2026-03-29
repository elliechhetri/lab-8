import { Component } from '@angular/core';
import { HeroesComponent } from './heroes/heroes';
import { InputFormatDirective } from './input-format';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HeroesComponent, InputFormatDirective],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  title = 'George Brown College';
}