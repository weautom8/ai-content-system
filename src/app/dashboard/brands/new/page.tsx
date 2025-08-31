'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { ArrowLeft, Globe, Sparkles } from 'lucide-react'
import Link from 'next/link'

export default function NewBrand() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    name: '',
    company_url: '',
    industry: '',
    additional_context: '',
  })
  const [loading, setLoading] = useState(false)
  const [autoFillLoading, setAutoFillLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await fetch('/api/brands', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        const { brand } = await response.json()
        router.push(`/dashboard/brands/${brand.id}`)
      } else {
        const { error } = await response.json()
        alert('Error creating brand: ' + error)
      }
    } catch (error) {
      console.error('Error:', error)
      alert('Error creating brand')
    } finally {
      setLoading(false)
    }
  }

  const handleAutoFill = async () => {
    if (!formData.company_url) {
      alert('Please enter a company URL first')
      return
    }

    setAutoFillLoading(true)

    try {
      // First create the brand
      const brandResponse = await fetch('/api/brands', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (!brandResponse.ok) {
        const { error } = await brandResponse.json()
        throw new Error(error)
      }

      const { brand } = await brandResponse.json()

      // Then trigger autofill
      const autofillResponse = await fetch('/api/n8n/autofill', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          brandId: brand.id,
          companyUrl: formData.company_url,
          additionalContext: formData.additional_context,
        }),
      })

      if (autofillResponse.ok) {
        router.push(`/dashboard/brands/${brand.id}`)
      } else {
        // Even if autofill fails, we can still go to the brand page
        router.push(`/dashboard/brands/${brand.id}`)
      }
    } catch (error) {
      console.error('Error:', error)
      alert('Error with AI autofill: ' + (error instanceof Error ? error.message : 'Unknown error'))
    } finally {
      setAutoFillLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Link href="/dashboard">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Dashboard
              </Button>
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Add New Brand</h1>
              <p className="text-gray-600">
                Create a new brand profile to start generating content
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle>Brand Information</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Brand Name *
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="e.g., Acme Corp"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Company Website
                  </label>
                  <div className="relative">
                    <Globe className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                    <input
                      type="url"
                      className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      value={formData.company_url}
                      onChange={(e) =>
                        setFormData({ ...formData, company_url: e.target.value })
                      }
                      placeholder="https://example.com"
                    />
                  </div>
                  <p className="text-sm text-gray-500 mt-1">
                    We&apos;ll analyze this website to understand your brand better
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Industry
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={formData.industry}
                    onChange={(e) =>
                      setFormData({ ...formData, industry: e.target.value })
                    }
                    placeholder="e.g., Technology, Healthcare, Finance"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Additional Context
                  </label>
                  <textarea
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={formData.additional_context}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        additional_context: e.target.value,
                      })
                    }
                    placeholder="Any additional information about your brand, target audience, or specific goals..."
                  />
                </div>

                <div className="flex gap-4 pt-4">
                  <Button
                    type="button"
                    onClick={handleAutoFill}
                    disabled={autoFillLoading || !formData.name || !formData.company_url}
                    className="flex-1"
                  >
                    <Sparkles className="w-4 h-4 mr-2" />
                    {autoFillLoading ? 'Analyzing Website...' : 'Create & Auto-Fill with AI'}
                  </Button>
                  
                  <Button
                    type="submit"
                    variant="outline"
                    disabled={loading || !formData.name}
                    className="flex-1"
                  >
                    {loading ? 'Creating...' : 'Create Brand'}
                  </Button>
                </div>
              </form>

              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <h3 className="font-medium text-blue-900 mb-2">
                  💡 Pro Tip: Use AI Auto-Fill
                </h3>
                <p className="text-sm text-blue-800">
                  Let our AI analyze your website to automatically generate brand strategy, 
                  tone, target audience, and key offers. This saves you time and ensures 
                  comprehensive brand understanding.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}