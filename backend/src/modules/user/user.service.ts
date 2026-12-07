
import {
  ConflictException,
  Injectable,
} from '@nestjs/common';

import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class UserService {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  async createOrFindUser(data: {
    name: string;
    email: string;
    mobile: string;
    currentAddress: string;
    permanentAddress: string;
  }) {
    const email = data.email.trim().toLowerCase();
    const mobile = data.mobile.trim();

    if (!email || !mobile) {
      throw new ConflictException({
        message: 'Email and mobile number are required.',
        fieldErrors: {
          ...(!email ? { email: 'Email is required.' } : {}),
          ...(!mobile ? { mobile: 'Mobile number is required.' } : {}),
        },
      });
    }

    // Check email and mobile independently.
    const [userByEmail, userByMobile] = await Promise.all([
      this.prisma.user.findUnique({
        where: { email },
      }),
      this.prisma.user.findUnique({
        where: { mobile },
      }),
    ]);

    // Both identifiers belong to the same existing customer.
    if (
      userByEmail &&
      userByMobile &&
      userByEmail.id === userByMobile.id
    ) {
      return userByMobile;
    }

    // Email and mobile belong to different customers.
    if (
      userByEmail &&
      userByMobile &&
      userByEmail.id !== userByMobile.id
    ) {
      throw new ConflictException({
        message: 'Email and mobile number are already registered to different accounts.',
        fieldErrors: {
          email: 'This email is already registered with another mobile number.',
          mobile: 'This mobile number is already registered with another email.',
        },
      });
    }

    // Email already belongs to another customer.
    if (userByEmail) {
      throw new ConflictException({
        message: 'Email is already registered.',
        fieldErrors: {
          email: 'This email is already registered. Please use another email.',
        },
      });
    }

    // Mobile already belongs to another customer.
    if (userByMobile) {
      throw new ConflictException({
        message: 'Mobile number is already registered.',
        fieldErrors: {
          mobile: 'This mobile number is already registered.',
        },
      });
    }

    // Create a new customer.
    try {
      return await this.prisma.user.create({
        data: {
          name: data.name.trim(),
          email,
          mobile,
          currentAddress: data.currentAddress.trim(),
          permanentAddress: data.permanentAddress.trim(),
        },
      });
    } catch (error: unknown) {
      // Handle simultaneous requests that attempt to create
      // the same email or mobile number.
      if (
        typeof error === 'object' &&
        error !== null &&
        'code' in error &&
        error.code === 'P2002'
      ) {
        const target =
          'meta' in error &&
          typeof error.meta === 'object' &&
          error.meta !== null &&
          'target' in error.meta
            ? error.meta.target
            : undefined;

        const targetText = Array.isArray(target)
          ? target.join(', ')
          : String(target ?? '');

        const fieldErrors: Record<string, string> = {};

        if (targetText.includes('email')) {
          fieldErrors.email =
            'This email is already registered. Please use another email.';
        }

        if (targetText.includes('mobile')) {
          fieldErrors.mobile =
            'This mobile number is already registered.';
        }

        throw new ConflictException({
          message: 'Customer information is already registered.',
          fieldErrors,
        });
      }

      throw error;
    }
  }
}
