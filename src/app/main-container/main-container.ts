import { Component, inject } from '@angular/core';
import { GlobalStore } from '@app/store';
import { CharacterCard } from './components';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-main-container',
  imports: [CharacterCard, RouterLink],
  templateUrl: './main-container.html',
  styleUrl: './main-container.css',
})
export class MainContainer {
  readonly store = inject(GlobalStore)
}
