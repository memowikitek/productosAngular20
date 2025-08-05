import { Component, input, Input } from '@angular/core';

@Component({
  selector: 'app-title',
  standalone: true,
  imports: [],
  templateUrl: './title.html',
  styleUrl: './title.css'
})
export class Title {
  @Input() titulo: string = '';
}
