'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useForm, useFieldArray } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { 
  studentProfileSchema, 
  type StudentProfileFormData,
  type EducationEntry,
  type WorkExperienceEntry,
  type InternshipEntry,
  type ExtracurricularEntry
} from '@/lib/validations/profile'

const DEGREE_TYPES = ['Postgrad', 'Undergrad', 'Class 12th', 'Class 10th', 'Certification']
const SCORING_MECHANISMS = ['GPA - 4', 'CGPA - 10', 'Percentage - 100%']
const STANDARD_EXAMS = ['SAT', 'ACT', 'GRE', 'GMAT', 'GATE', 'CAT', 'XAT', 'Other']
const LANGUAGE_EXAMS = ['TOEFL', 'IELTS', 'PTE', 'Duolingo', 'Other']
const COMMON_COUNTRIES = ['United States', 'United Kingdom', 'Canada', 'Australia', 'Germany', 'France', 'Netherlands', 'Singapore', 'India']
const COMMON_COURSES = ['Computer Science', 'Business Administration', 'Engineering', 'Medicine', 'Law', 'Arts', 'Science', 'Other']

export default function OnboardPage() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
    control,
    trigger,
  } = useForm<StudentProfileFormData>({
    resolver: zodResolver(studentProfileSchema),
    mode: 'onChange',
    defaultValues: {
      education: [{
        degreeType: '',
        scoringMechanism: '',
      }],
      workExperience: [{
        roleDescription: '',
      }],
      internships: [{
        roleDescription: '',
      }],
      extracurriculars: [{
        title: '',
        description: '',
      }],
      courses: [],
      countries: [],
      colleges: [],
      goals: ['', '', '', '', ''],
    },
  })

  const { fields: educationFields, append: appendEducation, remove: removeEducation } = useFieldArray({
    control,
    name: 'education',
  })

  const { fields: workExpFields, append: appendWorkExp, remove: removeWorkExp } = useFieldArray({
    control,
    name: 'workExperience',
  })

  const { fields: internshipFields, append: appendInternship, remove: removeInternship } = useFieldArray({
    control,
    name: 'internships',
  })

  const { fields: extracurricularFields, append: appendExtracurricular, remove: removeExtracurricular } = useFieldArray({
    control,
    name: 'extracurriculars',
  })

  const watchedCourses = watch('courses') || []
  const watchedCountries = watch('countries') || []
  const watchedColleges = watch('colleges') || []
  const watchedGoals = watch('goals') || ['', '', '', '', '']

  const onSubmit = async (data: StudentProfileFormData) => {
    console.log('Form submitted with data:', data)
    setIsSubmitting(true)
    try {
      const response = await fetch('/api/analyze-profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      const responseData = await response.json()

      if (!response.ok) {
        console.error('API Error:', responseData)
        throw new Error(responseData.error || responseData.message || 'Analysis failed')
      }

      console.log('Analysis result:', responseData)
      
      const evaluationData = {
        id: responseData.evaluationId,
        analysis: responseData.analysis,
        profile: responseData.profile,
        timestamp: responseData.timestamp,
      }
      
      localStorage.setItem(`evaluation_${responseData.evaluationId}`, JSON.stringify(evaluationData))
      
      const existingIds = JSON.parse(localStorage.getItem('evaluationIds') || '[]')
      if (!existingIds.includes(responseData.evaluationId)) {
        existingIds.push(responseData.evaluationId)
        localStorage.setItem('evaluationIds', JSON.stringify(existingIds))
      }
      
      localStorage.setItem('currentEvaluationId', responseData.evaluationId)
      
      router.push(`/results?evaluationId=${responseData.evaluationId}`)
    } catch (error) {
      console.error('Error submitting form:', error)
      const errorMessage = error instanceof Error ? error.message : 'Failed to analyze profile. Please try again.'
      alert(`Error: ${errorMessage}`)
    } finally {
      setIsSubmitting(false)
    }
  }

  const nextStep = async () => {
    let fieldsToValidate: (keyof StudentProfileFormData)[] = []
    
    switch (currentStep) {
      case 1:
        fieldsToValidate = ['name', 'email', 'phone', 'age', 'linkedinUrl', 'linkedProfileId']
        break
      case 2:
        fieldsToValidate = ['education']
        break
      case 3:
        fieldsToValidate = ['workExperience', 'internships', 'extracurriculars']
        break
      case 4:
        fieldsToValidate = ['courses', 'countries', 'colleges', 'budget', 'goals']
        break
    }

    const isValid = await trigger(fieldsToValidate as any)
    if (isValid) {
      setCurrentStep(prev => Math.min(prev + 1, 4))
    }
  }

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1))
  }

  const toggleArrayItem = (field: 'courses' | 'countries' | 'colleges', value: string) => {
    const current = watch(field) || []
    if (current.includes(value)) {
      setValue(field, current.filter((item) => item !== value))
    } else {
      setValue(field, [...current, value])
    }
  }

  const totalSteps = 4

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 py-12">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-8 border border-slate-200/50">
          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-slate-600">Step {currentStep} of {totalSteps}</span>
              <span className="text-sm text-slate-500">{Math.round((currentStep / totalSteps) * 100)}%</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
              <div
                className="bg-gradient-to-r from-blue-500 to-indigo-600 h-2 rounded-full transition-all duration-1000 ease-out"
                style={{ width: `${(currentStep / totalSteps) * 100}%` }}
              />
            </div>
          </div>

          <form onSubmit={handleSubmit(onSubmit, (errors) => {
            console.log('Form validation errors:', errors)
          })} className="space-y-6">
            
            {/* Step 1: Basic Information */}
            {currentStep === 1 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                <div>
                  <h2 className="text-2xl font-semibold text-slate-900 mb-2">Basic Information</h2>
                  <p className="text-slate-600 mb-6">Tell us a bit about yourself</p>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Name *</label>
                    <input
                      type="text"
                      {...register('name')}
                      placeholder="Enter your name"
                      className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white text-slate-900"
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Email *</label>
                    <input
                      type="email"
                      {...register('email')}
                      placeholder="your.email@example.com"
                      className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white text-slate-900"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Phone Number *</label>
                    <input
                      type="tel"
                      {...register('phone')}
                      placeholder="+1 234 567 8900"
                      className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white text-slate-900"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-red-500">{errors.phone.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Age *</label>
                    <input
                      type="number"
                      min="13"
                      max="100"
                      {...register('age', { valueAsNumber: true })}
                      placeholder="Enter your age"
                      className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white text-slate-900"
                    />
                    {errors.age && (
                      <p className="mt-1 text-xs text-red-500">{errors.age.message}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">LinkedIn Profile URL *</label>
                  <input
                    type="url"
                    {...register('linkedinUrl')}
                    placeholder="https://linkedin.com/in/yourprofile"
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white text-slate-900"
                  />
                  {errors.linkedinUrl && (
                    <p className="mt-1 text-xs text-red-500">{errors.linkedinUrl.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Linked Profile ID *</label>
                  <input
                    type="text"
                    {...register('linkedProfileId')}
                    placeholder="Enter linked profile ID"
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white text-slate-900"
                  />
                  {errors.linkedProfileId && (
                    <p className="mt-1 text-xs text-red-500">{errors.linkedProfileId.message}</p>
                  )}
                </div>
              </div>
            )}

            {/* Step 2: Past Education */}
            {currentStep === 2 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                <div>
                  <h2 className="text-2xl font-semibold text-slate-900 mb-2">Past Education</h2>
                  <p className="text-slate-600 mb-6">Add your educational qualifications</p>
                  {errors.education && typeof errors.education === 'object' && 'message' in errors.education && (
                    <p className="mb-4 text-sm text-red-500">{errors.education.message}</p>
                  )}
                </div>

                {educationFields.map((field, index) => (
                  <div key={field.id} className="p-6 border border-slate-200 rounded-xl bg-slate-50/50 space-y-4">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="font-semibold text-slate-900">Education Entry {index + 1}</h3>
                      {educationFields.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeEducation(index)}
                          className="text-red-500 hover:text-red-700 text-sm"
                        >
                          Remove
                        </button>
                      )}
                      {educationFields.length === 1 && (
                        <span className="text-xs text-slate-500">At least one entry required</span>
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Degree Type *</label>
                        <select
                          {...register(`education.${index}.degreeType`)}
                          className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 bg-white text-slate-900"
                        >
                          <option value="">Select degree type</option>
                          {DEGREE_TYPES.map(type => (
                            <option key={type} value={type}>{type}</option>
                          ))}
                        </select>
                        {errors.education?.[index]?.degreeType && (
                          <p className="mt-1 text-xs text-red-500">{errors.education[index]?.degreeType?.message}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Scoring Mechanism *</label>
                        <select
                          {...register(`education.${index}.scoringMechanism`)}
                          className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 bg-white text-slate-900"
                        >
                          <option value="">Select scoring mechanism</option>
                          {SCORING_MECHANISMS.map(mechanism => (
                            <option key={mechanism} value={mechanism}>{mechanism}</option>
                          ))}
                        </select>
                        {errors.education?.[index]?.scoringMechanism && (
                          <p className="mt-1 text-xs text-red-500">{errors.education[index]?.scoringMechanism?.message}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Score *</label>
                        <input
                          type="number"
                          step="0.01"
                          {...register(`education.${index}.score`, { valueAsNumber: true })}
                          placeholder="Enter score"
                          className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 bg-white text-slate-900"
                        />
                        {errors.education?.[index]?.score && (
                          <p className="mt-1 text-xs text-red-500">{errors.education[index]?.score?.message}</p>
                        )}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Start Year *</label>
                        <input
                          type="number"
                          {...register(`education.${index}.startYear`, { valueAsNumber: true })}
                          placeholder="YYYY"
                          className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 bg-white text-slate-900"
                        />
                        {errors.education?.[index]?.startYear && (
                          <p className="mt-1 text-xs text-red-500">{errors.education[index]?.startYear?.message}</p>
                        )}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">End Year *</label>
                        <input
                          type="number"
                          {...register(`education.${index}.endYear`, { valueAsNumber: true })}
                          placeholder="YYYY"
                          className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 bg-white text-slate-900"
                        />
                        {errors.education?.[index]?.endYear && (
                          <p className="mt-1 text-xs text-red-500">{errors.education[index]?.endYear?.message}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Standard Exam</label>
                        <select
                          {...register(`education.${index}.standardExam`)}
                          className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 bg-white text-slate-900"
                        >
                          <option value="">Select exam</option>
                          {STANDARD_EXAMS.map(exam => (
                            <option key={exam} value={exam}>{exam}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Exam Score</label>
                        <input
                          type="number"
                          {...register(`education.${index}.standardExamScore`, { valueAsNumber: true })}
                          placeholder="Score"
                          className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 bg-white text-slate-900"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Exam Year</label>
                        <input
                          type="number"
                          {...register(`education.${index}.standardExamYear`, { valueAsNumber: true })}
                          placeholder="YYYY"
                          className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 bg-white text-slate-900"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Language Exam</label>
                        <select
                          {...register(`education.${index}.languageExam`)}
                          className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 bg-white text-slate-900"
                        >
                          <option value="">Select exam</option>
                          {LANGUAGE_EXAMS.map(exam => (
                            <option key={exam} value={exam}>{exam}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Exam Score</label>
                        <input
                          type="number"
                          step="0.5"
                          {...register(`education.${index}.languageExamScore`, { valueAsNumber: true })}
                          placeholder="Score"
                          className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 bg-white text-slate-900"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Exam Year</label>
                        <input
                          type="number"
                          {...register(`education.${index}.languageExamYear`, { valueAsNumber: true })}
                          placeholder="YYYY"
                          className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 bg-white text-slate-900"
                        />
                      </div>
                    </div>
                  </div>
                ))}

                <button
                  type="button"
                  onClick={() => appendEducation({
                    degreeType: '',
                    scoringMechanism: '',
                  } as any)}
                  className="w-full px-4 py-3 border-2 border-dashed border-slate-300 rounded-xl text-slate-600 hover:border-blue-500 hover:text-blue-600 transition-all duration-200"
                >
                  + Add Education Entry
                </button>
              </div>
            )}

            {/* Step 3: Work Experience */}
            {currentStep === 3 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                <div>
                  <h2 className="text-2xl font-semibold text-slate-900 mb-2">Work Experience</h2>
                  <p className="text-slate-600 mb-6">Add your work experience, internships, and extracurriculars</p>
                </div>

                {/* Work Experience */}
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-4">Work Experience</h3>
                  {errors.workExperience && typeof errors.workExperience === 'object' && 'message' in errors.workExperience && (
                    <p className="mb-4 text-sm text-red-500">{errors.workExperience.message}</p>
                  )}
                  {workExpFields.map((field, index) => (
                    <div key={field.id} className="p-6 border border-slate-200 rounded-xl bg-slate-50/50 space-y-4 mb-4">
                      <div className="flex justify-between items-center">
                        <h4 className="font-medium text-slate-900">Work Experience {index + 1}</h4>
                        {workExpFields.length > 1 ? (
                          <button
                            type="button"
                            onClick={() => removeWorkExp(index)}
                            className="text-red-500 hover:text-red-700 text-sm"
                          >
                            Remove
                          </button>
                        ) : (
                          <span className="text-xs text-slate-500">At least one entry required</span>
                        )}
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-2">Start Year *</label>
                          <input
                            type="number"
                            {...register(`workExperience.${index}.startYear`, { valueAsNumber: true })}
                            placeholder="YYYY"
                            className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 bg-white text-slate-900"
                          />
                          {errors.workExperience?.[index]?.startYear && (
                            <p className="mt-1 text-xs text-red-500">{errors.workExperience[index]?.startYear?.message}</p>
                          )}
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-2">End Year *</label>
                          <input
                            type="number"
                            {...register(`workExperience.${index}.endYear`, { valueAsNumber: true })}
                            placeholder="YYYY"
                            className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 bg-white text-slate-900"
                          />
                          {errors.workExperience?.[index]?.endYear && (
                            <p className="mt-1 text-xs text-red-500">{errors.workExperience[index]?.endYear?.message}</p>
                          )}
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Role Description *</label>
                        <textarea
                          {...register(`workExperience.${index}.roleDescription`)}
                          rows={3}
                          placeholder="Describe your role and responsibilities..."
                          className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 bg-white text-slate-900 resize-none"
                        />
                        {errors.workExperience?.[index]?.roleDescription && (
                          <p className="mt-1 text-xs text-red-500">{errors.workExperience[index]?.roleDescription?.message}</p>
                        )}
                      </div>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() => appendWorkExp({
                      roleDescription: '',
                    } as any)}
                    className="w-full px-4 py-3 border-2 border-dashed border-slate-300 rounded-xl text-slate-600 hover:border-blue-500 hover:text-blue-600 transition-all duration-200 mb-6"
                  >
                    + Add Work Experience
                  </button>
                </div>

                {/* Internships */}
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-4">Internships</h3>
                  {errors.internships && typeof errors.internships === 'object' && 'message' in errors.internships && (
                    <p className="mb-4 text-sm text-red-500">{errors.internships.message}</p>
                  )}
                  {internshipFields.map((field, index) => (
                    <div key={field.id} className="p-6 border border-slate-200 rounded-xl bg-slate-50/50 space-y-4 mb-4">
                      <div className="flex justify-between items-center">
                        <h4 className="font-medium text-slate-900">Internship {index + 1}</h4>
                        {internshipFields.length > 1 ? (
                          <button
                            type="button"
                            onClick={() => removeInternship(index)}
                            className="text-red-500 hover:text-red-700 text-sm"
                          >
                            Remove
                          </button>
                        ) : (
                          <span className="text-xs text-slate-500">At least one entry required</span>
                        )}
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-2">Start Year *</label>
                          <input
                            type="number"
                            {...register(`internships.${index}.startYear`, { valueAsNumber: true })}
                            placeholder="YYYY"
                            className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 bg-white text-slate-900"
                          />
                          {errors.internships?.[index]?.startYear && (
                            <p className="mt-1 text-xs text-red-500">{errors.internships[index]?.startYear?.message}</p>
                          )}
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-2">End Year *</label>
                          <input
                            type="number"
                            {...register(`internships.${index}.endYear`, { valueAsNumber: true })}
                            placeholder="YYYY"
                            className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 bg-white text-slate-900"
                          />
                          {errors.internships?.[index]?.endYear && (
                            <p className="mt-1 text-xs text-red-500">{errors.internships[index]?.endYear?.message}</p>
                          )}
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Role Description *</label>
                        <textarea
                          {...register(`internships.${index}.roleDescription`)}
                          rows={3}
                          placeholder="Describe your internship role..."
                          className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 bg-white text-slate-900 resize-none"
                        />
                        {errors.internships?.[index]?.roleDescription && (
                          <p className="mt-1 text-xs text-red-500">{errors.internships[index]?.roleDescription?.message}</p>
                        )}
                      </div>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() => appendInternship({
                      roleDescription: '',
                    } as any)}
                    className="w-full px-4 py-3 border-2 border-dashed border-slate-300 rounded-xl text-slate-600 hover:border-blue-500 hover:text-blue-600 transition-all duration-200 mb-6"
                  >
                    + Add Internship
                  </button>
                </div>

                {/* Extracurriculars */}
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-4">Extracurricular Activities</h3>
                  {errors.extracurriculars && typeof errors.extracurriculars === 'object' && 'message' in errors.extracurriculars && (
                    <p className="mb-4 text-sm text-red-500">{errors.extracurriculars.message}</p>
                  )}
                  {extracurricularFields.map((field, index) => (
                    <div key={field.id} className="p-6 border border-slate-200 rounded-xl bg-slate-50/50 space-y-4 mb-4">
                      <div className="flex justify-between items-center">
                        <h4 className="font-medium text-slate-900">Activity {index + 1}</h4>
                        {extracurricularFields.length > 1 ? (
                          <button
                            type="button"
                            onClick={() => removeExtracurricular(index)}
                            className="text-red-500 hover:text-red-700 text-sm"
                          >
                            Remove
                          </button>
                        ) : (
                          <span className="text-xs text-slate-500">At least one entry required</span>
                        )}
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-2">Start Year *</label>
                          <input
                            type="number"
                            {...register(`extracurriculars.${index}.startYear`, { valueAsNumber: true })}
                            placeholder="YYYY"
                            className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 bg-white text-slate-900"
                          />
                          {errors.extracurriculars?.[index]?.startYear && (
                            <p className="mt-1 text-xs text-red-500">{errors.extracurriculars[index]?.startYear?.message}</p>
                          )}
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-2">End Year *</label>
                          <input
                            type="number"
                            {...register(`extracurriculars.${index}.endYear`, { valueAsNumber: true })}
                            placeholder="YYYY"
                            className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 bg-white text-slate-900"
                          />
                          {errors.extracurriculars?.[index]?.endYear && (
                            <p className="mt-1 text-xs text-red-500">{errors.extracurriculars[index]?.endYear?.message}</p>
                          )}
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Title *</label>
                        <input
                          type="text"
                          {...register(`extracurriculars.${index}.title`)}
                          placeholder="Activity title"
                          className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 bg-white text-slate-900 mb-4"
                        />
                        {errors.extracurriculars?.[index]?.title && (
                          <p className="mt-1 text-xs text-red-500">{errors.extracurriculars[index]?.title?.message}</p>
                        )}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Description *</label>
                        <textarea
                          {...register(`extracurriculars.${index}.description`)}
                          rows={3}
                          placeholder="Describe the activity..."
                          className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 bg-white text-slate-900 resize-none"
                        />
                        {errors.extracurriculars?.[index]?.description && (
                          <p className="mt-1 text-xs text-red-500">{errors.extracurriculars[index]?.description?.message}</p>
                        )}
                      </div>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() => appendExtracurricular({
                      title: '',
                      description: '',
                    } as any)}
                    className="w-full px-4 py-3 border-2 border-dashed border-slate-300 rounded-xl text-slate-600 hover:border-blue-500 hover:text-blue-600 transition-all duration-200"
                  >
                    + Add Extracurricular Activity
                  </button>
                </div>
              </div>
            )}

            {/* Step 4: Target */}
            {currentStep === 4 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                <div>
                  <h2 className="text-2xl font-semibold text-slate-900 mb-2">Target & Goals</h2>
                  <p className="text-slate-600 mb-6">Tell us about your target courses, countries, and goals</p>
                </div>

                {/* Courses */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Target Courses *</label>
                  <div className="flex flex-wrap gap-2 mb-2">
                    {COMMON_COURSES.map((course) => (
                      <button
                        key={course}
                        type="button"
                        onClick={() => toggleArrayItem('courses', course)}
                        className={`px-4 py-2 rounded-xl border transition-all duration-200 ${
                          watchedCourses.includes(course)
                            ? 'bg-blue-500 text-white border-blue-500 shadow-md'
                            : 'bg-white text-slate-700 border-slate-300 hover:border-blue-400 hover:shadow-sm'
                        }`}
                      >
                        {course}
                      </button>
                    ))}
                  </div>
                  <input
                    type="text"
                    placeholder="Or type custom course..."
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault()
                        const value = e.currentTarget.value.trim()
                        if (value && !watchedCourses.includes(value)) {
                          toggleArrayItem('courses', value)
                          e.currentTarget.value = ''
                        }
                      }
                    }}
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 bg-white text-slate-900"
                  />
                  {errors.courses && (
                    <p className="mt-1 text-xs text-red-500">{errors.courses.message}</p>
                  )}
                </div>

                {/* Countries */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Target Countries *</label>
                  <div className="flex flex-wrap gap-2 mb-2">
                    {COMMON_COUNTRIES.map((country) => (
                      <button
                        key={country}
                        type="button"
                        onClick={() => toggleArrayItem('countries', country)}
                        className={`px-4 py-2 rounded-xl border transition-all duration-200 ${
                          watchedCountries.includes(country)
                            ? 'bg-blue-500 text-white border-blue-500 shadow-md'
                            : 'bg-white text-slate-700 border-slate-300 hover:border-blue-400 hover:shadow-sm'
                        }`}
                      >
                        {country}
                      </button>
                    ))}
                  </div>
                  <input
                    type="text"
                    placeholder="Or type custom country..."
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault()
                        const value = e.currentTarget.value.trim()
                        if (value && !watchedCountries.includes(value)) {
                          toggleArrayItem('countries', value)
                          e.currentTarget.value = ''
                        }
                      }
                    }}
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 bg-white text-slate-900"
                  />
                  {errors.countries && (
                    <p className="mt-1 text-xs text-red-500">{errors.countries.message}</p>
                  )}
                </div>

                {/* Colleges */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Target Colleges *</label>
                  <input
                    type="text"
                    placeholder="Type college name and press Enter..."
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault()
                        const value = e.currentTarget.value.trim()
                        if (value && !watchedColleges.includes(value)) {
                          toggleArrayItem('colleges', value)
                          e.currentTarget.value = ''
                        }
                      }
                    }}
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 bg-white text-slate-900 mb-2"
                  />
                  {watchedColleges.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-2">
                      {watchedColleges.map((college, index) => (
                        <span
                          key={index}
                          className="inline-flex items-center gap-2 px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
                        >
                          {college}
                          <button
                            type="button"
                            onClick={() => toggleArrayItem('colleges', college)}
                            className="text-blue-600 hover:text-blue-800"
                          >
                            ×
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                  {errors.colleges && (
                    <p className="mt-1 text-xs text-red-500">{errors.colleges.message}</p>
                  )}
                </div>

                {/* Budget */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Budget (in INR) *</label>
                  <input
                    type="number"
                    min="0"
                    {...register('budget', { valueAsNumber: true })}
                    placeholder="Enter your budget in INR"
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white text-slate-900"
                  />
                  {errors.budget && (
                    <p className="mt-1 text-xs text-red-500">{errors.budget.message}</p>
                  )}
                </div>

                {/* Goals - 5 pointers */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Goals from the Degree (5 Points) *</label>
                  {[0, 1, 2, 3, 4].map((index) => (
                    <div key={index} className="mb-3">
                      <textarea
                        {...register(`goals.${index}`)}
                        rows={2}
                        placeholder={`Goal point ${index + 1}...`}
                        className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 bg-white text-slate-900 resize-none"
                      />
                      {errors.goals?.[index] && (
                        <p className="mt-1 text-xs text-red-500">{errors.goals[index]?.message}</p>
                      )}
                    </div>
                  ))}
                  {errors.goals && typeof errors.goals === 'object' && 'message' in errors.goals && (
                    <p className="mt-1 text-xs text-red-500">{errors.goals.message}</p>
                  )}
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between pt-6 border-t border-slate-200">
              <button
                type="button"
                onClick={prevStep}
                disabled={currentStep === 1}
                className={`px-6 py-3 rounded-xl font-medium transition-all duration-200 ${
                  currentStep === 1
                    ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                    : 'bg-white text-slate-700 border border-slate-300 hover:bg-slate-50 hover:shadow-sm'
                }`}
              >
                Previous
              </button>

              {currentStep < totalSteps ? (
                <button
                  type="button"
                  onClick={nextStep}
                  className="px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-xl font-medium hover:from-blue-600 hover:to-indigo-700 transition-all duration-200 shadow-md hover:shadow-lg"
                >
                  Next
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-xl font-medium hover:from-blue-600 hover:to-indigo-700 transition-all duration-200 shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Analyzing...' : 'Get My Evaluation'}
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
