import { Module } from '@nestjs/common';
import { ProfileService } from './profile.service.js';
import { ProfileController } from './profile.controller.js';
import { ProfileResolver } from './profile.resolver.js';

@Module({
    providers: [ProfileService, ProfileResolver],
    controllers: [ProfileController]
})
export class ProfileModule {}
