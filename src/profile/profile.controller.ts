import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { ProfileService } from './services/profile.service.js';
import z from 'zod';

@Controller('profile')
export class ProfileController {
  constructor(private profileService: ProfileService) {}

  @Get(':id') // вернёт без контактов для оптимизации GQL, todo отдельный service метод
  findOne(@Param('id', { schema: z.uuid() }) id: string) {
    return this.profileService.findOne(id);
  }

  @Get()
  findMany() {
    return this.profileService.findAll();
  }
}
