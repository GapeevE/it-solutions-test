import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { HealthModule } from './health/health.module.js';
import { LoggerMiddleware } from './middleware/logger.middleware.js';
import { ConfigModule } from '@nestjs/config';
import { configEnvSchema } from './config/config.env.schema.js';
import { ProfileModule } from './profile/profile.module.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { GraphQLModule } from '@nestjs/graphql';
import {
  ApolloDriver,
  ApolloDriverConfig,
} from '@nestjs/apollo';

import {
  ApolloServerPluginLandingPageLocalDefault,
} from '@apollo/server/plugin/landingPage/default';
import { DataloaderModule } from './dataloader/dataloader.module.js';
import { ContactsRepository } from './profile/repositories/contacts.repository.js';
import { createContactsLoader } from './dataloader/contacts.loader.js';

@Module({
  imports: [
    HealthModule,
    ConfigModule.forRoot({
      isGlobal: true,
      cache: true,
      validationSchema: configEnvSchema,
    }),
    PrismaModule,
    GraphQLModule.forRootAsync<ApolloDriverConfig>({
      driver: ApolloDriver,
      imports: [ProfileModule],
      inject: [ContactsRepository],
      useFactory: (contactsRepository: ContactsRepository) => ({
        autoSchemaFile: true,
        sortSchema: true,
        introspection: true,
        csrfPrevention: true,
        plugins: [
          ApolloServerPluginLandingPageLocalDefault({
            embed: true,
          }),
        ],

        context: () => ({
          loaders: {
            contactsLoader: createContactsLoader(contactsRepository),
          },
        }),
      }),
    }),
    ProfileModule,
    DataloaderModule,
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggerMiddleware).forRoutes('{*splat}');
  }
}
