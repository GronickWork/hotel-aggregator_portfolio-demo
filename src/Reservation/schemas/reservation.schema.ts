import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Schema as MongooseSchema, Types } from 'mongoose';

export type ReservationDocument = Reservation & Document;

@Schema()
export class Reservation {
  _id!: Types.ObjectId;

  @Prop({ required: true, type: MongooseSchema.Types.ObjectId, ref: 'User' })
  userId!: Types.ObjectId;

  @Prop({ required: true, type: MongooseSchema.Types.ObjectId, ref: 'Hotel' })
  hotelId!: Types.ObjectId;

  @Prop({ required: true, type: MongooseSchema.Types.ObjectId, ref: 'Room' })
  roomId!: Types.ObjectId;

  @Prop({ required: true, type: Date })
  dateStart!: Date | string;

  @Prop({ required: true, type: Date })
  dateEnd!: Date | string;
}

export const ReservationSchema = SchemaFactory.createForClass(Reservation);
