import { FastifyPluginAsync } from 'fastify'
import { Country } from '../../entities/Country.js';

const countries: FastifyPluginAsync = async (fastify, opts): Promise<void> => {
  fastify.get('/', async function () {
    const countryRepository = fastify.orm.getRepository(Country);

    const countries = await countryRepository.find();

    return countries
  });
}

export default countries
