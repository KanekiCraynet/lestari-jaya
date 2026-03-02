import type { ISODateString } from './common';

// ─── User / Auth ─────────────────────────────────────────────────────────────

export type UserRole = 'ADMIN' | 'SUPER_ADMIN';

export interface User {
  id: string;
  email: string;
  role: UserRole;
  createdAt: ISODateString;
  updatedAt: ISODateString;
}

// ─── Product ──────────────────────────────────────────────────────────────────

export interface Product {
  id: string;
  slug: string;
  nameId: string;
  nameEn: string;
  descriptionId: string;
  descriptionEn: string;
  image: string;
  category: string;
  tokopediaUrl: string | null;
  shopeeUrl: string | null;
  isActive: boolean;
  createdAt: ISODateString;
  updatedAt: ISODateString;
}

export type ProductListItem = Pick<
  Product,
  'id' | 'slug' | 'nameId' | 'nameEn' | 'image' | 'category' | 'isActive'
>;

// ─── Article / Blog ───────────────────────────────────────────────────────────

export interface Article {
  id: string;
  slug: string;
  titleId: string;
  titleEn: string;
  contentId: string;
  contentEn: string;
  excerptId: string | null;
  excerptEn: string | null;
  thumbnail: string | null;
  isPublished: boolean;
  publishedAt: ISODateString | null;
  createdAt: ISODateString;
  updatedAt: ISODateString;
}

export type ArticleListItem = Pick<
  Article,
  'id' | 'slug' | 'titleId' | 'titleEn' | 'thumbnail' | 'isPublished' | 'publishedAt'
>;

// ─── Certification ────────────────────────────────────────────────────────────

export interface Certification {
  id: string;
  nameId: string;
  nameEn: string;
  issuedBy: string;
  issuedDate: ISODateString;
  expiryDate: ISODateString | null;
  image: string | null;
  isActive: boolean;
  createdAt: ISODateString;
  updatedAt: ISODateString;
}

// ─── Inquiry ──────────────────────────────────────────────────────────────────

export type InquiryStatus = 'UNREAD' | 'READ' | 'REPLIED' | 'CLOSED';

export interface Inquiry {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  subject: string;
  message: string;
  status: InquiryStatus;
  createdAt: ISODateString;
  updatedAt: ISODateString;
}
