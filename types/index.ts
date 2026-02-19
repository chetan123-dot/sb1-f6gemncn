export type UserRole = 'user' | 'admin';
export type PlanType = 'free' | 'starter' | 'pro' | 'enterprise';
export type EbookStatus = 'draft' | 'processing' | 'completed' | 'failed';
export type TemplateStyle = 'professional' | 'creative' | 'minimal' | 'bold';

export interface User {
  id: string;
  email: string;
  name: string;
  avatar_url?: string;
  plan: PlanType;
  role: UserRole;
  subscription_id?: string;
  subscription_status?: string;
  created_at: string;
  updated_at: string;
}

export interface Ebook {
  id: string;
  user_id: string;
  title: string;
  description?: string;
  source_file_url: string;
  source_file_name: string;
  source_file_size: number;
  source_file_type: string;
  content: string;
  metadata: EbookMetadata;
  template_style: TemplateStyle;
  status: EbookStatus;
  output_url?: string;
  error_message?: string;
  word_count: number;
  estimated_read_time: number;
  cover_image_url?: string;
  published: boolean;
  view_count: number;
  created_at: string;
  updated_at: string;
}

export interface EbookMetadata {
  title: string;
  author: string;
  description: string;
  keywords: string[];
  category: string;
  language: string;
  thumbnail?: string;
}

export interface UploadedFile {
  id: string;
  user_id: string;
  file_name: string;
  file_size: number;
  file_type: string;
  storage_path: string;
  extracted_text: string;
  created_at: string;
}

export interface ProcessingJob {
  id: string;
  ebook_id: string;
  user_id: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  progress: number;
  started_at?: string;
  completed_at?: string;
  error?: string;
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}

export interface StripeCustomer {
  id: string;
  user_id: string;
  stripe_customer_id: string;
  plan: PlanType;
  subscription_id?: string;
  subscription_status?: string;
  current_period_start?: string;
  current_period_end?: string;
  created_at: string;
  updated_at: string;
}

export interface Template {
  id: string;
  name: string;
  style: TemplateStyle;
  preview_url: string;
  description: string;
  is_premium: boolean;
  created_at: string;
}

export interface ActivityLog {
  id: string;
  user_id: string;
  action: string;
  resource_type: string;
  resource_id?: string;
  metadata?: Record<string, any>;
  created_at: string;
}

export interface StorageQuota {
  user_id: string;
  plan: PlanType;
  total_quota: number;
  used_space: number;
  ebook_limit: number;
  ebook_count: number;
}

export interface NotificationPreference {
  user_id: string;
  email_on_completion: boolean;
  email_on_error: boolean;
  email_newsletter: boolean;
  email_updates: boolean;
  created_at: string;
  updated_at: string;
}

export interface ErrorLog {
  id: string;
  user_id?: string;
  error_type: string;
  error_message: string;
  stack_trace?: string;
  context?: Record<string, any>;
  created_at: string;
}

export interface GenerationConfig {
  title: string;
  description?: string;
  style: TemplateStyle;
  tone: 'professional' | 'casual' | 'creative' | 'academic';
  targetAudience?: string;
  chapterDivision?: boolean;
  includeTOC?: boolean;
  includeIndex?: boolean;
}
