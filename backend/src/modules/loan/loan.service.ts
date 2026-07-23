import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateLoanDto } from './dto/create-loan.dto';

@Injectable()
export class LoanService {
  constructor(private prisma: PrismaService) {}

 async createLoan(dto: CreateLoanDto) {
  console.log("DTO RECEIVED 👉", dto);

  const bank = await this.prisma.bank.findUnique({
    where: { code: dto.bankCode },
  });

  console.log("BANK FOUND 👉", bank);

  if (!bank) {
    throw new Error('Bank not found');
  }

  return this.prisma.loanApplication.create({
    data: {
      bankId: bank.id,
      loanType: dto.loanType,

      fullName: dto.fullName,
      email: dto.email,
      mobile: dto.mobile,
      dob: new Date(dto.dob),

      currentAddress: dto.currentAddress,
      permanentAddress: dto.permanentAddress,

      employmentType: dto.employmentType,
      companyName: dto.companyName,
      businessName: dto.businessName,


      income: dto.income ? parseFloat(dto.income as any) : null,
      turnover: dto.turnover ? parseFloat(dto.turnover as any) : null,

      goldWeight: dto.goldWeight
        ? parseFloat(dto.goldWeight as any)
        : null,
      goldType: dto.goldType,

      photo: dto.photo,
      idProof: dto.idProof,
      addressProof: dto.addressProof,
      incomeProof: dto.incomeProof,
    },
  });
}

  
}