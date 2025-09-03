import { Column, Entity, PrimaryGeneratedColumn, ManyToOne, OneToMany, OneToOne, JoinColumn } from "typeorm"
import { Turno } from "./turnEntities"
import { Credencial } from "./credentialEntities"


@Entity({
    name: "users"
})
export class User {
    @PrimaryGeneratedColumn()
    id: number
    @Column({
        length: 100
    })
    name: string
    @Column({
        length: 100
    })
    email: string
    @Column({
        type: Date
    })
    birthdate: Date
    @Column("integer")
    nDni: number

     @OneToOne(() => Credencial, (credential) => credential.user, { cascade: true })
     @JoinColumn()
     credential: Credencial;


    @OneToMany(() => Turno, (turno: Turno) => turno.user)
    turnos: Turno[];

}




