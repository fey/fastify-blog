import { DataSource } from "typeorm";
import path from 'path';
import { fileURLToPath } from 'url';
import { SnakeNamingStrategy } from "typeorm-naming-strategies";
import pluralize from "pluralize"


const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const migrationsDir = path.resolve(__dirname, 'db', 'migrations')
const entitiesDir = path.resolve(__dirname, 'entities')

class PluralSnakeNamingStrategy extends SnakeNamingStrategy {
  tableName(className: string, customName?: string): string {
    // Если customName отсутствует, передаём пустую строку
    const name = customName ?? className;
    return pluralize(super.tableName(name, customName ?? ""));
  }
}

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
  namingStrategy: new PluralSnakeNamingStrategy()
});
