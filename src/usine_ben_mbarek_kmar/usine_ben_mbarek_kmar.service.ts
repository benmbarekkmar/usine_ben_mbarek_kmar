import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ObjectId } from 'mongodb';
import { UsineNomPrenom } from './usine_ben_mbarek_kmar.entity';
import { CreateUsineBenMbarekKmar } from './dto/create-usine_ben_mbarek_kmar.dto';
import { UpdateUsineBenMbarekKmar } from './dto/update-usine_ben_mbarek_kmar.dto';

@Injectable()
export class UsineNomPrenomService {
  constructor(
    @InjectRepository(UsineNomPrenom)
    private usineRepository: Repository<UsineNomPrenom>,
  ) {}

  //create
  async create(
    createUsineDto:  CreateUsineBenMbarekKmar,
  ): Promise<UsineNomPrenom> {
    const usine = this.usineRepository.create(createUsineDto);
    return await this.usineRepository.save(usine);
  }

  //findone
  async findOne(id: string): Promise<UsineNomPrenom> {
    const usine = await this.usineRepository.findOneBy({
      _id: new ObjectId(id),
    } as any);

    if (!usine) {
      throw new NotFoundException(
        `Usine avec l'id ${id} non trouvée`,
      );
    }
    return usine;
  }

  //findall
  async findAll(): Promise<UsineNomPrenom[]> {
    return await this.usineRepository.find();
  }

  //update
  async update(
    id: string,
    updateUsineDto: UpdateUsineBenMbarekKmar,
  ): Promise<UsineNomPrenom> {
    const usine = await this.findOne(id);
    Object.assign(usine, updateUsineDto);
    return await this.usineRepository.save(usine);
  }

  //remove
  async remove(id: string): Promise<string> {
    const usine = await this.findOne(id);
    await this.usineRepository.remove(usine);
    return `Usine supprimée avec succès`;
  }
}
