import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ThrottlerModule } from '@nestjs/throttler';

import { AuthModule } from './auth/auth.module';
import { ArticlesModule } from './articles/articles.module';
import { CertificationsModule } from './certifications/certifications.module';
import { EmailModule } from './email/email.module';
import { InquiriesModule } from './inquiries/inquiries.module';
import { PrismaModule } from './prisma/prisma.module';
import { ProductsModule } from './products/products.module';
import { UploadsModule } from './uploads/uploads.module';

@Module({
  imports: [
    // ── Config ───────────────────────────────────────────────────────────────
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),

    // ── Rate Limiting ────────────────────────────────────────────────────────
    ThrottlerModule.forRoot([
      { name: 'short', ttl: 1000, limit: 10 },
      { name: 'long', ttl: 60000, limit: 100 },
    ]),

    // ── Feature Modules ──────────────────────────────────────────────────────
    PrismaModule,
    AuthModule,
    ProductsModule,
    ArticlesModule,
    CertificationsModule,
    InquiriesModule,
    UploadsModule,
    EmailModule,
  ],
})
export class AppModule {}
