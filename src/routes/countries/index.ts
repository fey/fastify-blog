import { FastifyPluginAsync } from 'fastify';
import { Country } from '../../entities/Country.js';

const countries: FastifyPluginAsync = async (fastify, opts): Promise<void> => {
  const countryRepository = fastify.orm.getRepository(Country);

  // Получение всех стран
  fastify.get('/', async () => {
    return countryRepository.find();
  });

  // Получение страны по ID
  fastify.get('/:id', async (request, reply) => {
    const { id } = request.params as { id: string };
    const country = await countryRepository.findOneBy({ id: parseInt(id, 10) });

    if (!country) {
      return reply.status(404).send({ message: 'Country not found' });
    }

    return country;
  });

  // Создание новой страны
  fastify.post('/', async (request, reply) => {
    const { code } = request.body as { code: string };
    const country = countryRepository.create({ code });
    await countryRepository.save(country);

    return reply.status(201).send(country);
  });

  // Обновление страны
  fastify.put('/:id', async (request, reply) => {
    const { id } = request.params as { id: string };
    const { code } = request.body as { code: string };

    const country = await countryRepository.findOneBy({ id: parseInt(id, 10) });
    if (!country) {
      return reply.status(404).send({ message: 'Country not found' });
    }

    country.code = code;
    await countryRepository.save(country);

    return country;
  });

  // Удаление страны
  fastify.delete('/:id', async (request, reply) => {
    const { id } = request.params as { id: string };
    const result = await countryRepository.delete({ id: parseInt(id, 10) });

    if (result.affected === 0) {
      return reply.status(404).send({ message: 'Country not found' });
    }

    return reply.status(204).send();
  });
};

export default countries;
