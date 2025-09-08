import "dotenv/config";

export const PORT: number = process.env.PORT
  ? parseInt(process.env.PORT, 10)
  : 3001;

export const DB_HOST: string = process.env.DB_HOST ?? "localhost";

export const DB_PORT: number = process.env.DB_PORT
  ? parseInt(process.env.DB_PORT, 10)
  : 5432; 

export const DB_USERNAME: string = process.env.DB_USERNAME ?? "postgres";

export const DB_PASSWORD: string = process.env.DB_PASSWORD ?? "password";

export const DB_DATABASE: string = process.env.DB_DATABASE ?? "mydb";
