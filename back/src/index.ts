// // const nombre: string = "Laura"

// //  const declaracion = (name: string): string => {
// //      return `Thomas se va a casar contigo, ${nombre}`
// //  } 

// //  console.log(declaracion(nombre))

// // const calcularFecha = (dia: number, año: number): number => {
// //     return dia + año;
// // }

// // console.log(calcularFecha(4, 2026));


// interface IAdress {
//     street: string
//     city: string
// }

// enum UserRole {
//     ADMIND = "Admin",
//     USER = "User",
//     GUEST = "guest"
// }

// type TUser = {
//     name: string    
//     age: number
//     email: string
//     active: boolean
//     adress: IAdress
//     role: UserRole
// }

// const user1: TUser = {
//     name: "Laura",   
//     age: 26,
//     email: "lauraR@mail.com",
//     active: true,
//     adress: {
//         street: "Calle falsa 123",
//         city: "Ciudad Gotica"
//     },
//     role: UserRole.ADMIND
// }

// console.log(user1);

interface ITrack {
    creator: string
}


interface ISimpson extends ITrack {
    year: number,
    character: string
}

interface IFuturama extends ITrack {
    year: number
    character: string
}

interface IBobsBurguers extends ITrack {
    year: number,
    character: string
}

interface ICartoons {
    name: string,
    cartoon: ITrack[]
}

const caribartura1: ISimpson = {
    creator: "Matt Groening",
    year: 1990,
    character: "Charles Montgomery Burns",
}

const caribartura2: IFuturama = {
   creator: "Mat Groening",
   year: 1999,
   character: "Bender Rodriguez,"
}

const caribartura3: IBobsBurguers = {
    creator: "Loren Bouchard",
    year: 2011, 
    character: "Bob Belcher" 
}

const cartoons1: ICartoons = {
    name: "My Cartoons",
    cartoon: [caribartura1, caribartura2, caribartura3] 
}

console.log(cartoons1.cartoon[0]);