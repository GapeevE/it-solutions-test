import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { ProfileRepository } from './profile.repository.js';
import { profileMapper, profilesMapper } from './profile.mapper.js';

@Injectable()
export class ProfileService {
  constructor(private profileRepository: ProfileRepository) {}

  async findAll() {
    const profiles = await this.profileRepository.findAll();
    return profilesMapper(profiles);
  }

  async findOne(id: string) {
    const profile = await this.profileRepository.findOne(id);
    if (!profile) throw new NotFoundException(`Profile ${id} not found`);
    return profileMapper(profile);
  }
}
