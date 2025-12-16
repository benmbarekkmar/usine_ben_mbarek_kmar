import { Test, TestingModule } from '@nestjs/testing';
import { UsineBenMbarekKmarController } from './usine_ben_mbarek_kmar.controller';

describe('UsineBenMbarekKmarController', () => {
  let controller: UsineBenMbarekKmarController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UsineBenMbarekKmarController],
    }).compile();

    controller = module.get<UsineBenMbarekKmarController>(UsineBenMbarekKmarController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
