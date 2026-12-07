import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { LoanModule } from './modules/loan/loan.module';
import { UploadModule } from './modules/upload/upload.module';
import { UserModule } from './modules/user/user.module';
@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }), 
    LoanModule,
    UploadModule,UserModule,
  ],
})
export class AppModule {}