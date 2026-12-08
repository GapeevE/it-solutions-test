import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class ProfileService { 
    constructor(private prisma: PrismaService) {}
    
    async findOne(id: string) {
        const profile = await this.prisma.basic.findUnique({
            where: { id },
            include: {
                education: { 
                    include: { placeOfEducation: true },
                    orderBy: { startYear: 'desc' } 
                },
                works: {
                    include: {
                        employer: true,
                        experiences: {
                            include: {
                                skills: {
                                    include: { skill: true }
                                }
                            },
                            orderBy: { createdAt: 'desc' }
                        }
                    },
                    orderBy: {
                        startDate: 'desc'
                    }
                },
                contacts: true
            },
        })

        if (!profile) throw new NotFoundException(`Profile ${id} not found`)
        return profile
    }

    async findAll() {
        const profiles = await this.prisma.basic.findMany()
        return profiles
    }
}
