/**
 * Domain-layer AI Analysis Logic
 * 
 * TODO: Add retry logic with exponential backoff
 * TODO: Implement caching for similar profiles
 * TODO: Add streaming support for real-time updates
 * TODO: Implement prompt engineering experiments
 */

import OpenAI from 'openai'
import { StudentProfileInput, ProfileAnalysis } from '@/types/analysis'
import { 
  buildProfileAnalysisPrompt, 
  buildDetailedAnalysisPrompt, 
  buildEssayQuestionsPrompt, 
  buildSOPPrompt 
} from './prompts'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export async function analyzeProfile(
  profile: StudentProfileInput
): Promise<ProfileAnalysis> {
  try {
    const prompt = buildProfileAnalysisPrompt(profile)

    const response = await openai.chat.completions.create({
      model: 'gpt-4o', // Using GPT-4o (latest model - GPT-5 not available yet)
      messages: [
        {
          role: 'system',
          content: 'You are an expert college admissions counselor. Always respond with valid JSON only, no markdown formatting.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.7, // TODO: Tune temperature for consistency vs creativity
      response_format: { type: 'json_object' },
    })

    const content = response.choices[0]?.message?.content
    if (!content) {
      throw new Error('No response from OpenAI')
    }

    // Parse and validate the JSON response
    const analysis = JSON.parse(content) as ProfileAnalysis

    // Validate required fields
    if (!analysis.readinessScore || !analysis.shortlist || !analysis.actionPlan) {
      throw new Error('Invalid analysis response structure')
    }

    // Ensure readiness score is within bounds
    analysis.readinessScore = Math.max(0, Math.min(100, analysis.readinessScore))

    return analysis
  } catch (error) {
    console.error('Error analyzing profile:', error)
    
    // TODO: Implement fallback to simpler model or cached responses
    throw new Error(
      error instanceof Error
        ? `Analysis failed: ${error.message}`
        : 'Failed to analyze profile'
    )
  }
}

/**
 * Generate detailed analysis for counselor view
 */
export async function generateDetailedAnalysis(
  profile: StudentProfileInput,
  existingAnalysis: ProfileAnalysis
): Promise<any> {
  try {
    const prompt = buildDetailedAnalysisPrompt(profile, existingAnalysis)

    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        {
          role: 'system',
          content: 'You are an expert college admissions counselor. Always respond with valid JSON only, no markdown formatting.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.7,
      response_format: { type: 'json_object' },
    })

    const content = response.choices[0]?.message?.content
    if (!content) {
      throw new Error('No response from OpenAI')
    }

    return JSON.parse(content)
  } catch (error) {
    console.error('Error generating detailed analysis:', error)
    throw new Error(
      error instanceof Error
        ? `Detailed analysis failed: ${error.message}`
        : 'Failed to generate detailed analysis'
    )
  }
}

/**
 * Generate essay questions with approach and samples
 */
export async function generateEssayQuestions(
  profile: StudentProfileInput,
  existingAnalysis: ProfileAnalysis
): Promise<any> {
  try {
    const prompt = buildEssayQuestionsPrompt(profile, existingAnalysis)

    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        {
          role: 'system',
          content: 'You are an expert college admissions counselor. Always respond with valid JSON only, no markdown formatting.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.8, // Slightly higher for creative essay generation
      response_format: { type: 'json_object' },
    })

    const content = response.choices[0]?.message?.content
    if (!content) {
      throw new Error('No response from OpenAI')
    }

    return JSON.parse(content)
  } catch (error) {
    console.error('Error generating essay questions:', error)
    throw new Error(
      error instanceof Error
        ? `Essay generation failed: ${error.message}`
        : 'Failed to generate essay questions'
    )
  }
}

/**
 * Generate SOP approach and sample
 */
export async function generateSOP(
  profile: StudentProfileInput,
  existingAnalysis: ProfileAnalysis
): Promise<any> {
  try {
    const prompt = buildSOPPrompt(profile, existingAnalysis)

    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        {
          role: 'system',
          content: 'You are an expert graduate school admissions counselor. Always respond with valid JSON only, no markdown formatting.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.7,
      response_format: { type: 'json_object' },
    })

    const content = response.choices[0]?.message?.content
    if (!content) {
      throw new Error('No response from OpenAI')
    }

    return JSON.parse(content)
  } catch (error) {
    console.error('Error generating SOP:', error)
    throw new Error(
      error instanceof Error
        ? `SOP generation failed: ${error.message}`
        : 'Failed to generate SOP'
    )
  }
}

/**
 * TODO: Add function to compare profiles and detect improvements
 * TODO: Add function to generate personalized recommendations
 * TODO: Add function to estimate acceptance probabilities
 */

