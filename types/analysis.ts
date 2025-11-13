/**
 * Types for AI-generated analysis results
 */

export interface ProfileAnalysis {
  competitiveness: string
  strengths: string[]
  weaknesses: string[]
  risks: string[]
  eligibilityInsights: string[]
  shortlist: {
    safe: string[]
    fit: string[]
    ambitious: string[]
  }
  readinessScore: number
  actionPlan: {
    priority: 'high' | 'medium' | 'low'
    title: string
    description: string
    timeline: string
  }[]
}

export interface StudentProfileInput {
  // Basic info
  name?: string
  email?: string
  phone?: string
  age?: number
  linkedinUrl?: string
  linkedProfileId?: string
  
  // Education
  education?: Array<{
    degreeType?: string
    scoringMechanism?: string
    score?: number
    startYear?: number
    endYear?: number
    standardExam?: string
    standardExamScore?: number
    standardExamYear?: number
    languageExam?: string
    languageExamScore?: number
    languageExamYear?: number
  }>
  
  // Work experience
  workExperience?: Array<{
    startYear?: number
    endYear?: number
    roleDescription?: string
  }>
  internships?: Array<{
    startYear?: number
    endYear?: number
    roleDescription?: string
  }>
  extracurriculars?: Array<{
    startYear?: number
    endYear?: number
    title?: string
    description?: string
  }>
  
  // Target
  courses?: string[]
  countries?: string[]
  colleges?: string[]
  budget?: number
  goals?: string[]
}

