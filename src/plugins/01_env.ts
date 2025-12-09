import fp from 'fastify-plugin'
import fastifyEnv, { FastifyEnvOptions } from '@fastify/env'

const schema = {
  type: 'object',
  required: [
    'APP_ENV',
    // 'DATABASE_URL'
  ],
  properties: {
    APP_ENV: { type: 'string' },
    // DATABASE_URL: { type: 'string' },
    // API_KEY: { type: 'string' }
  }
};

const options = {
  confKey: 'config',
  schema: schema,
  dotenv: true
};

declare module 'fastify' {
  interface FastifyInstance {
    config: { // this should be the same as the confKey in options
      // specify your typing here
      APP_ENV: string
    };
  }
}

export default fp<FastifyEnvOptions>(async (fastify) => {
  fastify.register(fastifyEnv, options)

  fastify.ready((err) => {
    if (err) throw err;
    console.log(`APP_ENV: ${fastify.config.APP_ENV}`);
  });
})
