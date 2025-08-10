import { Injectable } from '@nestjs/common';
import { CreateCarroDto } from './dto/create-carro.dto';
import { UpdateCarroDto } from './dto/update-carro.dto';
import { Carro, CarroDocument } from './schema/carros.schema';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

@Injectable()
export class CarrosService {
  constructor(
    @InjectModel(Carro.name)
    private readonly carroModel: Model<CarroDocument>,
  ) { }

  async create(dto: CreateCarroDto): Promise<CarroDocument> {
    const carro = await this.carroModel.create(dto);
    return carro;
  }

  async findAll(): Promise<CarroDocument[]> {
    const carros = await this.carroModel.find().exec();
    return carros;
  }

  async findOne(id: string): Promise<CarroDocument | null> {
    const carro = await this.carroModel.findById(id).exec();
    return carro;
  }

  async update(id: string, dto: UpdateCarroDto): Promise<CarroDocument | null> {
    const carro = await this.carroModel
      .findByIdAndUpdate(id, dto, { new: true, runValidators: true })
      .exec();
    return carro;
  }

  async remove(id: string): Promise<void> {
    await this.carroModel.findByIdAndDelete(id).exec();
  }
}