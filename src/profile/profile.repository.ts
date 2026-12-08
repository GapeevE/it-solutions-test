import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class ProfileRepository {
  constructor(private prisma: PrismaService) {}

  async findOne(id: string) {
    return this.prisma.basic.findUnique({
      where: { id },
      include: {
        education: {
          include: { placeOfEducation: true },
          orderBy: { startYear: 'desc' },
        },
        works: {
          include: {
            employer: true,
            experiences: {
              include: {
                skills: {
                  include: { skill: true },
                },
              },
              orderBy: { createdAt: 'desc' },
            },
          },
          orderBy: {
            startDate: 'desc',
          },
        },
        contacts: true,
      },
    });
  }

  async findAll() {
    return this.prisma.basic.findMany();
  }
}
