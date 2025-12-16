import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsineBenMbarekKmarModule } from './usine_ben_mbarek_kmar/usine_ben_mbarek_kmar.module';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [UsineBenMbarekKmarModule, 
    TypeOrmModule.forRoot({
      type: 'mongodb', 
      host: 'localhost',
      port: 27017, 
      database: 'usine', 
      entities: [], 
      synchronize: true, 
      })
      
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
