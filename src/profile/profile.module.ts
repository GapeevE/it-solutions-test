import { Module } from '@nestjs/common';
import { ProfileService } from './services/profile.service.js';
import { ContactsService } from './services/contacts.service.js';
import { ProfileController } from './profile.controller.js';
import { ProfileResolver } from './profile.resolver.js';
import { ContactsRepository } from './repositories/contacts.repository.js';
import { ProfileRepository } from './repositories/profile.repository.js';

@Module({
  providers: [
    ProfileService, 
    ContactsService, 
    ProfileResolver, 
    ContactsRepository,
    ProfileRepository
  ],
  controllers: [ProfileController],
  exports: [ContactsRepository, ProfileRepository],
})
export class ProfileModule {}
