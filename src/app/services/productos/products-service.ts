import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { productoAddDTO, productoDTO } from '../../models/dtos/productoDto';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {
  constructor(public http: HttpClient){ }

  getProducts(){
    return this.http.get<productoDTO[]>(environment.api.concat('/Productos/ObtenerProductos'));
  }

  postProducts(body: any){
    return this.http.post<productoAddDTO[]>(environment.api.concat('/Productos/AgregarProductos'), body);
  }

  updateProducts(body: any){
    return this.http.put<productoDTO[]>(environment.api.concat('/Productos/EditarProductos'), body);
  }

  deleteProducts(body: any){
    return this.http.delete<never>(environment.api.concat(`/Productos/EliminarProductos`), {body});
  }

  deleteProducts2(id: any){
    return this.http.delete<any>(environment.api.concat(`/Productos/EliminarProductos?idProducto=${id}`), {});
  }
}
