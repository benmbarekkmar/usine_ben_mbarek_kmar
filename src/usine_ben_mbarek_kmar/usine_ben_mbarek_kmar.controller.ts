import {Body,Controller,Post,Put,Get,Param,UsePipes,ValidationPipe,} from '@nestjs/common';
import { CreateUsineBenMbarekKmar } from './dto/create-usine_ben_mbarek_kmar.dto';
import { UpdateUsineBenMbarekKmar } from './dto/update-usine_ben_mbarek_kmar.dto';
import { UsineNomPrenomService } from './usine_ben_mbarek_kmar.service';

@Controller('usine')
export class UsineBenMbarekKmarController {
  constructor(private readonly service: UsineNomPrenomService) {}

 
  @Post()
  @UsePipes(new ValidationPipe())
  create(@Body() dto: CreateUsineBenMbarekKmar) {
    return this.service.create(dto);
  }

  



  @Put(':id')
  @UsePipes(new ValidationPipe())
  update(@Param('id') id: string,@Body() dto: UpdateUsineBenMbarekKmar,) {
    return this.service.update(id, dto);
  }


   @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }
}
