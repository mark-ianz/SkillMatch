import { db } from "@/lib/db";
import { ResultSetHeader, RowDataPacket } from "mysql2";
import { nanoid } from "nanoid";
import {
  ContactMessage,
  ContactMessageStatus,
  ContactUserType,
  CreateContactMessageInput,
  UpdateContactMessageInput,
} from "@/types/contact.types";

export const ContactServices = {
  /**
   * Create a new contact message
   */
  createMessage: async (
    input: CreateContactMessageInput
  ): Promise<ContactMessage> => {
    const message_id = nanoid();

    await db.query<ResultSetHeader>(
      `INSERT INTO contact_messages 
        (message_id, name, email, phone_number, subject, message, user_type, user_id, company_id) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        message_id,
        input.name,
        input.email,
        input.phone_number || null,
        input.subject,
        input.message,
        input.user_type || "guest",
        input.user_id || null,
        input.company_id || null,
      ]
    );

    const [rows] = await db.query<(RowDataPacket & ContactMessage)[]>(
      `SELECT * FROM contact_messages WHERE message_id = ?`,
      [message_id]
    );

    return rows[0];
  },

  /**
   * Get all contact messages (for admin)
   */
  getAllMessages: async (filters?: {
    status?: ContactMessageStatus | "all";
    user_type?: ContactUserType | "all";
  }): Promise<ContactMessage[]> => {
    let query = `SELECT * FROM contact_messages WHERE 1=1`;
    const params: string[] = [];

    // Status filter
    if (filters?.status && filters.status !== "all") {
      query += ` AND status = ?`;
      params.push(filters.status);
    }

    // User type filter
    if (filters?.user_type && filters.user_type !== "all") {
      query += ` AND user_type = ?`;
      params.push(filters.user_type);
    }

    query += ` ORDER BY created_at DESC`;

    const [rows] = await db.query<(RowDataPacket & ContactMessage)[]>(
      query,
      params
    );

    return rows;
  },

  /**
   * Get a single contact message by ID
   */
  getMessageById: async (message_id: string): Promise<ContactMessage | null> => {
    const [rows] = await db.query<(RowDataPacket & ContactMessage)[]>(
      `SELECT * FROM contact_messages WHERE message_id = ?`,
      [message_id]
    );

    return rows[0] || null;
  },

  /**
   * Update contact message status or admin notes
   */
  updateMessage: async (
    message_id: string,
    input: UpdateContactMessageInput
  ): Promise<ContactMessage | null> => {
    const updates: string[] = [];
    const params: (string | null)[] = [];

    if (input.status) {
      updates.push(`status = ?`);
      params.push(input.status);
    }

    if (input.admin_notes !== undefined) {
      updates.push(`admin_notes = ?`);
      params.push(input.admin_notes);
    }

    if (updates.length === 0) {
      return ContactServices.getMessageById(message_id);
    }

    updates.push(`updated_at = NOW()`);
    params.push(message_id);

    await db.query<ResultSetHeader>(
      `UPDATE contact_messages SET ${updates.join(", ")} WHERE message_id = ?`,
      params
    );

    return ContactServices.getMessageById(message_id);
  },

  /**
   * Delete a contact message
   */
  deleteMessage: async (message_id: string): Promise<boolean> => {
    const [result] = await db.query<ResultSetHeader>(
      `DELETE FROM contact_messages WHERE message_id = ?`,
      [message_id]
    );

    return result.affectedRows > 0;
  },

  /**
   * Get unread message count (for admin badge)
   */
  getUnreadCount: async (): Promise<number> => {
    const [rows] = await db.query<(RowDataPacket & { count: number })[]>(
      `SELECT COUNT(*) as count FROM contact_messages WHERE status = 'unread'`
    );

    return rows[0]?.count || 0;
  },

  /**
   * Mark message as read
   */
  markAsRead: async (message_id: string): Promise<void> => {
    await db.query<ResultSetHeader>(
      `UPDATE contact_messages SET status = 'read', updated_at = NOW() WHERE message_id = ? AND status = 'unread'`,
      [message_id]
    );
  },
};
