import { PartialType } from '@nestjs/mapped-types';
import { CreatePlatoDto } from './create-producto.dto';

export class UpdatePlatoDto extends PartialType(CreatePlatoDto) {}
