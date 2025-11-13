import { NextRequest, NextResponse } from 'next/server'
import { analyzeProfile } from '@/domain/ai/analyzer'
import { studentProfileSchema } from '@/lib/validations/profile'
import { StudentProfileInput } from '@/types/analysis'

/**
 * API Route: /api/analyze-profile
 * 
 * Handles student profile analysis requests:
 * 1. Validates and sanitizes input
 * 2. Calls AI analyzer
 * 3. Returns analysis results (stored in localStorage on client)
 * 
 * TODO: Add rate limiting
 * TODO: Add authentication/authorization
 * TODO: Add request logging and monitoring
 * TODO: Implement caching for duplicate profiles
 */

export async function POST(request: NextRequest) {
  try {
    // Parse and validate request body
    const body = await request.json()
    const validatedData = studentProfileSchema.parse(body)

    // TODO: Add input sanitization for XSS prevention
    // TODO: Add rate limiting per IP/user

    // Transform to StudentProfileInput format
    const profileInput: StudentProfileInput = {
      name: validatedData.name,
      email: validatedData.email,
      phone: validatedData.phone,
      age: validatedData.age,
      linkedinUrl: validatedData.linkedinUrl,
      linkedProfileId: validatedData.linkedProfileId,
      education: validatedData.education,
      workExperience: validatedData.workExperience,
      internships: validatedData.internships,
      extracurriculars: validatedData.extracurriculars,
      courses: validatedData.courses,
      countries: validatedData.countries,
      colleges: validatedData.colleges,
      budget: validatedData.budget,
      goals: validatedData.goals,
    }

    let analysis
    try {
      analysis = await analyzeProfile(profileInput)
    } catch (aiError) {
      console.error('AI analysis error:', aiError)
      // TODO: Implement fallback or retry logic
      return NextResponse.json(
        { error: 'Failed to analyze profile. Please try again.' },
        { status: 500 }
      )
    }

    // Generate unique ID for this evaluation
    const evaluationId = `eval_${Date.now()}_${Math.random().toString(36).substring(2, 11)}`

    // Return analysis results (client will store in localStorage)
    return NextResponse.json({
      success: true,
      evaluationId,
      analysis,
      profile: profileInput, // Include profile data for storage
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error('Error in analyze-profile route:', error)

    // Handle validation errors from Zod
    if (error && typeof error === 'object' && 'issues' in error) {
      const zodError = error as { issues: Array<{ path: string[]; message: string }> }
      const errorMessages = zodError.issues.map(issue => {
        const field = issue.path.join('.')
        return `${field}: ${issue.message}`
      }).join(', ')
      
      return NextResponse.json(
        { 
          error: 'Validation failed',
          message: errorMessages,
          details: zodError.issues
        },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { 
        error: 'Internal server error',
        message: error instanceof Error ? error.message : 'An unexpected error occurred'
      },
      { status: 500 }
    )
  }
}

