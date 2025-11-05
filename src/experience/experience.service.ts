import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateExperienceDto } from './dto/create-experience.dto';

@Injectable()
export class ExperienceService {
  constructor(private prisma: PrismaService) {}

  async create(userId: string, createExperienceDto: CreateExperienceDto) {
    const profile = await this.prisma.profile.findUnique({
      where: { userId },
    });

    if (!profile) {
      throw new NotFoundException('Profile not found');
    }

    return this.prisma.experience.create({
      data: {
        ...createExperienceDto,
        profileId: profile.id,
      },
    });
  }

  async update(userId: string, experienceId: string, updateData: Partial<CreateExperienceDto>) {
    const profile = await this.prisma.profile.findUnique({
      where: { userId },
    });

    const experience = await this.prisma.experience.findFirst({
      where: { id: experienceId, profileId: profile.id },
    });

    if (!experience) {
      throw new NotFoundException('Experience not found');
    }

    return this.prisma.experience.update({
      where: { id: experienceId },
      data: updateData,
    });
  }

  async delete(userId: string, experienceId: string) {
    const profile = await this.prisma.profile.findUnique({
      where: { userId },
    });

    const experience = await this.prisma.experience.findFirst({
      where: { id: experienceId, profileId: profile.id },
    });

    if (!experience) {
      throw new NotFoundException('Experience not found');
    }

    return this.prisma.experience.delete({
      where: { id: experienceId },
    });
  }
}