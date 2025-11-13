'use client'

import { useEffect, useState, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { ProfileAnalysis } from '@/types/analysis'

function ResultsContent() {
  const searchParams = useSearchParams()
  const evaluationId = 
    searchParams.get('evaluationId') || 
    localStorage.getItem('currentEvaluationId')
  const [analysis, setAnalysis] = useState<ProfileAnalysis | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!evaluationId) {
      setError('No evaluation ID found')
      setLoading(false)
      return
    }

    // Load evaluation from localStorage
    try {
      const storedData = localStorage.getItem(`evaluation_${evaluationId}`)
      if (storedData) {
        const evaluationData = JSON.parse(storedData)
        if (evaluationData.analysis) {
          setAnalysis(evaluationData.analysis)
          setLoading(false)
          return
        }
      }
      
      // If not found, show error
      setError('Evaluation not found. Please create a new evaluation.')
      setLoading(false)
    } catch (err) {
      console.error('Error loading evaluation from localStorage:', err)
      setError('Failed to load evaluation')
      setLoading(false)
    }
  }, [evaluationId])

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-2 border-slate-300 border-t-blue-500 mx-auto mb-4"></div>
          <p className="text-slate-600">Loading your evaluation...</p>
        </div>
      </div>
    )
  }

  if (error || !analysis) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-500 mb-4">{error || 'Evaluation not found'}</p>
          <Link
            href="/onboard"
            className="px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-xl hover:from-blue-600 hover:to-indigo-700 transition-all duration-200 shadow-md hover:shadow-lg"
          >
            Start New Evaluation
          </Link>
        </div>
      </div>
    )
  }

  const getReadinessColor = (score: number) => {
    if (score >= 80) return 'bg-gradient-to-r from-green-400 to-green-500'
    if (score >= 60) return 'bg-gradient-to-r from-yellow-400 to-yellow-500'
    return 'bg-gradient-to-r from-red-400 to-red-500'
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
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/"
            className="text-slate-600 hover:text-slate-900 mb-4 inline-block transition-colors duration-200"
          >
            ← Back to Home
          </Link>
          <h1 className="text-4xl font-light text-slate-900 mb-2">
            Your Admissions Evaluation
          </h1>
          <p className="text-slate-600">
            Comprehensive analysis of your college admissions profile
          </p>
        </div>

        {/* Readiness Score Card */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm border border-slate-200/50 p-8 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-semibold text-slate-900">
              Application Readiness
            </h2>
            <span className={`px-4 py-2 rounded-full text-sm font-medium border ${getCompetitivenessColor(analysis.competitiveness)}`}>
              {analysis.competitiveness}
            </span>
          </div>
          <div className="mb-2">
            <div className="flex justify-between text-sm text-slate-600 mb-2">
              <span>Readiness Score</span>
              <span className="font-semibold text-slate-900">{analysis.readinessScore}/100</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden">
              <div
                className={`h-3 rounded-full transition-all duration-700 ease-out ${getReadinessColor(analysis.readinessScore)}`}
                style={{ width: `${analysis.readinessScore}%` }}
              ></div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Strengths */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm border border-slate-200/50 p-6">
            <h3 className="text-xl font-semibold text-slate-900 mb-4 flex items-center">
              <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mr-3">
                <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              Strengths
            </h3>
            <ul className="space-y-3">
              {analysis.strengths.map((strength, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-green-500 mr-3 mt-1">•</span>
                  <span className="text-slate-700 leading-relaxed">{strength}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Weaknesses */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm border border-slate-200/50 p-6">
            <h3 className="text-xl font-semibold text-slate-900 mb-4 flex items-center">
              <div className="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center mr-3">
                <svg className="w-5 h-5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              Areas for Improvement
            </h3>
            <ul className="space-y-3">
              {analysis.weaknesses.map((weakness, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-yellow-500 mr-3 mt-1">•</span>
                  <span className="text-slate-700 leading-relaxed">{weakness}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Risks */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm border border-slate-200/50 p-6 mb-8">
          <h3 className="text-xl font-semibold text-slate-900 mb-4 flex items-center">
            <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center mr-3">
              <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            Risks & Gaps
          </h3>
          <ul className="space-y-3">
            {analysis.risks.map((risk, index) => (
              <li key={index} className="flex items-start">
                <span className="text-red-500 mr-3 mt-1">•</span>
                <span className="text-slate-700 leading-relaxed">{risk}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Eligibility Insights */}
        {analysis.eligibilityInsights && analysis.eligibilityInsights.length > 0 && (
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm border border-slate-200/50 p-6 mb-8">
            <h3 className="text-xl font-semibold text-slate-900 mb-4 flex items-center">
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              Eligibility Insights
            </h3>
            <ul className="space-y-3">
              {analysis.eligibilityInsights.map((insight, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-blue-500 mr-3 mt-1">•</span>
                  <span className="text-slate-700 leading-relaxed">{insight}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* College Shortlist */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm border border-slate-200/50 p-6 mb-8">
          <h3 className="text-2xl font-semibold text-slate-900 mb-6">
            Recommended College Shortlist
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {/* Safe Schools */}
            <div className="border-2 border-green-200 rounded-xl p-5 bg-green-50/50">
              <h4 className="font-semibold text-green-700 mb-3 flex items-center">
                <div className="w-6 h-6 bg-green-200 rounded-lg flex items-center justify-center mr-2">
                  <div className="w-3 h-3 bg-green-600 rounded-full"></div>
                </div>
                Safe Schools
              </h4>
              <ul className="space-y-2">
                {analysis.shortlist.safe.map((school, index) => (
                  <li key={index} className="text-sm text-slate-700 leading-relaxed">
                    • {school}
                  </li>
                ))}
              </ul>
            </div>

            {/* Fit Schools */}
            <div className="border-2 border-blue-200 rounded-xl p-5 bg-blue-50/50">
              <h4 className="font-semibold text-blue-700 mb-3 flex items-center">
                <div className="w-6 h-6 bg-blue-200 rounded-lg flex items-center justify-center mr-2">
                  <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                </div>
                Fit Schools
              </h4>
              <ul className="space-y-2">
                {analysis.shortlist.fit.map((school, index) => (
                  <li key={index} className="text-sm text-slate-700 leading-relaxed">
                    • {school}
                  </li>
                ))}
              </ul>
            </div>

            {/* Ambitious Schools */}
            <div className="border-2 border-purple-200 rounded-xl p-5 bg-purple-50/50">
              <h4 className="font-semibold text-purple-700 mb-3 flex items-center">
                <div className="w-6 h-6 bg-purple-200 rounded-lg flex items-center justify-center mr-2">
                  <div className="w-3 h-3 bg-purple-600 rounded-full"></div>
                </div>
                Ambitious Schools
              </h4>
              <ul className="space-y-2">
                {analysis.shortlist.ambitious.map((school, index) => (
                  <li key={index} className="text-sm text-slate-700 leading-relaxed">
                    • {school}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Action Plan */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm border border-slate-200/50 p-6 mb-8">
          <h3 className="text-2xl font-semibold text-slate-900 mb-6">
            Recommended Action Plan
          </h3>
          <div className="space-y-4">
            {analysis.actionPlan.map((action, index) => (
              <div
                key={index}
                className={`border-l-4 p-5 rounded-xl transition-all duration-200 hover:shadow-md ${
                  action.priority === 'high'
                    ? 'border-red-400 bg-red-50/50'
                    : action.priority === 'medium'
                    ? 'border-yellow-400 bg-yellow-50/50'
                    : 'border-blue-400 bg-blue-50/50'
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-semibold text-slate-900">{action.title}</h4>
                  <span
                    className={`px-3 py-1 rounded-lg text-xs font-medium ${
                      action.priority === 'high'
                        ? 'bg-red-100 text-red-700'
                        : action.priority === 'medium'
                        ? 'bg-yellow-100 text-yellow-700'
                        : 'bg-blue-100 text-blue-700'
                    }`}
                  >
                    {action.priority.toUpperCase()}
                  </span>
                </div>
                <p className="text-slate-700 mb-2 leading-relaxed">{action.description}</p>
                <p className="text-sm text-slate-600">
                  <strong>Timeline:</strong> {action.timeline}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex gap-4 justify-center">
          <Link
            href="/onboard"
            className="px-6 py-3 bg-white text-slate-700 rounded-xl border border-slate-200 hover:bg-slate-50 hover:border-slate-300 transition-all duration-200 shadow-sm hover:shadow-md"
          >
            Create New Evaluation
          </Link>
          <button
            onClick={() => window.print()}
            className="px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-xl hover:from-blue-600 hover:to-indigo-700 transition-all duration-200 shadow-md hover:shadow-lg"
          >
            Print Report
          </button>
        </div>
      </div>
    </div>
  )
}

export default function ResultsPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-2 border-slate-300 border-t-blue-500 mx-auto mb-4"></div>
          <p className="text-slate-600">Loading...</p>
        </div>
      </div>
    }>
      <ResultsContent />
    </Suspense>
  )
}
