/**
 * Zod validation schemas for student profile input
 * All fields are mandatory
 */

import { z } from 'zod'

// Education entry schema
export const educationEntrySchema = z.object({
  degreeType: z.string().min(1, 'Degree type is required'),
  scoringMechanism: z.string().min(1, 'Scoring mechanism is required'),
  score: z.preprocess(
    (val) => {
      if (val === '' || val === null || val === undefined) return undefined
      const num = Number(val)
      return isNaN(num) ? undefined : num
    },
    z.number({ required_error: 'Score is required', invalid_type_error: 'Score must be a number' }).min(0, 'Score must be positive')
  ),
  startYear: z.preprocess(
    (val) => {
      if (val === '' || val === null || val === undefined) return undefined
      const num = Number(val)
      return isNaN(num) ? undefined : num
    },
    z.number({ required_error: 'Start year is required', invalid_type_error: 'Start year must be a number' }).min(1900).max(2100)
  ),
  endYear: z.preprocess(
    (val) => {
      if (val === '' || val === null || val === undefined) return undefined
      const num = Number(val)
      return isNaN(num) ? undefined : num
    },
    z.number({ required_error: 'End year is required', invalid_type_error: 'End year must be a number' }).min(1900).max(2100)
  ),
  standardExam: z.string().optional(),
  standardExamScore: z.preprocess(
    (val) => {
      if (val === '' || val === null || val === undefined) return undefined
      const num = Number(val)
      return isNaN(num) ? undefined : num
    },
    z.number().optional()
  ),
  standardExamYear: z.preprocess(
    (val) => {
      if (val === '' || val === null || val === undefined) return undefined
      const num = Number(val)
      return isNaN(num) ? undefined : num
    },
    z.number().optional()
  ),
  languageExam: z.string().optional(),
  languageExamScore: z.preprocess(
    (val) => {
      if (val === '' || val === null || val === undefined) return undefined
      const num = Number(val)
      return isNaN(num) ? undefined : num
    },
    z.number().optional()
  ),
  languageExamYear: z.preprocess(
    (val) => {
      if (val === '' || val === null || val === undefined) return undefined
      const num = Number(val)
      return isNaN(num) ? undefined : num
    },
    z.number().optional()
  ),
})

// Work experience entry schema
export const workExperienceEntrySchema = z.object({
  startYear: z.preprocess(
    (val) => {
      if (val === '' || val === null || val === undefined) return undefined
      const num = Number(val)
      return isNaN(num) ? undefined : num
    },
    z.number({ required_error: 'Start year is required', invalid_type_error: 'Start year must be a number' }).min(1900).max(2100)
  ),
  endYear: z.preprocess(
    (val) => {
      if (val === '' || val === null || val === undefined) return undefined
      const num = Number(val)
      return isNaN(num) ? undefined : num
    },
    z.number({ required_error: 'End year is required', invalid_type_error: 'End year must be a number' }).min(1900).max(2100)
  ),
  roleDescription: z.string().min(10, 'Role description must be at least 10 characters'),
})

// Internship entry schema
export const internshipEntrySchema = z.object({
  startYear: z.preprocess(
    (val) => {
      if (val === '' || val === null || val === undefined) return undefined
      const num = Number(val)
      return isNaN(num) ? undefined : num
    },
    z.number({ required_error: 'Start year is required', invalid_type_error: 'Start year must be a number' }).min(1900).max(2100)
  ),
  endYear: z.preprocess(
    (val) => {
      if (val === '' || val === null || val === undefined) return undefined
      const num = Number(val)
      return isNaN(num) ? undefined : num
    },
    z.number({ required_error: 'End year is required', invalid_type_error: 'End year must be a number' }).min(1900).max(2100)
  ),
  roleDescription: z.string().min(10, 'Role description must be at least 10 characters'),
})

// Extracurricular entry schema
export const extracurricularEntrySchema = z.object({
  startYear: z.preprocess(
    (val) => {
      if (val === '' || val === null || val === undefined) return undefined
      const num = Number(val)
      return isNaN(num) ? undefined : num
    },
    z.number({ required_error: 'Start year is required', invalid_type_error: 'Start year must be a number' }).min(1900).max(2100)
  ),
  endYear: z.preprocess(
    (val) => {
      if (val === '' || val === null || val === undefined) return undefined
      const num = Number(val)
      return isNaN(num) ? undefined : num
    },
    z.number({ required_error: 'End year is required', invalid_type_error: 'End year must be a number' }).min(1900).max(2100)
  ),
  title: z.string().min(1, 'Title is required'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
})

// Goal point schema
export const goalPointSchema = z.string().min(10, 'Each goal point must be at least 10 characters')

export const studentProfileSchema = z.object({
  // Step 1: Basic Info (all mandatory)
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email format'),
  phone: z.string().min(10, 'Phone number must be at least 10 digits'),
  age: z.preprocess(
    (val) => {
      if (val === '' || val === null || val === undefined) return undefined
      const num = Number(val)
      return isNaN(num) ? undefined : num
    },
    z.number({ required_error: 'Age is required', invalid_type_error: 'Age must be a number' }).min(13, 'Age must be at least 13').max(100, 'Age must be less than 100')
  ),
  linkedinUrl: z.string().url('Invalid LinkedIn URL format').min(1, 'LinkedIn URL is required'),
  linkedProfileId: z.string().min(1, 'Linked profile ID is required'),

  // Step 2: Past Education (mandatory, at least one entry)
  education: z.array(educationEntrySchema).min(1, 'At least one education entry is required'),

  // Step 3: Work Experience (mandatory, at least one entry for each)
  workExperience: z.array(workExperienceEntrySchema).min(1, 'At least one work experience entry is required'),
  internships: z.array(internshipEntrySchema).min(1, 'At least one internship entry is required'),
  extracurriculars: z.array(extracurricularEntrySchema).min(1, 'At least one extracurricular activity is required'),

  // Step 4: Target (all mandatory)
  courses: z.array(z.string().min(1)).min(1, 'At least one target course is required'),
  countries: z.array(z.string().min(1)).min(1, 'At least one target country is required'),
  colleges: z.array(z.string().min(1)).min(1, 'At least one target college is required'),
  budget: z.preprocess(
    (val) => {
      if (val === '' || val === null || val === undefined) return undefined
      const num = Number(val)
      return isNaN(num) ? undefined : num
    },
    z.number({ required_error: 'Budget is required', invalid_type_error: 'Budget must be a number' }).min(0, 'Budget must be positive')
  ),
  goals: z.array(goalPointSchema).length(5, 'All 5 goal points are required'),
})

export type StudentProfileFormData = z.infer<typeof studentProfileSchema>
export type EducationEntry = z.infer<typeof educationEntrySchema>
export type WorkExperienceEntry = z.infer<typeof workExperienceEntrySchema>
export type InternshipEntry = z.infer<typeof internshipEntrySchema>
export type ExtracurricularEntry = z.infer<typeof extracurricularEntrySchema>
