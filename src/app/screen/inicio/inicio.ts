import { Component } from '@angular/core';
import { Title } from '../../components/title/title';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [Title],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css'
})
export class Inicio {

}
