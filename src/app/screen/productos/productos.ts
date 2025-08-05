import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
/* SERVICES */
import { ProductsService } from '../../services/productos/products-service';
/* MODELS */
import { productoAddDTO, productoDTO } from '../../models/dtos/productoDto';
//
import { Title } from '../../components/title/title';

export interface productosDTO {
  idProducto: number;
  clave: string;
  descripcion: string;
}

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [Title, MatTableModule, MatIconModule, MatTooltipModule, FormsModule, MatFormFieldModule, MatInputModule, CommonModule],
  templateUrl: './productos.html',
  styleUrl: './productos.css'
})

export class Productos implements OnInit {
  //Variables
  displayedColumns: string[] = ['clave', 'descripcion', 'accion'];
  dataSource: productoDTO[] = [];
  form: boolean = false;
  titleForm: string = "";
  action: number = -1;
  clave: string = "";
  desc: string = "";

  constructor(
    public http: HttpClient,
    private readonly proService: ProductsService,
  ) {

  }

  ngOnInit(): void {
    this.obtenerProductos();
  }

  obtenerProductos() {
    this.proService.getProducts().subscribe((response) => {
      if (response) {
        console.table(response);
        this.dataSource = response.map((x) => new productoDTO().deserialize(x));
      }
    });
  }

  savePro() {
    console.log('SAVE');
    if ((this.clave && this.clave.trim()) && (this.desc && this.desc.trim())) {
      (this.action == 0) ? this.addPro() : this.editPro(this.action);
    } else {
      console.warn('Te falta el valor de un campo');
    }
    this.form = false;
    this.clave = '';
    this.desc = '';
  }

  addPro() {
    console.log('Agregar producto');
    const body = {
      clave: this.clave,
      descripcion: this.desc
    }; console.log(body);
    this.proService.postProducts(body).subscribe((response) => {
      if (response) {
        console.log(response);
        this.obtenerProductos();
      }
    });
  }

  editPro(id: number) {
    console.log('Editar producto');
    const body = {
      idProducto: id,
      clave: this.clave,
      descripcion: this.desc
    }; console.log(body);
    this.proService.updateProducts(body).subscribe((response) => {
      if (response) {
        console.log(response);
        this.obtenerProductos();
      }
    });
  }

  /*delPro(id: number) {
    console.log('Borrar producto');
    const body = {
      idProducto: id,
      clave: "",
      descripcion: ""
    }; console.log(id);
    this.proService.deleteProducts(body).subscribe((response) => {
      if (response) {
        console.log(response);
        this.obtenerProductos();
      }
    });
  }*/

  delPro(id: number) {
    console.log('Borrar producto');
    const idProducto = id;
    console.log(id);
    this.proService.deleteProducts2(idProducto).subscribe((response) => {
      if (response) {
        console.log(response);
        this.obtenerProductos();
      }
    });
  }

  showForm(x: number) {
    if(x == 0){
      this.clave = '';
      this.desc = '';
    }
    this.titleForm = (x == 0) ? 'Agregar' : 'Editar'; console.log(this.titleForm);
    this.action = x;
    this.form = true;
    //fill form
    if (x > 0) {
      const regProducto = this.dataSource.find(i => i.idProducto == x); console.log(regProducto);
      if (regProducto && regProducto.clave && regProducto.descripcion) {
        this.clave = regProducto.clave;
        this.desc = regProducto.descripcion;
      }
    }
  }

  cancel(){
    this.form = false;
  }
}
