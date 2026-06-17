import { ConflictException, Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class UsersService {
    constructor(private prisma: PrismaService) {}

    async createUser(name: string, email: string) {
        const existingUser = await this.prisma.user.findUnique({
            where: { email },
        });

        if(existingUser) {
            throw new ConflictException('A user with this email already exists.');
        }

        return this.prisma.user.create({
            data: {
                name,
                email,
            },
        });
    }

    async getAllUsers() {
        return this.prisma.user.findMany();

    }
}
