import { MigrationInterface, QueryRunner, Table } from "typeorm";

export class CreateCountries1765319015638 implements MigrationInterface {
    public async up(queryRunner: QueryRunner): Promise<void> {
        const table = new Table({
            name: 'countries',
            columns: [
                {
                    name:'id',
                    type: 'int',
                    isPrimary: true,
                    isGenerated: true,
                    generationStrategy: "increment",
                },
                {
                    name: 'code',
                    type: 'varchar',
                }
            ]
        })
        queryRunner.createTable(table)
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        queryRunner.dropTable(new Table({ name: 'countries'}))
    }
}
