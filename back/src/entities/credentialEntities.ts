import { Entity, PrimaryGeneratedColumn, Column, OneToOne, JoinColumn } from "typeorm";
import { User } from "./userEntities";

@Entity()
export class Credencial {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  username: string;

  @Column()
  password: string;

  
  @OneToOne(() => User, (user) => user.credential, { onDelete: "CASCADE" })
  @JoinColumn()
  user: User;
}
