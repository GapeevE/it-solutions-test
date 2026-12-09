import { Module } from '@nestjs/common';
import { ProfileService } from './services/profile.service.js';
import { ContactsService } from './services/contacts.service.js';
import { ProfileController } from './profile.controller.js';
import { ProfileResolver } from './profile.resolver.js';

@Module({
  providers: [ProfileService, ContactsService, ProfileResolver],
  controllers: [ProfileController],
})
export class ProfileModule {}
