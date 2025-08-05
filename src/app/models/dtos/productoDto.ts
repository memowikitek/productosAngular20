import { Deserializable } from "../interfaces/deserializable";

export class productoDTO implements Deserializable {
    idProducto: number | null;
    clave: string | null;
    descripcion: string | null;

    constructor(){
        this.idProducto = null;
        this.clave = null;
        this.descripcion = null;
    }

    deserialize(input: any): this {
        Object.assign(this, input);
        return this;
    }
}

export class productoAddDTO implements Deserializable {
    clave: string | null;
    descripcion: string | null;

    constructor(){
        this.clave = null;
        this.descripcion = null;
    }

    deserialize(input: any): this {
        Object.assign(this, input);
        return this;
    }
}