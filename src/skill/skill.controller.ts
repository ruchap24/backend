import { Controller, Post, Patch, Delete, Body, Param, UseGuards, Request } from '@nestjs/common';
import { SkillService } from './skill.service';
import { CreateSkillDto } from './dto/create-skill.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('skill')
@UseGuards(JwtAuthGuard)
export class SkillController {
  constructor(private skillService: SkillService) {}

  @Post()
  create(@Request() req, @Body() createSkillDto: CreateSkillDto) {
    return this.skillService.create(req.user.id, createSkillDto);
  }

  @Patch(':id')
  update(
    @Request() req,
    @Param('id') id: string,
    @Body() updateData: Partial<CreateSkillDto>,
  ) {
    return this.skillService.update(req.user.id, id, updateData);
  }

  @Delete(':id')
  delete(@Request() req, @Param('id') id: string) {
    return this.skillService.delete(req.user.id, id);
  }
}