import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HEROES } from '../mock-heroes';
import { RemoveSpacesPipe } from '../remove-spaces-pipe';

@Component({
  selector: 'app-heroes',
  standalone: true,
  imports: [CommonModule, FormsModule, RemoveSpacesPipe],
  templateUrl: './heroes.html',
  styleUrls: ['./heroes.css']
})
export class HeroesComponent {
  heroes = HEROES;
  selectedHero: { id: number; name: string } | null = null;

  onSelect(hero: { id: number; name: string }) {
    this.selectedHero = hero;
  }
}