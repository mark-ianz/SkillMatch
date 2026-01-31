export type ContactMessageStatus = 'unread' | 'read' | 'replied' | 'resolved' | 'archived';
export type ContactUserType = 'applicant' | 'company' | 'guest';

export interface ContactMessage {
  message_id: string;
  name: string;
  email: string;
  phone_number: string | null;
  subject: string;
  message: string;
  user_type: ContactUserType;
  user_id: string | null;
  company_id: string | null;
  status: ContactMessageStatus;
  admin_notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface CreateContactMessageInput {
  name: string;
  email: string;
  phone_number?: string;
  subject: string;
  message: string;
  user_type?: ContactUserType;
  user_id?: string;
  company_id?: string;
}

export interface UpdateContactMessageInput {
  status?: ContactMessageStatus;
  admin_notes?: string;
}

export interface ContactMessageFilters {
  status?: ContactMessageStatus | 'all';
  user_type?: ContactUserType | 'all';
}
