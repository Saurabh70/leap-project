import { NextRequest, NextResponse } from 'next/server'
import { generateDetailedAnalysis } from '@/domain/ai/analyzer'
import { StudentProfileInput, ProfileAnalysis } from '@/types/analysis'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { profile, analysis } = body

    if (!profile || !analysis) {
      return NextResponse.json(
        { error: 'Profile and analysis are required' },
        { status: 400 }
      )
    }

    const detailedAnalysis = await generateDetailedAnalysis(
      profile as StudentProfileInput,
      analysis as ProfileAnalysis
    )

    return NextResponse.json({
      success: true,
      detailedAnalysis,
    })
  } catch (error) {
    console.error('Error in detailed-analysis route:', error)
    return NextResponse.json(
      {
        error: 'Internal server error',
        message: error instanceof Error ? error.message : 'An unexpected error occurred',
      },
      { status: 500 }
    )
  }
}

