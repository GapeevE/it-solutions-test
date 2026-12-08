import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import {
  Logger,
  StandardSchemaValidationPipe,
  ValidationPipe,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ConfigEnv } from './config/config.env.schema.js';

async function bootstrap() {
  const logger = new Logger('Bootstrap');
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new StandardSchemaValidationPipe());
  const configService = app.get(ConfigService<ConfigEnv, true>);
  await app.listen(configService.get('PORT', { infer: true }));
  logger.log(
    `Listening on ${await app.getUrl()} (${configService.get('NODE_ENV', { infer: true })})`,
  );
}
await bootstrap();
