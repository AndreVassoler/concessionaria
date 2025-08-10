import { Prop, Schema } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";
import { SchemaFactory } from "@nestjs/mongoose";

export type CarroDocument = HydratedDocument<Carro>;

@Schema()
export class Carro {
    @Prop()
    marca: string;

    @Prop()
    modelo: string;

    @Prop()
    ano: number;

}

export const CarroSchema = SchemaFactory.createForClass(Carro);