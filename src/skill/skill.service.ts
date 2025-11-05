import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateSkillDto } from './dto/create-skill.dto';

@Injectable()
export class SkillService {
  constructor(private prisma: PrismaService) {}

  async create(userId: string, createSkillDto: CreateSkillDto) {
    const profile = await this.prisma.profile.findUnique({
      where: { userId },
    });

    if (!profile) {
      throw new NotFoundException('Profile not found');
    }

    return this.prisma.skill.create({
      data: {
        ...createSkillDto,
        profileId: profile.id,
      },
    });
  }

  async update(userId: string, skillId: string, updateData: Partial<CreateSkillDto>) {
    const profile = await this.prisma.profile.findUnique({
      where: { userId },
    });

    const skill = await this.prisma.Skill.findFirst({
      where: { id: skillId, profileId: profile.id },
    });

    if (!skill) {
      throw new NotFoundException('Skill not found');
    }

    return this.prisma.skill.update({
      where: { id: skillId },
      data: updateData,
    });
  }

  async delete(userId: string, skillId: string) {
    const profile = await this.prisma.profile.findUnique({
      where: { userId },
    });

    const skill = await this.prisma.skill.findFirst({
      where: { id: skillId, profileId: profile.id },
    });

    if (!skill) {
      throw new NotFoundException('Skill not found');
    }

    return this.prisma.skill.delete({
      where: { id: skillId },
    });
  }
}