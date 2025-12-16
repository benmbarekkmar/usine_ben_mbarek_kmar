import { Module } from '@nestjs/common';
import { UsineBenMbarekKmarController } from './usine_ben_mbarek_kmar.controller';
import { UsineNomPrenomService } from './usine_ben_mbarek_kmar.service';

@Module({
  controllers: [UsineBenMbarekKmarController],
  providers: [UsineNomPrenomService]
})
export class UsineBenMbarekKmarModule {}
