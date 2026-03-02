/** ISO 8601 date string */
export type ISODateString = string;

/** Supported locales */
export type Locale = 'id' | 'en';

/** Generic paginated response */
export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

/** Generic API response wrapper */
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}
