import { Column, Entity, PrimaryGeneratedColumn, ManyToOne } from "typeorm";
import { User } from "./userEntities";

export enum Status {
    active = "active",
    cancelled = "cancelled"
}

@Entity()
export class Turno {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: "date" })
    date: Date;

    @Column({ type: "time" })
    time: string;

    @Column({
        type: "enum",
        enum: Status,
        default: Status.active
    })
    status: Status;

    @ManyToOne(() => User, (user) => user.turnos, { onDelete: "CASCADE" })
    user: User;
}