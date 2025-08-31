export type Brand = {
  id: string
  user_id: string
  name: string
  company_url?: string
  industry?: string
  additional_context?: string
  status: string
  created_at: string
  updated_at: string
}

export type ContentStrategy = {
  id: string
  brand_id: string
  target_audience?: string
  brand_tone?: string
  key_offers?: string[]
  brand_values?: string[]
  approved: boolean
  created_at: string
  updated_at: string
}

export type ContentAngle = {
  id: string
  brand_id: string
  strategy_id: string
  platform: 'linkedin' | 'twitter' | 'newsletter'
  angle_title: string
  angle_description?: string
  selected: boolean
  created_at: string
  updated_at: string
}

export type ContentIdea = {
  id: string
  brand_id: string
  angle_id: string
  platform: string
  idea_title: string
  idea_description?: string
  content_type?: string
  selected: boolean
  created_at: string
  updated_at: string
}

export type GeneratedContent = {
  id: string
  brand_id: string
  idea_id: string
  platform: string
  content_title?: string
  content_body: string
  content_type?: string
  status: 'draft' | 'approved' | 'published'
  metadata?: any
  created_at: string
  updated_at: string
}

export type AutomationLog = {
  id: string
  brand_id: string
  automation_type: string
  request_data?: any
  response_data?: any
  status: 'pending' | 'success' | 'error'
  error_message?: string
  created_at: string
}

export type UserProfile = {
  id: string
  full_name?: string
  company_name?: string
  created_at: string
  updated_at: string
}