
import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../../prisma/prisma.service';
import { CreateLoanDto } from './dto/create-loan.dto';

@Injectable()
export class LoanService {
  constructor(private readonly prisma: PrismaService) {}

  async createLoan(dto: CreateLoanDto) {
    // 1. Validate user
    if (!dto.userId) {
      throw new BadRequestException('userId is required');
    }

    const user = await this.prisma.user.findUnique({
      where: { id: dto.userId },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    // 2. Validate bank
    if (!dto.bankCode) {
      throw new BadRequestException('bankCode is required');
    }

    const bankCode = dto.bankCode.trim().toLowerCase();

    const bank = await this.prisma.bank.findUnique({
      where: { code: bankCode },
    });

    if (!bank) {
      throw new NotFoundException(`Bank '${bankCode}' not found`);
    }

    // 3. Validate loan type
    if (!dto.loanType?.trim()) {
      throw new BadRequestException('loanType is required');
    }

    // 4. Validate date of birth
    if (!dto.dob) {
      throw new BadRequestException('Date of birth is required');
    }

    const dob = new Date(dto.dob);

    if (Number.isNaN(dob.getTime())) {
      throw new BadRequestException('Invalid date of birth');
    }

    if (dob.getTime() > Date.now()) {
      throw new BadRequestException(
        'Date of birth cannot be in the future',
      );
    }

    // 5. Validate Indian mobile number
    const mobile = String(dto.mobile ?? '').replace(/\s+/g, '');

    if (!/^[6-9]\d{9}$/.test(mobile)) {
      throw new BadRequestException(
        'Please provide a valid 10-digit Indian mobile number',
      );
    }

    // 6. Generate number and create application atomically
    const loanApplication = await this.prisma.$transaction(
      async (tx) => {
        const year = new Date().getFullYear();
        const prefix = bank.code.toUpperCase();

        const rows = await tx.$queryRaw<Array<{ value: number }>>`
          INSERT INTO "ApplicationSequence"
            ("bankCode", "year", "value")
          VALUES (
            ${bank.code},
            ${year},
            (
              SELECT COALESCE(
                MAX(
                  CASE
                    WHEN split_part("applicationNumber", '-', 3)
                      ~ '^[0-9]+$'
                    THEN split_part("applicationNumber", '-', 3)::INTEGER
                    ELSE 0
                  END
                ),
                0
              ) + 1
              FROM "LoanApplication"
              WHERE "bankId" = ${bank.id}
                AND "applicationNumber" LIKE ${`${prefix}-${year}-%`}
            )
          )
          ON CONFLICT ("bankCode", "year")
          DO UPDATE SET
            "value" = GREATEST(
              "ApplicationSequence"."value",
              EXCLUDED."value" - 1
            ) + 1
          RETURNING "value";
        `;

        const sequence = rows[0]?.value;

        if (!sequence) {
          throw new Error('Unable to generate application number');
        }

        const applicationNumber =
          `${prefix}-${year}-${String(sequence).padStart(6, '0')}`;

        const application = await tx.loanApplication.create({
          data: {
            userId: user.id,
            bankId: bank.id,
            applicationNumber,

            loanType: dto.loanType.trim().toLowerCase(),

            fullName: dto.fullName,
            email: dto.email,
            mobile,
            dob,

            currentAddress: dto.currentAddress,
            permanentAddress: dto.permanentAddress,

            employmentType: dto.employmentType,
            companyName: dto.companyName || null,
            businessName: dto.businessName || null,

            income:
              dto.income !== undefined && dto.income !== ''
                ? Number(dto.income)
                : null,

            turnover:
              dto.turnover !== undefined && dto.turnover !== ''
                ? Number(dto.turnover)
                : null,

            goldWeight:
              dto.goldWeight !== undefined && dto.goldWeight !== ''
                ? Number(dto.goldWeight)
                : null,

            goldType: dto.goldType || null,

            photo: dto.photo || null,
            idProof: dto.idProof || null,
            addressProof: dto.addressProof || null,
            incomeProof: dto.incomeProof || null,

            status: 'pending',
            submittedAt: new Date(),
          },

          include: {
            bank: true,
            user: true,
          },
        });

        return application;
      },
    );

    console.log('LOAN APPLICATION CREATED 👉', {
      id: loanApplication.id,
      applicationNumber: loanApplication.applicationNumber,
      bank: loanApplication.bank.code,
      loanType: loanApplication.loanType,
      status: loanApplication.status,
      submittedAt: loanApplication.submittedAt,
    });

    return loanApplication;
  }
}
