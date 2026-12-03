export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  is_read: boolean;
  createdAt: string;
  submission_id?: string | null;
  notification_status?: 'pending' | 'sent' | 'failed' | 'not_configured';
  notification_error?: string | null;
}
