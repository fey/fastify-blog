import fp from 'fastify-plugin'
import 'reflect-metadata';
import dbConnection, { PluginDataSource } from 'typeorm-fastify-plugin';
import { AppDataSource } from '../datasource.js'

export default fp<PluginDataSource>(async (fastify,) => {
  const plugin = dbConnection.default;
  fastify.register(plugin, {
    connection: AppDataSource
  });
})
