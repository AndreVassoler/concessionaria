import { Module } from '@nestjs/common';
import { CarrosService } from './carros.service';
import { CarrosController } from './carros.controller';
import { Carro, CarroSchema } from './schema/carros.schema';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [MongooseModule.forFeature([{ name: Carro.name, schema: CarroSchema }])],
  controllers: [CarrosController],
  providers: [CarrosService],
})
export class CarrosModule { }
