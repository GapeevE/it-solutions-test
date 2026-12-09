import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service.js';

@Injectable()
export class ContactsRepository {
  constructor(private prisma: PrismaService) {}

  async findAll(basicId: string) {
    return this.prisma.contact.findMany({
        where: { basicId },
    });
  }

  async findAllByBasicIds(basicIds: string[]) {
    return this.prisma.contact.findMany({
      where: {
        basicId: {
          in: basicIds,
        },
      },
    });
  }
}
