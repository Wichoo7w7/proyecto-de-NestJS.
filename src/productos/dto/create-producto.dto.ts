import { IsString, IsNumber, IsNotEmpty } from 'class-validator';

export class CreatePlatoDto {
  @IsString()
  @IsNotEmpty()
  nombre: string;

  @IsNumber()
  @IsNotEmpty()
  precio: number;

  @IsString()
  @IsNotEmpty()
  categoria: string;

  @IsString()
  descripcion: string;
}
