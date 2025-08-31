import { createClient } from '@/lib/supabase/server'
import { n8nAutomations } from '@/lib/n8n'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const body = await request.json()
  const { brandId, companyUrl, additionalContext } = body

  if (!brandId || !companyUrl) {
    return NextResponse.json(
      { error: 'Brand ID and company URL are required' },
      { status: 400 }
    )
  }

  // Verify the brand belongs to the user
  const { data: brand, error: brandError } = await supabase
    .from('brands')
    .select('*')
    .eq('id', brandId)
    .eq('user_id', user.id)
    .single()

  if (brandError || !brand) {
    return NextResponse.json({ error: 'Brand not found' }, { status: 404 })
  }

  // Log the automation request
  const { data: log } = await supabase
    .from('automation_logs')
    .insert([
      {
        brand_id: brandId,
        automation_type: 'autofill',
        request_data: { companyUrl, additionalContext },
        status: 'pending',
      },
    ])
    .select()
    .single()

  try {
    // Call N8N webhook
    const response = await n8nAutomations.autofillBrand(
      brandId,
      companyUrl,
      additionalContext
    )

    if (response.success && response.data) {
      // Save strategy to database
      const { data: strategy, error: strategyError } = await supabase
        .from('content_strategies')
        .insert([
          {
            brand_id: brandId,
            target_audience: response.data.targetAudience,
            brand_tone: response.data.brandTone,
            key_offers: response.data.keyOffers,
            brand_values: response.data.brandValues,
          },
        ])
        .select()
        .single()

      if (strategyError) {
        throw new Error('Failed to save strategy: ' + strategyError.message)
      }

      // Update automation log
      if (log) {
        await supabase
          .from('automation_logs')
          .update({
            response_data: response.data,
            status: 'success',
          })
          .eq('id', log.id)
      }

      return NextResponse.json({
        success: true,
        strategy,
      })
    } else {
      throw new Error(response.error || 'N8N automation failed')
    }
  } catch (error) {
    console.error('Autofill error:', error)

    // Update automation log with error
    if (log) {
      await supabase
        .from('automation_logs')
        .update({
          status: 'error',
          error_message: error instanceof Error ? error.message : 'Unknown error',
        })
        .eq('id', log.id)
    }

    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Unknown error occurred' },
      { status: 500 }
    )
  }
}