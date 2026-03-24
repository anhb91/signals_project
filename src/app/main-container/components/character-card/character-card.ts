import { JsonPipe, NgOptimizedImage } from '@angular/common';
import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Character } from '@app/models';
import { GlobalStore } from '@app/store';

@Component({
  selector: 'app-character-card',
  imports: [NgOptimizedImage, RouterLink],
  templateUrl: './character-card.html',
  styleUrl: './character-card.css',
})
export class CharacterCard {
  character = input.required<Character>();

  readonly store = inject(GlobalStore);
  
  removeCharacter(id: number) {
    this.store.removeCharacter(id);
  }
}
