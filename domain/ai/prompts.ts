/**
 * AI Prompt Templates for Profile Analysis
 * 
 * TODO: Refine prompts based on real-world testing
 * TODO: Add few-shot examples for better consistency
 * TODO: Implement prompt versioning for A/B testing
 */

import { StudentProfileInput } from '@/types/analysis'

export function buildProfileAnalysisPrompt(profile: StudentProfileInput): string {
  // Build education summary
  const educationSummary = profile.education?.map((edu, idx) => {
    return `Education ${idx + 1}:
  - Degree: ${edu.degreeType || 'Not specified'}
  - Scoring: ${edu.scoringMechanism || 'Not specified'} - ${edu.score || 'N/A'}
  - Years: ${edu.startYear || 'N/A'} to ${edu.endYear || 'N/A'}
  - Standard Exam: ${edu.standardExam || 'None'} (${edu.standardExamScore || 'N/A'}, ${edu.standardExamYear || 'N/A'})
  - Language Exam: ${edu.languageExam || 'None'} (${edu.languageExamScore || 'N/A'}, ${edu.languageExamYear || 'N/A'})`
  }).join('\n\n') || 'No education entries provided'

  // Build work experience summary
  const workExpSummary = profile.workExperience?.map((work, idx) => {
    return `Work Experience ${idx + 1}:
  - Years: ${work.startYear || 'N/A'} to ${work.endYear || 'N/A'}
  - Role: ${work.roleDescription || 'Not specified'}`
  }).join('\n\n') || 'No work experience provided'

  // Build internships summary
  const internshipsSummary = profile.internships?.map((intern, idx) => {
    return `Internship ${idx + 1}:
  - Years: ${intern.startYear || 'N/A'} to ${intern.endYear || 'N/A'}
  - Role: ${intern.roleDescription || 'Not specified'}`
  }).join('\n\n') || 'No internships provided'

  // Build extracurriculars summary
  const extracurricularsSummary = profile.extracurriculars?.map((extra, idx) => {
    return `Activity ${idx + 1}: ${extra.title || 'Untitled'}
  - Years: ${extra.startYear || 'N/A'} to ${extra.endYear || 'N/A'}
  - Description: ${extra.description || 'Not specified'}`
  }).join('\n\n') || 'No extracurricular activities provided'

  return `You are an expert college admissions counselor analyzing a student's profile. 
Provide a comprehensive, honest, and actionable evaluation that considers BOTH the student's profile 
AND their target schools' requirements, characteristics, and typical admitted student profiles.

STUDENT PROFILE:
${profile.name ? `- Name: ${profile.name}` : ''}
${profile.email ? `- Email: ${profile.email}` : ''}
${profile.phone ? `- Phone: ${profile.phone}` : ''}
${profile.age ? `- Age: ${profile.age}` : ''}
${profile.linkedinUrl ? `- LinkedIn Profile: ${profile.linkedinUrl} (Use this LinkedIn profile data to enhance your analysis of their professional background, work experience, skills, and achievements)` : ''}
${profile.linkedProfileId ? `- Linked Profile ID: ${profile.linkedProfileId}` : ''}

EDUCATION:
${educationSummary}

WORK EXPERIENCE:
${workExpSummary}

INTERNSHIPS:
${internshipsSummary}

EXTRACURRICULAR ACTIVITIES:
${extracurricularsSummary}

TARGET INFORMATION:
${profile.courses?.length ? `- Target Courses: ${profile.courses.join(', ')}` : '- Target Courses: Not specified'}
${profile.countries?.length ? `- Target Countries: ${profile.countries.join(', ')}` : '- Target Countries: Not specified'}
${profile.colleges?.length ? `- Target Colleges: ${profile.colleges.join(', ')}` : '- Target Colleges: Not specified'}
${profile.budget ? `- Budget: ₹${profile.budget.toLocaleString()} INR` : '- Budget: Not specified'}
${profile.goals?.filter(g => g).length ? `- Goals:\n${profile.goals.filter(g => g).map((g, i) => `  ${i + 1}. ${g}`).join('\n')}` : '- Goals: Not specified'}

CRITICAL ANALYSIS REQUIREMENTS:

1. TARGET SCHOOL ANALYSIS (if target colleges are specified):
   For EACH target college the student mentioned, analyze:
   - Typical admission requirements (GPA, test scores, prerequisites)
   - Typical admitted student profile characteristics
   - How the student's profile compares to these requirements
   - Match probability and categorization (Safe/Fit/Ambitious)
   - Specific gaps between student profile and school requirements
   - Strengths that align with what the school values

2. Profile Competitiveness: Rate as "Highly Competitive", "Competitive", "Moderate", or "Needs Improvement"
   This should consider BOTH the student's absolute profile strength AND their competitiveness 
   relative to their target schools.

3. Academic Strengths: List 3-5 specific academic strengths that are relevant to their target schools/courses

4. Academic Weaknesses: List 3-5 specific areas needing improvement, especially those that are critical 
   for their target schools/courses

5. Eligibility Insights: Identify key eligibility factors and requirements, with specific focus on:
   - Requirements for their target countries
   - Requirements for their target courses
   - Requirements for their target colleges (if specified)

6. Risks & Gaps: List 3-5 potential risks or gaps in the application, specifically highlighting:
   - Gaps between student profile and target school requirements
   - Missing prerequisites for target courses
   - Budget constraints relative to target countries/colleges

7. College Shortlist: Provide colleges in each category based on BOTH:
   - The student's target preferences (courses, countries, colleges)
   - The student's actual profile strength and match probability
   
   Categories:
   - Safe: High acceptance probability (>70%) - Profile significantly exceeds typical requirements
   - Fit: Good match (40-70% acceptance probability) - Profile aligns well with typical requirements
   - Ambitious: Reach schools (<40% acceptance probability) - Profile is below or at the lower end of typical requirements
   
   IMPORTANT: 
   - If target colleges are specified, categorize them into Safe/Fit/Ambitious based on profile match
   - Include target colleges in the appropriate category
   - Add additional recommendations beyond target colleges if needed to reach 5-7 per category
   - Consider budget constraints when recommending colleges

8. Readiness Score: Integer from 0-100 representing overall application readiness
   This should consider:
   - Absolute profile strength (40% weight)
   - Match with target schools' requirements (40% weight)
   - Completeness of application materials (20% weight)

9. Action Plan: Provide 5-7 prioritized action items with:
   - Priority level (high/medium/low)
   - Title
   - Description (specifically mention if it addresses gaps with target schools)
   - Timeline
   
   Prioritize actions that:
   - Address critical gaps for target schools
   - Improve competitiveness for target courses/countries
   - Are time-sensitive for application deadlines

RESPONSE FORMAT (JSON only, no markdown):
{
  "competitiveness": "string",
  "strengths": ["string"],
  "weaknesses": ["string"],
  "risks": ["string"],
  "eligibilityInsights": ["string"],
  "shortlist": {
    "safe": ["string"],
    "fit": ["string"],
    "ambitious": ["string"]
  },
  "readinessScore": number,
  "actionPlan": [
    {
      "priority": "high" | "medium" | "low",
      "title": "string",
      "description": "string",
      "timeline": "string"
    }
  ]
}

ANALYSIS APPROACH:
- Compare student profile against typical requirements for their target schools
- If no target schools specified, use their target courses/countries to infer appropriate schools
- Be specific about how each aspect of their profile (GPA, test scores, experience) aligns with target school expectations
- Provide realistic assessments - don't overestimate or underestimate match probability
- Consider regional differences (e.g., US vs UK vs Indian admission systems)
- Factor in budget constraints when categorizing schools

Be specific, realistic, and constructive. Focus on actionable insights that help the student understand their position relative to their target schools.`
}

/**
 * Generate detailed analysis for counselor view
 */
export function buildDetailedAnalysisPrompt(profile: StudentProfileInput, existingAnalysis: any): string {
  return `You are an expert college admissions counselor providing a DEEP, DETAILED analysis of a student's profile.

STUDENT PROFILE:
${JSON.stringify(profile, null, 2)}

EXISTING ANALYSIS SUMMARY:
${JSON.stringify(existingAnalysis, null, 2)}

Provide an EXTENSIVE, IN-DEPTH analysis covering:

1. COMPREHENSIVE PROFILE BREAKDOWN:
   - Detailed academic trajectory analysis
   - Work experience impact on applications
   - Extracurricular depth and leadership demonstration
   - Unique selling points and differentiators

2. TARGET SCHOOL DEEP DIVE:
   For each target school, provide:
   - Detailed admission statistics and requirements
   - How student compares percentile-wise to admitted students
   - Specific program fit analysis
   - Cultural and academic alignment

3. COMPETITIVE POSITIONING:
   - Where student stands in applicant pool
   - Strengths that stand out
   - Weaknesses that need addressing
   - How to position unique background

4. STRATEGIC RECOMMENDATIONS:
   - Detailed action items with rationale
   - Timeline-specific recommendations
   - Risk mitigation strategies
   - Opportunity maximization strategies

5. APPLICATION STRATEGY:
   - Which schools to prioritize
   - Application timing recommendations
   - Scholarship opportunities
   - Financial aid strategy

RESPONSE FORMAT (JSON only):
{
  "comprehensiveBreakdown": {
    "academicTrajectory": "detailed string",
    "workExperienceImpact": "detailed string",
    "extracurricularDepth": "detailed string",
    "uniqueSellingPoints": ["string"]
  },
  "targetSchoolAnalysis": [
    {
      "school": "string",
      "admissionStats": "string",
      "percentileComparison": "string",
      "programFit": "string",
      "alignment": "string"
    }
  ],
  "competitivePositioning": {
    "applicantPoolPosition": "string",
    "standoutStrengths": ["string"],
    "criticalWeaknesses": ["string"],
    "positioningStrategy": "string"
  },
  "strategicRecommendations": {
    "actionItems": [
      {
        "title": "string",
        "description": "string",
        "rationale": "string",
        "timeline": "string",
        "priority": "high" | "medium" | "low"
      }
    ],
    "riskMitigation": ["string"],
    "opportunityMaximization": ["string"]
  },
  "applicationStrategy": {
    "prioritySchools": ["string"],
    "timingRecommendations": "string",
    "scholarshipOpportunities": ["string"],
    "financialAidStrategy": "string"
  }
}

Be extremely detailed, specific, and actionable. Provide insights that go beyond surface-level analysis.`
}

/**
 * Generate essay questions with approach and sample
 */
export function buildEssayQuestionsPrompt(profile: StudentProfileInput, existingAnalysis: any): string {
  return `You are an expert college admissions counselor helping a student craft compelling application essays.

STUDENT PROFILE:
${JSON.stringify(profile, null, 2)}

EXISTING ANALYSIS:
${JSON.stringify(existingAnalysis, null, 2)}

Generate 5 potential essay questions that would be highly effective for this student's profile, along with:
1. A strategic approach for answering each question
2. A sample essay response (500-700 words) that authentically represents the student

REQUIREMENTS:
- Questions should highlight the student's unique strengths and experiences
- Questions should address any weaknesses or gaps in the profile
- Questions should align with their target schools' values
- Sample essays should be authentic, compelling, and well-structured
- Each essay should tell a specific story that reveals character, growth, or impact

RESPONSE FORMAT (JSON only):
{
  "essayQuestions": [
    {
      "question": "string",
      "rationale": "Why this question is effective for this student",
      "approach": {
        "keyPoints": ["string"],
        "structure": "string",
        "tone": "string",
        "whatToHighlight": ["string"],
        "whatToAvoid": ["string"]
      },
      "sampleEssay": "Full essay text (500-700 words)"
    }
  ]
}

Make the essays authentic, specific, and compelling. They should feel personal and genuine, not generic.`
}

/**
 * Generate SOP (Statement of Purpose) approach and sample
 */
export function buildSOPPrompt(profile: StudentProfileInput, existingAnalysis: any): string {
  return `You are an expert graduate school admissions counselor helping a student write a compelling Statement of Purpose (SOP).

STUDENT PROFILE:
${JSON.stringify(profile, null, 2)}

EXISTING ANALYSIS:
${JSON.stringify(existingAnalysis, null, 2)}

Generate a comprehensive SOP strategy and sample for this student, including:

1. SOP STRUCTURE APPROACH:
   - How to organize the SOP
   - Key sections and their purpose
   - Word count recommendations per section

2. CONTENT STRATEGY:
   - What to emphasize based on their profile
   - How to address gaps or weaknesses
   - How to connect past experiences to future goals
   - How to demonstrate fit with target programs

3. TONE AND STYLE:
   - Appropriate tone for their field
   - Writing style recommendations
   - What makes a compelling SOP in their discipline

4. SAMPLE SOP:
   - A complete, well-written SOP (800-1200 words)
   - Should be specific to their profile and goals
   - Should demonstrate clear academic and career trajectory
   - Should show passion and purpose

RESPONSE FORMAT (JSON only):
{
  "sopApproach": {
    "structure": {
      "introduction": {
        "purpose": "string",
        "wordCount": "string",
        "keyElements": ["string"]
      },
      "academicBackground": {
        "purpose": "string",
        "wordCount": "string",
        "keyElements": ["string"]
      },
      "researchExperience": {
        "purpose": "string",
        "wordCount": "string",
        "keyElements": ["string"]
      },
      "careerGoals": {
        "purpose": "string",
        "wordCount": "string",
        "keyElements": ["string"]
      },
      "whyThisProgram": {
        "purpose": "string",
        "wordCount": "string",
        "keyElements": ["string"]
      },
      "conclusion": {
        "purpose": "string",
        "wordCount": "string",
        "keyElements": ["string"]
      }
    },
    "contentStrategy": {
      "emphasize": ["string"],
      "addressGaps": "string",
      "connectExperiences": "string",
      "demonstrateFit": "string"
    },
    "toneAndStyle": {
      "recommendedTone": "string",
      "writingStyle": "string",
      "disciplineSpecificTips": "string"
    }
  },
  "sampleSOP": "Complete SOP text (800-1200 words)"
}

Make the SOP compelling, specific, and authentic. It should clearly articulate why the student is pursuing graduate study and why they're a strong fit for their target programs.`
}

