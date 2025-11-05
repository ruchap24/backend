import { Controller, Post, Patch, Delete, Body, Param, UseGuards, Request } from '@nestjs/common';
import { EducationService } from './education.service';
import { CreateEducationDto } from './dto/create-education.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('education')
@UseGuards(JwtAuthGuard)
export class EducationController {
  constructor(private educationService: EducationService) {}

  @Post()
  create(@Request() req, @Body() createEducationDto: CreateEducationDto) {
    return this.educationService.create(req.user.id, createEducationDto);
  }

  @Patch(':id')
  update(
    @Request() req,
    @Param('id') id: string,
    @Body() updateData: Partial<CreateEducationDto>,
  ) {
    return this.educationService.update(req.user.id, id, updateData);
  }

  @Delete(':id')
  delete(@Request() req, @Param('id') id: string) {
    return this.educationService.delete(req.user.id, id);
  }
}