import { Test, TestingModule } from '@nestjs/testing';
import { UsineNomPrenomService } from './usine_ben_mbarek_kmar.service';

describe('UsineBenMbarekKmarService', () => {
  let service: UsineNomPrenomService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [UsineNomPrenomService],
    }).compile();

    service = module.get<UsineNomPrenomService>(UsineNomPrenomService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
