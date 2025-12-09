import { DataSource } from "typeorm";
import path from 'path';
import { fileURLToPath } from 'url';
import { SnakeNamingStrategy } from "typeorm-naming-strategies";


const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const migrationsDir = path.resolve(__dirname, 'db', 'migrations')
const entitiesDir = path.resolve(__dirname, 'entities')

console.log(entitiesDir)

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: 'localhost',
  port: 5432,
  username: 'postgres',
  password: 'secret',
  database: 'postgres',
  synchronize: false,
  logging: true,
  migrations: [
    migrationsDir + '/**/*{.js,.ts}'
  ],
  entities: [
    entitiesDir + '/*{.js,.ts}'
  ],
  namingStrategy: new SnakeNamingStrategy()
});
