import type { Locale } from './common';
import type { InquiryStatus } from './models';

// ─── Auth ─────────────────────────────────────────────────────────────────────

export interface LoginDto {
  email: string;
  password: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

// ─── Product ──────────────────────────────────────────────────────────────────

export interface CreateProductDto {
  slug: string;
  nameId: string;
  nameEn: string;
  descriptionId: string;
  descriptionEn: string;
  image: string;
  category: string;
  tokopediaUrl?: string;
  shopeeUrl?: string;
  isActive?: boolean;
}

export type UpdateProductDto = Partial<CreateProductDto>;

export interface ProductQueryDto {
  page?: number;
  limit?: number;
  category?: string;
  locale?: Locale;
  isActive?: boolean;
}

// ─── Article ──────────────────────────────────────────────────────────────────

export interface CreateArticleDto {
  slug: string;
  titleId: string;
  titleEn: string;
  contentId: string;
  contentEn: string;
  excerptId?: string;
  excerptEn?: string;
  thumbnail?: string;
  isPublished?: boolean;
  publishedAt?: string;
}

export type UpdateArticleDto = Partial<CreateArticleDto>;

export interface ArticleQueryDto {
  page?: number;
  limit?: number;
  locale?: Locale;
  isPublished?: boolean;
}

// ─── Certification ────────────────────────────────────────────────────────────

export interface CreateCertificationDto {
  nameId: string;
  nameEn: string;
  issuedBy: string;
  issuedDate: string;
  expiryDate?: string;
  image?: string;
  isActive?: boolean;
}

export type UpdateCertificationDto = Partial<CreateCertificationDto>;

// ─── Inquiry ──────────────────────────────────────────────────────────────────

export interface CreateInquiryDto {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}

export interface UpdateInquiryStatusDto {
  status: InquiryStatus;
}

export interface InquiryQueryDto {
  page?: number;
  limit?: number;
  status?: InquiryStatus;
}
