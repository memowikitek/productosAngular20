import { Component, OnInit } from '@angular/core';
import { routes } from '../../app.routes';


@Component({
  selector: 'app-breadcrumbs',
  imports: [],
  templateUrl: './breadcrumbs.html',
  styleUrl: './breadcrumbs.css'
})
export class Breadcrumbs implements OnInit {
  /*Variables*/
  path: string = '';
  tit: any = '';
  url: string = '';
  tit1: any = '';
  url1: string = '';
  tit2: any = '';
  url2: string = '';

  constructor() { }

  ngOnInit(): void {
    if (typeof window !== 'undefined') {
      this.path = window.location.pathname;
      const paths = this.path.split('/'); 
      console.log('path:', paths);
      console.log('Rutas:', routes);
      this.tit = routes[0].title;
      
      if (this.path != '/') {
        this.url = '/';
        if (paths.length > 2) {
          this.tit1 = routes.find(x => x.path?.includes(paths[1]))?.title;
          this.url1 = '/'+routes.find(x => x.path?.includes(paths[1]))?.path;
          this.tit2 = routes.find(x => x.path?.includes(paths[2]))?.title;
          //console.log(this.url1, this.tit1, this.tit2);
        } else {
          this.tit1 = routes.find(x => '/' + x.path === this.path)?.title;
        }
        console.log('Ruta Actual:', this.path);
      }else{
        console.log('Ruta Base:', this.url, this.tit);
      }
    }

  }

}
