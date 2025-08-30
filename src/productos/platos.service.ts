import { Injectable } from '@nestjs/common';
import { CreatePlatoDto } from './dto/create-plato.dto';
import { UpdatePlatoDto } from './dto/update-plato.dto';

export interface Plato {
  id: number;
  nombre: string;
  precio: number;
  categoria: string;
  descripcion: string;
}

@Injectable()
export class PlatosService {
  private platos: Plato[];

  constructor() {
    this.platos = [
      { id: 1, nombre: 'Pizza', precio: 10.99, categoria: 'Italiana', descripcion: 'Pizza de queso' },
      { id: 2, nombre: 'Hamburguesa', precio: 8.99, categoria: 'Americana', descripcion: 'Hamburguesa con papas' },
    ];
  }

  create(createPlatoDto: CreatePlatoDto) {
    const nuevoPlato: Plato = { id: Date.now(), ...createPlatoDto };
    this.platos.push(nuevoPlato);
    return nuevoPlato;
  }

  findAll() {
    return this.platos;
  }

  findOne(id: number) {
    return this.platos.find((plato) => plato.id === id);
  }

  update(id: number, updatePlatoDto: UpdatePlatoDto) {
    const platoIndex = this.platos.findIndex((plato) => plato.id === id);
    if (platoIndex === -1) return null;

    this.platos[platoIndex] = {
      ...this.platos[platoIndex],
      ...updatePlatoDto,
    };
    return this.platos[platoIndex];
  }

  remove(id: number) {
    const platoIndex = this.platos.findIndex((plato) => plato.id === id);
    if (platoIndex === -1) return null;

    const platoEliminado = this.platos[platoIndex];
    this.platos.splice(platoIndex, 1);
    return platoEliminado;
  }
}
