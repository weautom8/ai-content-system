export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      user_profiles: {
        Row: {
          id: string
          full_name: string | null
          company_name: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          full_name?: string | null
          company_name?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          full_name?: string | null
          company_name?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      brands: {
        Row: {
          id: string
          user_id: string
          name: string
          company_url: string | null
          industry: string | null
          additional_context: string | null
          status: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          name: string
          company_url?: string | null
          industry?: string | null
          additional_context?: string | null
          status?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          name?: string
          company_url?: string | null
          industry?: string | null
          additional_context?: string | null
          status?: string
          created_at?: string
          updated_at?: string
        }
      }
      content_strategies: {
        Row: {
          id: string
          brand_id: string
          target_audience: string | null
          brand_tone: string | null
          key_offers: string[] | null
          brand_values: string[] | null
          approved: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          brand_id: string
          target_audience?: string | null
          brand_tone?: string | null
          key_offers?: string[] | null
          brand_values?: string[] | null
          approved?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          brand_id?: string
          target_audience?: string | null
          brand_tone?: string | null
          key_offers?: string[] | null
          brand_values?: string[] | null
          approved?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      content_angles: {
        Row: {
          id: string
          brand_id: string
          strategy_id: string
          platform: 'linkedin' | 'twitter' | 'newsletter'
          angle_title: string
          angle_description: string | null
          selected: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          brand_id: string
          strategy_id: string
          platform: 'linkedin' | 'twitter' | 'newsletter'
          angle_title: string
          angle_description?: string | null
          selected?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          brand_id?: string
          strategy_id?: string
          platform?: 'linkedin' | 'twitter' | 'newsletter'
          angle_title?: string
          angle_description?: string | null
          selected?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      content_ideas: {
        Row: {
          id: string
          brand_id: string
          angle_id: string
          platform: string
          idea_title: string
          idea_description: string | null
          content_type: string | null
          selected: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          brand_id: string
          angle_id: string
          platform: string
          idea_title: string
          idea_description?: string | null
          content_type?: string | null
          selected?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          brand_id?: string
          angle_id?: string
          platform?: string
          idea_title?: string
          idea_description?: string | null
          content_type?: string | null
          selected?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      generated_content: {
        Row: {
          id: string
          brand_id: string
          idea_id: string
          platform: string
          content_title: string | null
          content_body: string
          content_type: string | null
          status: 'draft' | 'approved' | 'published'
          metadata: Json | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          brand_id: string
          idea_id: string
          platform: string
          content_title?: string | null
          content_body: string
          content_type?: string | null
          status?: 'draft' | 'approved' | 'published'
          metadata?: Json | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          brand_id?: string
          idea_id?: string
          platform?: string
          content_title?: string | null
          content_body?: string
          content_type?: string | null
          status?: 'draft' | 'approved' | 'published'
          metadata?: Json | null
          created_at?: string
          updated_at?: string
        }
      }
      automation_logs: {
        Row: {
          id: string
          brand_id: string
          automation_type: string
          request_data: Json | null
          response_data: Json | null
          status: 'pending' | 'success' | 'error'
          error_message: string | null
          created_at: string
        }
        Insert: {
          id?: string
          brand_id: string
          automation_type: string
          request_data?: Json | null
          response_data?: Json | null
          status?: 'pending' | 'success' | 'error'
          error_message?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          brand_id?: string
          automation_type?: string
          request_data?: Json | null
          response_data?: Json | null
          status?: 'pending' | 'success' | 'error'
          error_message?: string | null
          created_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}