import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateEducationDto } from './dto/create-education.dto';

@Injectable()
export class EducationService {
  constructor(private prisma: PrismaService) {}

  async create(userId: string, createEducationDto: CreateEducationDto) {
    const profile = await this.prisma.profile.findUnique({
      where: { userId },
    });

    if (!profile) {
      throw new NotFoundException('Profile not found');
    }

    return this.prisma.education.create({
      data: {
        ...createEducationDto,
        profileId: profile.id,
      },
    });
  }

  async update(userId: string, educationId: string, updateData: Partial<CreateEducationDto>) {
    const profile = await this.prisma.profile.findUnique({
      where: { userId },
    });

    const education = await this.prisma.education.findFirst({
      where: { id: educationId, profileId: profile.id },
    });

    if (!education) {
      throw new NotFoundException('Education not found');
    }

    return this.prisma.education.update({
      where: { id: educationId },
      data: updateData,
    });
  }

  async delete(userId: string, educationId: string) {
    const profile = await this.prisma.profile.findUnique({
      where: { userId },
    });

    const education = await this.prisma.education.findFirst({
      where: { id: educationId, profileId: profile.id },
    });

    if (!education) {
      throw new NotFoundException('Education not found');
    }

    return this.prisma.education.delete({
      where: { id: educationId },
    });
  }
}