'use client'

import { useState } from 'react'
import Link from 'next/link'
import { counselorProfiles } from '@/lib/data/counselor-profiles'
import { ProfileAnalysis } from '@/types/analysis'

export default function CounselorPage() {
  const [loadingStates, setLoadingStates] = useState<Record<string, Record<string, boolean>>>({})
  const [results, setResults] = useState<Record<string, Record<string, any>>>({})
  const [expandedProfile, setExpandedProfile] = useState<string | null>(null)

  const setLoading = (profileId: string, action: string, value: boolean) => {
    setLoadingStates(prev => ({
      ...prev,
      [profileId]: {
        ...prev[profileId],
        [action]: value
      }
    }))
  }

  const setResult = (profileId: string, action: string, value: any) => {
    setResults(prev => ({
      ...prev,
      [profileId]: {
        ...prev[profileId],
        [action]: value
      }
    }))
  }

  const handleDetailedAnalysis = async (profileId: string) => {
    const profile = counselorProfiles.find(p => p.id === profileId)
    if (!profile) return

    setLoading(profileId, 'detailedAnalysis', true)
    try {
      const response = await fetch('/api/counselor/detailed-analysis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          profile: profile.profile,
          analysis: profile.analysis
        })
      })

      const data = await response.json()
      if (response.ok) {
        setResult(profileId, 'detailedAnalysis', data.detailedAnalysis)
      } else {
        alert(`Error: ${data.error || data.message}`)
      }
    } catch (error) {
      console.error('Error:', error)
      alert('Failed to generate detailed analysis')
    } finally {
      setLoading(profileId, 'detailedAnalysis', false)
    }
  }

  const handleEssayQuestions = async (profileId: string) => {
    const profile = counselorProfiles.find(p => p.id === profileId)
    if (!profile) return

    setLoading(profileId, 'essayQuestions', true)
    try {
      const response = await fetch('/api/counselor/essay-questions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          profile: profile.profile,
          analysis: profile.analysis
        })
      })

      const data = await response.json()
      if (response.ok) {
        setResult(profileId, 'essayQuestions', data.essayQuestions)
      } else {
        alert(`Error: ${data.error || data.message}`)
      }
    } catch (error) {
      console.error('Error:', error)
      alert('Failed to generate essay questions')
    } finally {
      setLoading(profileId, 'essayQuestions', false)
    }
  }

  const handleSOP = async (profileId: string) => {
    const profile = counselorProfiles.find(p => p.id === profileId)
    if (!profile) return

    setLoading(profileId, 'sop', true)
    try {
      const response = await fetch('/api/counselor/sop', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          profile: profile.profile,
          analysis: profile.analysis
        })
      })

      const data = await response.json()
      if (response.ok) {
        setResult(profileId, 'sop', data.sop)
      } else {
        alert(`Error: ${data.error || data.message}`)
      }
    } catch (error) {
      console.error('Error:', error)
      alert('Failed to generate SOP')
    } finally {
      setLoading(profileId, 'sop', false)
    }
  }

  const getReadinessColor = (score: number) => {
    if (score >= 80) return 'text-green-700 bg-green-50 border-green-200'
    if (score >= 60) return 'text-yellow-700 bg-yellow-50 border-yellow-200'
    return 'text-red-700 bg-red-50 border-red-200'
  }

  const getCompetitivenessColor = (level: string) => {
    const lower = level.toLowerCase()
    if (lower.includes('highly')) return 'text-green-700 bg-green-50 border-green-200'
    if (lower.includes('competitive')) return 'text-blue-700 bg-blue-50 border-blue-200'
    if (lower.includes('moderate')) return 'text-yellow-700 bg-yellow-50 border-yellow-200'
    return 'text-red-700 bg-red-50 border-red-200'
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 py-12">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/"
            className="text-slate-600 hover:text-slate-900 mb-4 inline-block transition-colors duration-200"
          >
            ← Back to Home
          </Link>
          <h1 className="text-4xl font-light text-slate-900 mb-2">
            Counselor Dashboard
          </h1>
          <p className="text-slate-600">
            Review student profiles and generate detailed analysis, essay questions, and SOPs
          </p>
        </div>

        {/* Profiles Grid */}
        <div className="space-y-6">
          {counselorProfiles.map((studentProfile) => {
            const profile = studentProfile.profile
            const analysis = studentProfile.analysis
            const isLoading = loadingStates[studentProfile.id] || {}
            const result = results[studentProfile.id] || {}
            const isExpanded = expandedProfile === studentProfile.id

            return (
              <div
                key={studentProfile.id}
                className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm border border-slate-200/50 p-6"
              >
                {/* Profile Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-2">
                      <h2 className="text-2xl font-semibold text-slate-900">
                        {profile.name}
                      </h2>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getCompetitivenessColor(analysis.competitiveness)}`}>
                        {analysis.competitiveness}
                      </span>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getReadinessColor(analysis.readinessScore)}`}>
                        Readiness: {analysis.readinessScore}/100
                      </span>
                    </div>
                    <div className="text-sm text-slate-600 space-y-1">
                      {profile.age && <p>Age: {profile.age}</p>}
                      {profile.email && <p>Email: {profile.email}</p>}
                      {profile.courses && profile.courses.length > 0 && (
                        <p>Target Courses: {profile.courses.join(', ')}</p>
                      )}
                      {profile.countries && profile.countries.length > 0 && (
                        <p>Target Countries: {profile.countries.join(', ')}</p>
                      )}
                      {profile.colleges && profile.colleges.length > 0 && (
                        <p>Target Colleges: {profile.colleges.join(', ')}</p>
                      )}
                    </div>
                  </div>
                  <button
                    onClick={() => setExpandedProfile(isExpanded ? null : studentProfile.id)}
                    className="px-4 py-2 text-sm text-slate-600 hover:text-slate-900 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
                  >
                    {isExpanded ? 'Collapse' : 'View Details'}
                  </button>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-3 gap-4 mb-4">
                  <div className="bg-slate-50 rounded-lg p-3">
                    <p className="text-xs text-slate-600 mb-1">Strengths</p>
                    <p className="text-lg font-semibold text-slate-900">{analysis.strengths.length}</p>
                  </div>
                  <div className="bg-slate-50 rounded-lg p-3">
                    <p className="text-xs text-slate-600 mb-1">Weaknesses</p>
                    <p className="text-lg font-semibold text-slate-900">{analysis.weaknesses.length}</p>
                  </div>
                  <div className="bg-slate-50 rounded-lg p-3">
                    <p className="text-xs text-slate-600 mb-1">Action Items</p>
                    <p className="text-lg font-semibold text-slate-900">{analysis.actionPlan.length}</p>
                  </div>
                </div>

                {/* AI Action Buttons */}
                <div className="grid md:grid-cols-3 gap-4 mb-4">
                  <button
                    onClick={() => handleDetailedAnalysis(studentProfile.id)}
                    disabled={isLoading.detailedAnalysis}
                    className="px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-xl hover:from-blue-600 hover:to-indigo-700 transition-all duration-200 shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isLoading.detailedAnalysis ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                        <span>Generating...</span>
                      </>
                    ) : (
                      <>
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        <span>Detailed Analysis</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => handleEssayQuestions(studentProfile.id)}
                    disabled={isLoading.essayQuestions}
                    className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-600 text-white rounded-xl hover:from-purple-600 hover:to-pink-700 transition-all duration-200 shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isLoading.essayQuestions ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                        <span>Generating...</span>
                      </>
                    ) : (
                      <>
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                        <span>Essay Questions</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => handleSOP(studentProfile.id)}
                    disabled={isLoading.sop}
                    className="px-6 py-3 bg-gradient-to-r from-green-500 to-teal-600 text-white rounded-xl hover:from-green-600 hover:to-teal-700 transition-all duration-200 shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isLoading.sop ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                        <span>Generating...</span>
                      </>
                    ) : (
                      <>
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        <span>SOP Approach</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Expanded Details */}
                {isExpanded && (
                  <div className="mt-6 pt-6 border-t border-slate-200 space-y-6">
                    {/* Strengths & Weaknesses */}
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <h3 className="text-lg font-semibold text-slate-900 mb-3">Strengths</h3>
                        <ul className="space-y-2">
                          {analysis.strengths.map((strength, idx) => (
                            <li key={idx} className="flex items-start text-sm text-slate-700">
                              <span className="text-green-500 mr-2 mt-1">•</span>
                              <span>{strength}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-slate-900 mb-3">Weaknesses</h3>
                        <ul className="space-y-2">
                          {analysis.weaknesses.map((weakness, idx) => (
                            <li key={idx} className="flex items-start text-sm text-slate-700">
                              <span className="text-yellow-500 mr-2 mt-1">•</span>
                              <span>{weakness}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* College Shortlist */}
                    <div>
                      <h3 className="text-lg font-semibold text-slate-900 mb-3">College Shortlist</h3>
                      <div className="grid md:grid-cols-3 gap-4">
                        <div className="border-2 border-green-200 rounded-lg p-4 bg-green-50/50">
                          <h4 className="font-semibold text-green-700 mb-2 text-sm">Safe</h4>
                          <ul className="space-y-1 text-xs text-slate-700">
                            {analysis.shortlist.safe.map((school, idx) => (
                              <li key={idx}>• {school}</li>
                            ))}
                          </ul>
                        </div>
                        <div className="border-2 border-blue-200 rounded-lg p-4 bg-blue-50/50">
                          <h4 className="font-semibold text-blue-700 mb-2 text-sm">Fit</h4>
                          <ul className="space-y-1 text-xs text-slate-700">
                            {analysis.shortlist.fit.map((school, idx) => (
                              <li key={idx}>• {school}</li>
                            ))}
                          </ul>
                        </div>
                        <div className="border-2 border-purple-200 rounded-lg p-4 bg-purple-50/50">
                          <h4 className="font-semibold text-purple-700 mb-2 text-sm">Ambitious</h4>
                          <ul className="space-y-1 text-xs text-slate-700">
                            {analysis.shortlist.ambitious.map((school, idx) => (
                              <li key={idx}>• {school}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Detailed Analysis Display */}
                {result.detailedAnalysis && (
                  <div className="mt-6 pt-6 border-t border-slate-200">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-2xl font-semibold text-slate-900 flex items-center gap-2">
                        <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                          <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
                        Detailed Analysis
            </h3>
                    </div>

                    <div className="space-y-6">
                      {/* Comprehensive Breakdown */}
                      {result.detailedAnalysis.comprehensiveBreakdown && (
                        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-100">
                          <h4 className="text-xl font-semibold text-slate-900 mb-4">Comprehensive Profile Breakdown</h4>
                          <div className="space-y-4">
                            <div>
                              <h5 className="font-semibold text-slate-800 mb-2">Academic Trajectory</h5>
                              <p className="text-slate-700 leading-relaxed">{result.detailedAnalysis.comprehensiveBreakdown.academicTrajectory}</p>
                            </div>
                            <div>
                              <h5 className="font-semibold text-slate-800 mb-2">Work Experience Impact</h5>
                              <p className="text-slate-700 leading-relaxed">{result.detailedAnalysis.comprehensiveBreakdown.workExperienceImpact}</p>
                            </div>
                            <div>
                              <h5 className="font-semibold text-slate-800 mb-2">Extracurricular Depth</h5>
                              <p className="text-slate-700 leading-relaxed">{result.detailedAnalysis.comprehensiveBreakdown.extracurricularDepth}</p>
                            </div>
                            {result.detailedAnalysis.comprehensiveBreakdown.uniqueSellingPoints && (
                              <div>
                                <h5 className="font-semibold text-slate-800 mb-2">Unique Selling Points</h5>
                                <ul className="space-y-2">
                                  {result.detailedAnalysis.comprehensiveBreakdown.uniqueSellingPoints.map((point: string, idx: number) => (
                                    <li key={idx} className="flex items-start text-slate-700">
                                      <span className="text-blue-500 mr-2 mt-1">✓</span>
                                      <span>{point}</span>
              </li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </div>
                        </div>
                      )}

                      {/* Target School Analysis */}
                      {result.detailedAnalysis.targetSchoolAnalysis && result.detailedAnalysis.targetSchoolAnalysis.length > 0 && (
                        <div className="bg-white rounded-xl p-6 border border-slate-200">
                          <h4 className="text-xl font-semibold text-slate-900 mb-4">Target School Analysis</h4>
                          <div className="space-y-6">
                            {result.detailedAnalysis.targetSchoolAnalysis.map((school: any, idx: number) => (
                              <div key={idx} className="border-l-4 border-indigo-500 pl-4 py-2">
                                <h5 className="font-bold text-lg text-slate-900 mb-3">{school.school}</h5>
                                <div className="space-y-3 text-sm">
                                  <div>
                                    <span className="font-semibold text-slate-700">Admission Stats: </span>
                                    <span className="text-slate-600">{school.admissionStats}</span>
                                  </div>
                                  <div>
                                    <span className="font-semibold text-slate-700">Percentile Comparison: </span>
                                    <span className="text-slate-600">{school.percentileComparison}</span>
                                  </div>
                                  <div>
                                    <span className="font-semibold text-slate-700">Program Fit: </span>
                                    <span className="text-slate-600">{school.programFit}</span>
                                  </div>
                                  <div>
                                    <span className="font-semibold text-slate-700">Alignment: </span>
                                    <span className="text-slate-600">{school.alignment}</span>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Competitive Positioning */}
                      {result.detailedAnalysis.competitivePositioning && (
                        <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-100">
                          <h4 className="text-xl font-semibold text-slate-900 mb-4">Competitive Positioning</h4>
                          <div className="space-y-4">
                            <div>
                              <h5 className="font-semibold text-slate-800 mb-2">Applicant Pool Position</h5>
                              <p className="text-slate-700 leading-relaxed">{result.detailedAnalysis.competitivePositioning.applicantPoolPosition}</p>
                            </div>
                            {result.detailedAnalysis.competitivePositioning.standoutStrengths && (
                              <div>
                                <h5 className="font-semibold text-slate-800 mb-2">Standout Strengths</h5>
                                <ul className="space-y-2">
                                  {result.detailedAnalysis.competitivePositioning.standoutStrengths.map((strength: string, idx: number) => (
                                    <li key={idx} className="flex items-start text-slate-700">
                                      <span className="text-green-500 mr-2 mt-1">•</span>
                                      <span>{strength}</span>
              </li>
                                  ))}
                                </ul>
                              </div>
                            )}
                            {result.detailedAnalysis.competitivePositioning.criticalWeaknesses && (
                              <div>
                                <h5 className="font-semibold text-slate-800 mb-2">Critical Weaknesses</h5>
                                <ul className="space-y-2">
                                  {result.detailedAnalysis.competitivePositioning.criticalWeaknesses.map((weakness: string, idx: number) => (
                                    <li key={idx} className="flex items-start text-slate-700">
                                      <span className="text-yellow-500 mr-2 mt-1">•</span>
                                      <span>{weakness}</span>
              </li>
                                  ))}
                                </ul>
                              </div>
                            )}
                            <div>
                              <h5 className="font-semibold text-slate-800 mb-2">Positioning Strategy</h5>
                              <p className="text-slate-700 leading-relaxed">{result.detailedAnalysis.competitivePositioning.positioningStrategy}</p>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Strategic Recommendations */}
                      {result.detailedAnalysis.strategicRecommendations && (
                        <div className="bg-white rounded-xl p-6 border border-slate-200">
                          <h4 className="text-xl font-semibold text-slate-900 mb-4">Strategic Recommendations</h4>
                          {result.detailedAnalysis.strategicRecommendations.actionItems && (
                            <div className="space-y-4 mb-6">
                              {result.detailedAnalysis.strategicRecommendations.actionItems.map((item: any, idx: number) => (
                                <div
                                  key={idx}
                                  className={`border-l-4 p-4 rounded-lg ${
                                    item.priority === 'high'
                                      ? 'border-red-400 bg-red-50/50'
                                      : item.priority === 'medium'
                                      ? 'border-yellow-400 bg-yellow-50/50'
                                      : 'border-blue-400 bg-blue-50/50'
                                  }`}
                                >
                                  <div className="flex items-start justify-between mb-2">
                                    <h5 className="font-semibold text-slate-900">{item.title}</h5>
                                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                                      item.priority === 'high'
                                        ? 'bg-red-100 text-red-700'
                                        : item.priority === 'medium'
                                        ? 'bg-yellow-100 text-yellow-700'
                                        : 'bg-blue-100 text-blue-700'
                                    }`}>
                                      {item.priority.toUpperCase()}
                                    </span>
                                  </div>
                                  <p className="text-slate-700 mb-2">{item.description}</p>
                                  <div className="flex items-center gap-4 text-sm text-slate-600">
                                    <span><strong>Rationale:</strong> {item.rationale}</span>
                                    <span><strong>Timeline:</strong> {item.timeline}</span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                          {result.detailedAnalysis.strategicRecommendations.riskMitigation && (
                            <div className="mb-4">
                              <h5 className="font-semibold text-slate-800 mb-2">Risk Mitigation</h5>
                              <ul className="space-y-2">
                                {result.detailedAnalysis.strategicRecommendations.riskMitigation.map((risk: string, idx: number) => (
                                  <li key={idx} className="flex items-start text-slate-700">
                                    <span className="text-orange-500 mr-2 mt-1">⚠</span>
                                    <span>{risk}</span>
              </li>
                                ))}
                              </ul>
                            </div>
                          )}
                          {result.detailedAnalysis.strategicRecommendations.opportunityMaximization && (
                            <div>
                              <h5 className="font-semibold text-slate-800 mb-2">Opportunity Maximization</h5>
                              <ul className="space-y-2">
                                {result.detailedAnalysis.strategicRecommendations.opportunityMaximization.map((opp: string, idx: number) => (
                                  <li key={idx} className="flex items-start text-slate-700">
                                    <span className="text-green-500 mr-2 mt-1">✓</span>
                                    <span>{opp}</span>
              </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Application Strategy */}
                      {result.detailedAnalysis.applicationStrategy && (
                        <div className="bg-gradient-to-br from-green-50 to-teal-50 rounded-xl p-6 border border-green-100">
                          <h4 className="text-xl font-semibold text-slate-900 mb-4">Application Strategy</h4>
                          <div className="space-y-4">
                            {result.detailedAnalysis.applicationStrategy.prioritySchools && (
                              <div>
                                <h5 className="font-semibold text-slate-800 mb-2">Priority Schools</h5>
                                <div className="flex flex-wrap gap-2">
                                  {result.detailedAnalysis.applicationStrategy.prioritySchools.map((school: string, idx: number) => (
                                    <span key={idx} className="px-3 py-1 bg-white rounded-full text-sm text-slate-700 border border-slate-200">
                                      {school}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            )}
                            <div>
                              <h5 className="font-semibold text-slate-800 mb-2">Timing Recommendations</h5>
                              <p className="text-slate-700">{result.detailedAnalysis.applicationStrategy.timingRecommendations}</p>
                            </div>
                            {result.detailedAnalysis.applicationStrategy.scholarshipOpportunities && (
                              <div>
                                <h5 className="font-semibold text-slate-800 mb-2">Scholarship Opportunities</h5>
                                <ul className="space-y-2">
                                  {result.detailedAnalysis.applicationStrategy.scholarshipOpportunities.map((scholarship: string, idx: number) => (
                                    <li key={idx} className="flex items-start text-slate-700">
                                      <span className="text-green-500 mr-2 mt-1">$</span>
                                      <span>{scholarship}</span>
              </li>
                                  ))}
                                </ul>
                              </div>
                            )}
                            <div>
                              <h5 className="font-semibold text-slate-800 mb-2">Financial Aid Strategy</h5>
                              <p className="text-slate-700">{result.detailedAnalysis.applicationStrategy.financialAidStrategy}</p>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Essay Questions Display */}
                {result.essayQuestions && (
                  <div className="mt-6 pt-6 border-t border-slate-200">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-2xl font-semibold text-slate-900 flex items-center gap-2">
                        <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                          <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </div>
                        Essay Questions & Samples
                      </h3>
                    </div>

                    {result.essayQuestions.essayQuestions && (
                      <div className="space-y-6">
                        {result.essayQuestions.essayQuestions.map((essay: any, idx: number) => (
                          <div key={idx} className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
                            <div className="flex items-start justify-between mb-4">
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-2">
                                  <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-semibold">
                                    Question {idx + 1}
                                  </span>
                                </div>
                                <h4 className="text-lg font-semibold text-slate-900 mb-3 italic">
                                  &quot;{essay.question}&quot;
                                </h4>
                                <div className="bg-purple-50 rounded-lg p-4 mb-4">
                                  <p className="text-sm text-slate-700">
                                    <strong className="text-purple-700">Rationale:</strong> {essay.rationale}
                                  </p>
                                </div>
                              </div>
                            </div>

                            {/* Approach */}
                            {essay.approach && (
                              <div className="bg-slate-50 rounded-lg p-4 mb-4">
                                <h5 className="font-semibold text-slate-800 mb-3">Approach to Answering</h5>
                                <div className="space-y-3 text-sm">
                                  {essay.approach.keyPoints && (
                                    <div>
                                      <strong className="text-slate-700">Key Points:</strong>
                                      <ul className="mt-1 space-y-1 ml-4">
                                        {essay.approach.keyPoints.map((point: string, pIdx: number) => (
                                          <li key={pIdx} className="text-slate-600">• {point}</li>
                                        ))}
                                      </ul>
                                    </div>
                                  )}
                                  <div>
                                    <strong className="text-slate-700">Structure: </strong>
                                    <span className="text-slate-600">{essay.approach.structure}</span>
                                  </div>
                                  <div>
                                    <strong className="text-slate-700">Tone: </strong>
                                    <span className="text-slate-600">{essay.approach.tone}</span>
                                  </div>
                                  {essay.approach.whatToHighlight && (
                                    <div>
                                      <strong className="text-slate-700">What to Highlight:</strong>
                                      <ul className="mt-1 space-y-1 ml-4">
                                        {essay.approach.whatToHighlight.map((item: string, hIdx: number) => (
                                          <li key={hIdx} className="text-green-600">✓ {item}</li>
                                        ))}
                                      </ul>
                                    </div>
                                  )}
                                  {essay.approach.whatToAvoid && (
                                    <div>
                                      <strong className="text-slate-700">What to Avoid:</strong>
                                      <ul className="mt-1 space-y-1 ml-4">
                                        {essay.approach.whatToAvoid.map((item: string, aIdx: number) => (
                                          <li key={aIdx} className="text-red-600">✗ {item}</li>
                                        ))}
                                      </ul>
                                    </div>
                                  )}
                                </div>
                              </div>
                            )}

                            {/* Sample Essay */}
                            {essay.sampleEssay && (
                              <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-5 border border-purple-100">
                                <h5 className="font-semibold text-slate-800 mb-3">Sample Essay</h5>
                                <div className="prose prose-sm max-w-none">
                                  <p className="text-slate-700 leading-relaxed whitespace-pre-wrap">
                                    {essay.sampleEssay}
                                  </p>
                                </div>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* SOP Display */}
                {result.sop && (
                  <div className="mt-6 pt-6 border-t border-slate-200">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-2xl font-semibold text-slate-900 flex items-center gap-2">
                        <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                          <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                        </div>
                        Statement of Purpose (SOP)
                      </h3>
                    </div>

                    <div className="space-y-6">
                      {/* SOP Approach */}
                      {result.sop.sopApproach && (
                        <div className="bg-white rounded-xl p-6 border border-slate-200">
                          <h4 className="text-xl font-semibold text-slate-900 mb-4">SOP Structure & Approach</h4>
                          
                          {/* Structure */}
                          {result.sop.sopApproach.structure && (
                            <div className="mb-6">
                              <h5 className="font-semibold text-slate-800 mb-4">Structure Breakdown</h5>
                              <div className="space-y-4">
                                {Object.entries(result.sop.sopApproach.structure).map(([section, details]: [string, any]) => (
                                  <div key={section} className="border-l-4 border-green-500 pl-4 py-2">
                                    <h6 className="font-semibold text-slate-900 capitalize mb-2">{section.replace(/([A-Z])/g, ' $1').trim()}</h6>
                                    <div className="text-sm space-y-1 text-slate-700">
                                      <p><strong>Purpose:</strong> {details.purpose}</p>
                                      <p><strong>Word Count:</strong> {details.wordCount}</p>
                                      {details.keyElements && (
                                        <div>
                                          <strong>Key Elements:</strong>
                                          <ul className="ml-4 mt-1 space-y-1">
                                            {details.keyElements.map((element: string, idx: number) => (
                                              <li key={idx}>• {element}</li>
                                            ))}
                                          </ul>
                                        </div>
                                      )}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Content Strategy */}
                          {result.sop.sopApproach.contentStrategy && (
                            <div className="mb-6 bg-slate-50 rounded-lg p-4">
                              <h5 className="font-semibold text-slate-800 mb-3">Content Strategy</h5>
                              <div className="space-y-3 text-sm">
                                {result.sop.sopApproach.contentStrategy.emphasize && (
                                  <div>
                                    <strong className="text-slate-700">Emphasize:</strong>
                                    <ul className="mt-1 ml-4 space-y-1">
                                      {result.sop.sopApproach.contentStrategy.emphasize.map((item: string, idx: number) => (
                                        <li key={idx} className="text-slate-600">• {item}</li>
                                      ))}
            </ul>
          </div>
                                )}
                                <div>
                                  <strong className="text-slate-700">Address Gaps: </strong>
                                  <span className="text-slate-600">{result.sop.sopApproach.contentStrategy.addressGaps}</span>
                                </div>
                                <div>
                                  <strong className="text-slate-700">Connect Experiences: </strong>
                                  <span className="text-slate-600">{result.sop.sopApproach.contentStrategy.connectExperiences}</span>
                                </div>
                                <div>
                                  <strong className="text-slate-700">Demonstrate Fit: </strong>
                                  <span className="text-slate-600">{result.sop.sopApproach.contentStrategy.demonstrateFit}</span>
                                </div>
                              </div>
                            </div>
                          )}

                          {/* Tone and Style */}
                          {result.sop.sopApproach.toneAndStyle && (
                            <div className="bg-blue-50 rounded-lg p-4">
                              <h5 className="font-semibold text-slate-800 mb-3">Tone & Style</h5>
                              <div className="space-y-2 text-sm text-slate-700">
                                <p><strong>Recommended Tone:</strong> {result.sop.sopApproach.toneAndStyle.recommendedTone}</p>
                                <p><strong>Writing Style:</strong> {result.sop.sopApproach.toneAndStyle.writingStyle}</p>
                                <p><strong>Discipline-Specific Tips:</strong> {result.sop.sopApproach.toneAndStyle.disciplineSpecificTips}</p>
                              </div>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Sample SOP */}
                      {result.sop.sampleSOP && (
                        <div className="bg-gradient-to-br from-green-50 to-teal-50 rounded-xl p-6 border border-green-100">
                          <h4 className="text-xl font-semibold text-slate-900 mb-4">Sample Statement of Purpose</h4>
                          <div className="bg-white rounded-lg p-6 border border-slate-200">
                            <div className="prose prose-sm max-w-none">
                              <p className="text-slate-700 leading-relaxed whitespace-pre-wrap">
                                {result.sop.sampleSOP}
                              </p>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
