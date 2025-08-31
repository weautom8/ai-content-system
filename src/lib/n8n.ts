import axios from 'axios'

const N8N_WEBHOOK_URL = process.env.N8N_WEBHOOK_URL!
const N8N_API_KEY = process.env.N8N_API_KEY!

export interface N8NRequest {
  automationType: 'autofill' | 'generateAngles' | 'generateIdeas' | 'generateContent'
  brandId: string
  data: any
  apiKey?: string
}

export interface N8NResponse {
  success: boolean
  data?: any
  error?: string
}

export async function callN8NWebhook(request: Omit<N8NRequest, 'apiKey'>): Promise<N8NResponse> {
  try {
    const response = await axios.post<N8NResponse>(N8N_WEBHOOK_URL, {
      ...request,
      apiKey: N8N_API_KEY,
    }, {
      headers: {
        'Content-Type': 'application/json',
      },
      timeout: 30000, // 30 seconds timeout
    })

    return response.data
  } catch (error) {
    console.error('N8N webhook error:', error)
    
    if (axios.isAxiosError(error)) {
      return {
        success: false,
        error: error.response?.data?.message || error.message
      }
    }

    return {
      success: false,
      error: 'Unknown error occurred'
    }
  }
}

// Specific N8N automation functions
export const n8nAutomations = {
  async autofillBrand(brandId: string, companyUrl: string, additionalContext?: string) {
    return callN8NWebhook({
      automationType: 'autofill',
      brandId,
      data: {
        companyUrl,
        additionalContext,
      }
    })
  },

  async generateAngles(brandId: string, strategy: any, platforms: string[]) {
    return callN8NWebhook({
      automationType: 'generateAngles',
      brandId,
      data: {
        strategy,
        platforms,
      }
    })
  },

  async generateIdeas(brandId: string, selectedAngles: any[], ideaCount: number = 10) {
    return callN8NWebhook({
      automationType: 'generateIdeas',
      brandId,
      data: {
        selectedAngles,
        ideaCount,
      }
    })
  },

  async generateContent(brandId: string, selectedIdeas: any[]) {
    return callN8NWebhook({
      automationType: 'generateContent',
      brandId,
      data: {
        selectedIdeas,
      }
    })
  }
}