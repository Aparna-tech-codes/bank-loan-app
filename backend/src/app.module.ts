import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { LoanModule } from './modules/loan/loan.module';
import { UploadModule } from './modules/upload/upload.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }), // ✅ important
    LoanModule,
    UploadModule,
  ],
})
export class AppModule {}