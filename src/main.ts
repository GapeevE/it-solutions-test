import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import {
  Logger,
  StandardSchemaValidationPipe,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ConfigEnv } from './config/config.env.schema.js';
import { join } from 'node:path';
import { readFile } from 'node:fs/promises';

async function bootstrap() {
  const logger = new Logger('Bootstrap');
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new StandardSchemaValidationPipe());
  const configService = app.get(ConfigService<ConfigEnv, true>);
  app.getHttpAdapter().get('/explorer', async (_req, res) => {
  const html = await readFile(
    join(process.cwd(), 'public', 'index.html'),
    'utf-8',
  );
  res.type('text/html');
  res.send(html);
});
  await app.listen(configService.get('PORT', { infer: true }));
  logger.log(
    `Listening on ${await app.getUrl()} (${configService.get('NODE_ENV', { infer: true })})`,
  );
}
await bootstrap();
