export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type EmberStatus = "draft" | "sealed" | "unlocked" | "reflected";
export type MessageRole = "user" | "assistant";

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          email: string | null;
          full_name: string | null;
          created_at: string;
        };
        Insert: {
          id: string;
          email?: string | null;
          full_name?: string | null;
          created_at?: string;
        };
        Update: {
          email?: string | null;
          full_name?: string | null;
        };
      };
      embers: {
        Row: {
          id: string;
          user_id: string;
          title: string | null;
          status: EmberStatus;
          unlock_at: string | null;
          sealed_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          title?: string | null;
          status?: EmberStatus;
          unlock_at?: string | null;
          sealed_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          title?: string | null;
          status?: EmberStatus;
          unlock_at?: string | null;
          sealed_at?: string | null;
          updated_at?: string;
        };
      };
      ember_messages: {
        Row: {
          id: string;
          ember_id: string;
          role: MessageRole;
          content: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          ember_id: string;
          role: MessageRole;
          content: string;
          created_at?: string;
        };
        Update: {
          content?: string;
        };
      };
      ember_letters: {
        Row: {
          id: string;
          ember_id: string;
          content: string;
          tone: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          ember_id: string;
          content: string;
          tone?: string | null;
          created_at?: string;
        };
        Update: {
          content?: string;
          tone?: string | null;
        };
      };
      ember_reflections: {
        Row: {
          id: string;
          ember_id: string;
          user_reflection: string;
          ai_reflection: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          ember_id: string;
          user_reflection: string;
          ai_reflection?: string | null;
          created_at?: string;
        };
        Update: {
          user_reflection?: string;
          ai_reflection?: string | null;
        };
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
