import { StudentProfileInput, ProfileAnalysis } from '@/types/analysis'

export interface CounselorProfile {
  id: string
  profile: StudentProfileInput
  analysis: ProfileAnalysis
}

export const counselorProfiles: CounselorProfile[] = [
  {
    id: 'profile-1',
    profile: {
      name: 'Priya Sharma',
      age: 22,
      email: 'priya.sharma@example.com',
      courses: ['Computer Science', 'Engineering'],
      countries: ['United States', 'Canada'],
      colleges: ['MIT', 'Stanford University', 'UC Berkeley'],
      budget: 5000000,
      goals: [
        'Pursue MS in Computer Science with focus on AI/ML',
        'Work in tech industry after graduation',
        'Build expertise in machine learning algorithms',
        'Contribute to open-source AI projects',
        'Eventually pursue PhD in AI'
      ],
      education: [
        {
          degreeType: 'Undergrad',
          scoringMechanism: 'CGPA - 10',
          score: 9.2,
          startYear: 2019,
          endYear: 2023,
          standardExam: 'GRE',
          standardExamScore: 325,
          standardExamYear: 2023,
          languageExam: 'TOEFL',
          languageExamScore: 110,
          languageExamYear: 2023
        }
      ],
      internships: [
        {
          startYear: 2022,
          endYear: 2022,
          roleDescription: 'Software Engineering Intern at Google - Worked on machine learning models for search optimization'
        }
      ],
      workExperience: [],
      extracurriculars: [
        {
          startYear: 2020,
          endYear: 2023,
          title: 'AI Research Club President',
          description: 'Led a team of 30 students working on AI projects, organized workshops and hackathons'
        }
      ]
    },
    analysis: {
      competitiveness: 'Highly Competitive',
      readinessScore: 85,
      strengths: [
        'Strong academic record with 9.2 CGPA',
        'Excellent GRE score (325) and TOEFL (110)',
        'Relevant internship experience at top tech company',
        'Leadership experience in AI research club',
        'Clear career goals aligned with target programs'
      ],
      weaknesses: [
        'Limited research publications',
        'Could benefit from more technical projects',
        'No work experience post-graduation'
      ],
      risks: [
        'High competition for target schools (MIT, Stanford)',
        'Need to strengthen research profile',
        'Budget may be tight for US universities'
      ],
      eligibilityInsights: [
        'Meets all academic requirements for target programs',
        'Strong test scores position well for top-tier schools',
        'Internship experience adds practical value to application'
      ],
      shortlist: {
        safe: ['Arizona State University', 'Northeastern University'],
        fit: ['UC Berkeley', 'Carnegie Mellon University', 'University of Washington'],
        ambitious: ['MIT', 'Stanford University', 'UC Berkeley (PhD track)']
      },
      actionPlan: [
        {
          priority: 'high',
          title: 'Strengthen Research Profile',
          description: 'Publish research paper or contribute to open-source AI projects',
          timeline: '3-4 months'
        },
        {
          priority: 'high',
          title: 'Prepare Strong SOP',
          description: 'Highlight AI research interests and career goals',
          timeline: '2-3 months'
        },
        {
          priority: 'medium',
          title: 'Secure Strong Recommendations',
          description: 'Get letters from professors and internship supervisor',
          timeline: '1-2 months'
        }
      ]
    }
  },
  {
    id: 'profile-2',
    profile: {
      name: 'Rahul Patel',
      age: 21,
      email: 'rahul.patel@example.com',
      courses: ['Business Administration', 'MBA'],
      countries: ['United States', 'United Kingdom'],
      colleges: ['Harvard Business School', 'Wharton', 'INSEAD'],
      budget: 8000000,
      goals: [
        'Pursue MBA from top business school',
        'Transition to consulting or investment banking',
        'Build strong professional network',
        'Develop leadership and management skills',
        'Start own venture after MBA'
      ],
      education: [
        {
          degreeType: 'Undergrad',
          scoringMechanism: 'CGPA - 10',
          score: 8.8,
          startYear: 2020,
          endYear: 2024,
          standardExam: 'GMAT',
          standardExamScore: 720,
          standardExamYear: 2024,
          languageExam: 'IELTS',
          languageExamScore: 8.0,
          languageExamYear: 2024
        }
      ],
      workExperience: [
        {
          startYear: 2024,
          endYear: 2024,
          roleDescription: 'Business Analyst at McKinsey & Company - Working on strategy consulting projects for Fortune 500 companies'
        }
      ],
      internships: [
        {
          startYear: 2023,
          endYear: 2023,
          roleDescription: 'Summer Intern at Goldman Sachs - Investment Banking division'
        }
      ],
      extracurriculars: [
        {
          startYear: 2021,
          endYear: 2024,
          title: 'Student Council President',
          description: 'Led student government, organized major campus events, managed budget of ₹5 lakhs'
        }
      ]
    },
    analysis: {
      competitiveness: 'Competitive',
      readinessScore: 78,
      strengths: [
        'Strong GMAT score (720)',
        'Prestigious work experience at McKinsey',
        'Investment banking internship at Goldman Sachs',
        'Leadership experience as Student Council President',
        'Clear career transition goals'
      ],
      weaknesses: [
        'Limited work experience (recent graduate)',
        'GPA could be higher for top MBA programs',
        'No entrepreneurial experience yet'
      ],
      risks: [
        'Top MBA programs prefer candidates with 3-5 years work experience',
        'Competition is extremely high for HBS and Wharton',
        'Need to demonstrate impact in current role'
      ],
      eligibilityInsights: [
        'GMAT score is competitive for top programs',
        'Work experience at prestigious firm is valuable',
        'Leadership experience demonstrates potential',
        'May need to wait 1-2 years for optimal application timing'
      ],
      shortlist: {
        safe: ['ISB Hyderabad', 'IIM Ahmedabad (PGPX)'],
        fit: ['INSEAD', 'London Business School', 'Kellogg'],
        ambitious: ['Harvard Business School', 'Wharton', 'Stanford GSB']
      },
      actionPlan: [
        {
          priority: 'high',
          title: 'Build Work Experience',
          description: 'Continue at McKinsey for 1-2 more years to strengthen profile',
          timeline: '12-24 months'
        },
        {
          priority: 'high',
          title: 'Demonstrate Impact',
          description: 'Take on leadership roles and measurable impact in current position',
          timeline: 'Ongoing'
        },
        {
          priority: 'medium',
          title: 'Prepare for Interviews',
          description: 'Practice case interviews and behavioral questions',
          timeline: '3-6 months before application'
        }
      ]
    }
  },
  {
    id: 'profile-3',
    profile: {
      name: 'Ananya Reddy',
      age: 20,
      email: 'ananya.reddy@example.com',
      courses: ['Medicine', 'Pre-Med'],
      countries: ['United States', 'United Kingdom', 'Australia'],
      colleges: ['Johns Hopkins', 'Harvard Medical School', 'Oxford'],
      budget: 12000000,
      goals: [
        'Pursue MD program',
        'Specialize in cardiology',
        'Conduct medical research',
        'Work in underserved communities',
        'Contribute to medical innovation'
      ],
      education: [
        {
          degreeType: 'Undergrad',
          scoringMechanism: 'CGPA - 10',
          score: 9.5,
          startYear: 2021,
          endYear: 2025,
          standardExam: 'MCAT',
          standardExamScore: 518,
          standardExamYear: 2024,
          languageExam: 'IELTS',
          languageExamScore: 8.5,
          languageExamYear: 2024
        }
      ],
      internships: [],
      workExperience: [],
      extracurriculars: [
        {
          startYear: 2022,
          endYear: 2024,
          title: 'Medical Research Assistant',
          description: 'Assisted in cardiology research, co-authored 2 papers in medical journals'
        },
        {
          startYear: 2021,
          endYear: 2024,
          title: 'Volunteer at Free Health Clinic',
          description: 'Volunteered 200+ hours providing basic healthcare to underserved communities'
        }
      ]
    },
    analysis: {
      competitiveness: 'Highly Competitive',
      readinessScore: 88,
      strengths: [
        'Exceptional GPA (9.5)',
        'Strong MCAT score (518)',
        'Research experience with publications',
        'Significant volunteer work in healthcare',
        'Clear passion for medicine and service'
      ],
      weaknesses: [
        'No clinical shadowing experience yet',
        'Could benefit from more leadership roles',
        'Limited international exposure'
      ],
      risks: [
        'Medical school admissions are extremely competitive',
        'International students face additional challenges',
        'High cost of medical education',
        'Need strong letters of recommendation from physicians'
      ],
      eligibilityInsights: [
        'MCAT score is competitive for top medical schools',
        'Research publications strengthen application significantly',
        'Volunteer work demonstrates commitment to service',
        'May need to complete prerequisite courses for US medical schools'
      ],
      shortlist: {
        safe: ['St. George\'s University', 'Ross University'],
        fit: ['Johns Hopkins', 'Mayo Clinic', 'Duke University'],
        ambitious: ['Harvard Medical School', 'Johns Hopkins', 'Oxford']
      },
      actionPlan: [
        {
          priority: 'high',
          title: 'Clinical Shadowing',
          description: 'Shadow physicians in different specialties, especially cardiology',
          timeline: '6-12 months'
        },
        {
          priority: 'high',
          title: 'Secure Strong Recommendations',
          description: 'Get letters from research supervisor, physicians, and professors',
          timeline: '3-6 months'
        },
        {
          priority: 'medium',
          title: 'Complete Prerequisites',
          description: 'Ensure all required courses are completed for target schools',
          timeline: 'Before application deadline'
        }
      ]
    }
  },
  {
    id: 'profile-4',
    profile: {
      name: 'Arjun Mehta',
      age: 23,
      email: 'arjun.mehta@example.com',
      courses: ['Engineering', 'Mechanical Engineering'],
      countries: ['Germany', 'Netherlands', 'Singapore'],
      colleges: ['TU Munich', 'ETH Zurich', 'NUS Singapore'],
      budget: 3000000,
      goals: [
        'Pursue MS in Mechanical Engineering',
        'Focus on automotive engineering',
        'Work in automotive industry',
        'Learn German language',
        'Gain international experience'
      ],
      education: [
        {
          degreeType: 'Undergrad',
          scoringMechanism: 'CGPA - 10',
          score: 8.5,
          startYear: 2019,
          endYear: 2023,
          standardExam: 'GRE',
          standardExamScore: 315,
          standardExamYear: 2023,
          languageExam: 'IELTS',
          languageExamScore: 7.5,
          languageExamYear: 2023
        }
      ],
      workExperience: [
        {
          startYear: 2023,
          endYear: 2024,
          roleDescription: 'Design Engineer at Tata Motors - Working on electric vehicle design'
        }
      ],
      internships: [
        {
          startYear: 2022,
          endYear: 2022,
          roleDescription: 'Intern at Mahindra & Mahindra - Automotive design team'
        }
      ],
      extracurriculars: [
        {
          startYear: 2020,
          endYear: 2023,
          title: 'Formula Student Team Member',
          description: 'Designed and built race car, participated in international competitions'
        }
      ]
    },
    analysis: {
      competitiveness: 'Competitive',
      readinessScore: 72,
      strengths: [
        'Relevant work experience in automotive industry',
        'Practical experience with Formula Student',
        'Clear focus on automotive engineering',
        'Good academic record',
        'Budget-friendly target countries'
      ],
      weaknesses: [
        'GRE score could be higher for top programs',
        'IELTS score may need improvement for some programs',
        'Limited research experience',
        'No German language proficiency yet'
      ],
      risks: [
        'Language barrier for German programs',
        'Competition for ETH Zurich and TU Munich',
        'Need to demonstrate research potential',
        'Budget constraints for some programs'
      ],
      eligibilityInsights: [
        'Work experience strengthens application',
        'Formula Student experience is highly valued',
        'German programs may require language proficiency',
        'Singapore programs are more accessible'
      ],
      shortlist: {
        safe: ['NUS Singapore', 'NTU Singapore'],
        fit: ['TU Munich', 'TU Delft', 'University of Stuttgart'],
        ambitious: ['ETH Zurich', 'TU Munich (PhD track)', 'Imperial College London']
      },
      actionPlan: [
        {
          priority: 'high',
          title: 'Learn German',
          description: 'Start German language courses, aim for B2 level',
          timeline: '6-12 months'
        },
        {
          priority: 'high',
          title: 'Improve Test Scores',
          description: 'Retake GRE if targeting top programs, improve IELTS if needed',
          timeline: '3-6 months'
        },
        {
          priority: 'medium',
          title: 'Research Experience',
          description: 'Engage in research projects or publish technical papers',
          timeline: '6-12 months'
        }
      ]
    }
  },
  {
    id: 'profile-5',
    profile: {
      name: 'Sneha Kapoor',
      age: 22,
      email: 'sneha.kapoor@example.com',
      courses: ['Arts', 'Psychology'],
      countries: ['United States', 'Canada'],
      colleges: ['Yale', 'Harvard', 'University of Toronto'],
      budget: 4000000,
      goals: [
        'Pursue PhD in Clinical Psychology',
        'Conduct research on mental health',
        'Work as licensed psychologist',
        'Contribute to mental health awareness',
        'Publish research in psychology journals'
      ],
      education: [
        {
          degreeType: 'Undergrad',
          scoringMechanism: 'CGPA - 10',
          score: 9.0,
          startYear: 2020,
          endYear: 2024,
          standardExam: 'GRE',
          standardExamScore: 320,
          standardExamYear: 2024,
          languageExam: 'TOEFL',
          languageExamScore: 105,
          languageExamYear: 2024
        }
      ],
      internships: [
        {
          startYear: 2023,
          endYear: 2023,
          roleDescription: 'Research Intern at NIMHANS - Assisted in clinical psychology research'
        }
      ],
      workExperience: [],
      extracurriculars: [
        {
          startYear: 2021,
          endYear: 2024,
          title: 'Mental Health Awareness Campaign Leader',
          description: 'Organized workshops and awareness programs on mental health, reached 5000+ students'
        },
        {
          startYear: 2022,
          endYear: 2024,
          title: 'Research Assistant',
          description: 'Assisted professor in psychology research, co-authored 1 paper'
        }
      ]
    },
    analysis: {
      competitiveness: 'Competitive',
      readinessScore: 75,
      strengths: [
        'Strong academic record (9.0 CGPA)',
        'Good GRE score (320)',
        'Relevant research experience',
        'Demonstrated commitment to mental health',
        'Research publications'
      ],
      weaknesses: [
        'Limited clinical experience',
        'No work experience',
        'Could benefit from more research publications',
        'Need stronger research fit with target programs'
      ],
      risks: [
        'PhD programs are extremely competitive',
        'Need to identify specific research interests and faculty matches',
        'Clinical psychology programs require strong research background',
        'Funding may be limited for international students'
      ],
      eligibilityInsights: [
        'Research experience is crucial for PhD applications',
        'Need to demonstrate clear research interests',
        'Strong letters from research supervisors are essential',
        'Clinical experience would strengthen application'
      ],
      shortlist: {
        safe: ['University of Toronto', 'McGill University'],
        fit: ['Yale', 'University of Pennsylvania', 'UCLA'],
        ambitious: ['Harvard', 'Yale (Clinical Psychology)', 'Stanford']
      },
      actionPlan: [
        {
          priority: 'high',
          title: 'Identify Research Fit',
          description: 'Research faculty at target schools, identify potential advisors',
          timeline: '2-3 months'
        },
        {
          priority: 'high',
          title: 'Strengthen Research Profile',
          description: 'Publish more papers, present at conferences',
          timeline: '6-12 months'
        },
        {
          priority: 'medium',
          title: 'Clinical Experience',
          description: 'Gain experience in clinical settings or counseling',
          timeline: '6-12 months'
        }
      ]
    }
  },
  {
    id: 'profile-6',
    profile: {
      name: 'Vikram Singh',
      age: 24,
      email: 'vikram.singh@example.com',
      courses: ['Engineering', 'Data Science'],
      countries: ['United States', 'Canada'],
      colleges: ['Carnegie Mellon', 'UC Berkeley', 'University of Toronto'],
      budget: 6000000,
      goals: [
        'Pursue MS in Data Science',
        'Work as data scientist at tech company',
        'Build expertise in machine learning',
        'Transition from software engineering',
        'Work on impactful data projects'
      ],
      education: [
        {
          degreeType: 'Undergrad',
          scoringMechanism: 'CGPA - 10',
          score: 8.2,
          startYear: 2018,
          endYear: 2022,
          standardExam: 'GRE',
          standardExamScore: 318,
          standardExamYear: 2023,
          languageExam: 'TOEFL',
          languageExamScore: 108,
          languageExamYear: 2023
        }
      ],
      workExperience: [
        {
          startYear: 2022,
          endYear: 2024,
          roleDescription: 'Software Engineer at Infosys - Working on data analytics projects, built ML models for client solutions'
        }
      ],
      internships: [
        {
          startYear: 2021,
          endYear: 2021,
          roleDescription: 'Data Science Intern at Flipkart - Worked on recommendation systems'
        }
      ],
      extracurriculars: [
        {
          startYear: 2020,
          endYear: 2022,
          title: 'Kaggle Competitions',
          description: 'Participated in 10+ Kaggle competitions, achieved top 10% in 3 competitions'
        }
      ]
    },
    analysis: {
      competitiveness: 'Competitive',
      readinessScore: 70,
      strengths: [
        'Relevant work experience in data analytics',
        'Practical experience with ML models',
        'Kaggle competition achievements',
        'Clear career transition goals',
        'Good test scores'
      ],
      weaknesses: [
        'GPA could be higher for top programs',
        'Limited formal research experience',
        'No publications',
        'Work experience is in services, not product'
      ],
      risks: [
        'Top data science programs are very competitive',
        'Need to demonstrate strong quantitative skills',
        'Competition from candidates with stronger academic backgrounds',
        'Need to show research potential'
      ],
      eligibilityInsights: [
        'Work experience adds practical value',
        'Kaggle achievements demonstrate skills',
        'Need to highlight quantitative and programming skills',
        'Strong SOP explaining career transition is crucial'
      ],
      shortlist: {
        safe: ['Northeastern University', 'Arizona State University'],
        fit: ['University of Toronto', 'University of Washington', 'NYU'],
        ambitious: ['Carnegie Mellon', 'UC Berkeley', 'Stanford']
      },
      actionPlan: [
        {
          priority: 'high',
          title: 'Strengthen Academic Profile',
          description: 'Take online courses in advanced statistics and ML, get certificates',
          timeline: '3-6 months'
        },
        {
          priority: 'high',
          title: 'Build Portfolio',
          description: 'Create GitHub portfolio with data science projects',
          timeline: '3-6 months'
        },
        {
          priority: 'medium',
          title: 'Research Experience',
          description: 'Engage in research projects or contribute to open-source',
          timeline: '6-12 months'
        }
      ]
    }
  },
  {
    id: 'profile-7',
    profile: {
      name: 'Meera Nair',
      age: 21,
      email: 'meera.nair@example.com',
      courses: ['Science', 'Biotechnology'],
      countries: ['United States', 'United Kingdom'],
      colleges: ['MIT', 'Johns Hopkins', 'Imperial College'],
      budget: 7000000,
      goals: [
        'Pursue MS in Biotechnology',
        'Focus on pharmaceutical research',
        'Work in biotech industry',
        'Contribute to drug development',
        'Pursue PhD eventually'
      ],
      education: [
        {
          degreeType: 'Undergrad',
          scoringMechanism: 'CGPA - 10',
          score: 9.3,
          startYear: 2021,
          endYear: 2025,
          standardExam: 'GRE',
          standardExamScore: 328,
          standardExamYear: 2024,
          languageExam: 'TOEFL',
          languageExamScore: 112,
          languageExamYear: 2024
        }
      ],
      internships: [
        {
          startYear: 2023,
          endYear: 2023,
          roleDescription: 'Research Intern at Biocon - Worked on protein engineering projects'
        },
        {
          startYear: 2024,
          endYear: 2024,
          roleDescription: 'Summer Research at IIT Delhi - Biotechnology research lab'
        }
      ],
      workExperience: [],
      extracurriculars: [
        {
          startYear: 2022,
          endYear: 2025,
          title: 'Biotechnology Research Assistant',
          description: 'Assisted in research projects, co-authored 2 papers in biotech journals'
        }
      ]
    },
    analysis: {
      competitiveness: 'Highly Competitive',
      readinessScore: 87,
      strengths: [
        'Exceptional academic record (9.3 CGPA)',
        'Outstanding GRE score (328)',
        'Strong research experience with publications',
        'Relevant internships in biotech',
        'Clear research focus'
      ],
      weaknesses: [
        'No work experience',
        'Could benefit from more leadership roles',
        'Limited international exposure'
      ],
      risks: [
        'Top programs are extremely competitive',
        'Need strong research fit with target programs',
        'International students face funding challenges',
        'Need excellent letters of recommendation'
      ],
      eligibilityInsights: [
        'Strong academic and test scores position well',
        'Research publications significantly strengthen application',
        'Internship experience demonstrates practical skills',
        'Clear research interests are important for MS programs'
      ],
      shortlist: {
        safe: ['Purdue University', 'Penn State'],
        fit: ['Johns Hopkins', 'UC San Diego', 'Imperial College'],
        ambitious: ['MIT', 'Stanford', 'Harvard']
      },
      actionPlan: [
        {
          priority: 'high',
          title: 'Identify Research Fit',
          description: 'Research faculty and labs at target schools, identify potential advisors',
          timeline: '2-3 months'
        },
        {
          priority: 'high',
          title: 'Secure Strong Recommendations',
          description: 'Get letters from research supervisors and professors',
          timeline: '2-3 months'
        },
        {
          priority: 'medium',
          title: 'Apply for Scholarships',
          description: 'Research and apply for funding opportunities',
          timeline: '3-6 months'
        }
      ]
    }
  },
  {
    id: 'profile-8',
    profile: {
      name: 'Karan Malhotra',
      age: 25,
      email: 'karan.malhotra@example.com',
      courses: ['Engineering', 'Electrical Engineering'],
      countries: ['United States', 'Canada'],
      colleges: ['Georgia Tech', 'UT Austin', 'University of Waterloo'],
      budget: 5000000,
      goals: [
        'Pursue MS in Electrical Engineering',
        'Specialize in power systems',
        'Work in renewable energy sector',
        'Contribute to sustainable energy solutions',
        'Build expertise in smart grids'
      ],
      education: [
        {
          degreeType: 'Undergrad',
          scoringMechanism: 'CGPA - 10',
          score: 8.7,
          startYear: 2017,
          endYear: 2021,
          standardExam: 'GRE',
          standardExamScore: 312,
          standardExamYear: 2023,
          languageExam: 'IELTS',
          languageExamScore: 7.0,
          languageExamYear: 2023
        }
      ],
      workExperience: [
        {
          startYear: 2021,
          endYear: 2024,
          roleDescription: 'Electrical Engineer at Tata Power - Working on renewable energy projects, designed solar power systems'
        }
      ],
      internships: [
        {
          startYear: 2020,
          endYear: 2020,
          roleDescription: 'Intern at BHEL - Power systems division'
        }
      ],
      extracurriculars: [
        {
          startYear: 2019,
          endYear: 2021,
          title: 'IEEE Student Chapter Secretary',
          description: 'Organized technical workshops and competitions'
        }
      ]
    },
    analysis: {
      competitiveness: 'Moderate',
      readinessScore: 65,
      strengths: [
        'Relevant work experience in power systems',
        'Clear specialization focus',
        'Good academic record',
        'Practical engineering experience',
        'Industry knowledge'
      ],
      weaknesses: [
        'GRE score is below average for top programs',
        'IELTS score may need improvement',
        'Limited research experience',
        'No publications'
      ],
      risks: [
        'Test scores may limit options',
        'Top programs prefer research experience',
        'Competition from candidates with higher scores',
        'Need to demonstrate research potential'
      ],
      eligibilityInsights: [
        'Work experience is valuable but may not compensate for lower test scores',
        'Need to highlight practical engineering achievements',
        'Research experience would significantly strengthen application',
        'Consider retaking GRE for better options'
      ],
      shortlist: {
        safe: ['Arizona State University', 'University of Florida'],
        fit: ['University of Waterloo', 'Texas A&M', 'NC State'],
        ambitious: ['Georgia Tech', 'UT Austin', 'Purdue']
      },
      actionPlan: [
        {
          priority: 'high',
          title: 'Retake GRE',
          description: 'Aim for 320+ to improve chances at top programs',
          timeline: '3-6 months'
        },
        {
          priority: 'high',
          title: 'Improve IELTS',
          description: 'Retake IELTS to achieve 7.5+ for better options',
          timeline: '2-3 months'
        },
        {
          priority: 'medium',
          title: 'Research Experience',
          description: 'Engage in research projects or publish technical papers',
          timeline: '6-12 months'
        }
      ]
    }
  },
  {
    id: 'profile-9',
    profile: {
      name: 'Divya Iyer',
      age: 22,
      email: 'divya.iyer@example.com',
      courses: ['Arts', 'Journalism'],
      countries: ['United States', 'United Kingdom'],
      colleges: ['Columbia', 'NYU', 'LSE'],
      budget: 4500000,
      goals: [
        'Pursue MA in Journalism',
        'Work as investigative journalist',
        'Cover social justice issues',
        'Build media career',
        'Contribute to public discourse'
      ],
      education: [
        {
          degreeType: 'Undergrad',
          scoringMechanism: 'CGPA - 10',
          score: 8.9,
          startYear: 2020,
          endYear: 2024,
          standardExam: 'GRE',
          standardExamScore: 315,
          standardExamYear: 2024,
          languageExam: 'TOEFL',
          languageExamScore: 108,
          languageExamYear: 2024
        }
      ],
      internships: [
        {
          startYear: 2023,
          endYear: 2023,
          roleDescription: 'Editorial Intern at The Hindu - Wrote articles, conducted interviews'
        },
        {
          startYear: 2024,
          endYear: 2024,
          roleDescription: 'Summer Intern at BBC India - Assisted in news production'
        }
      ],
      workExperience: [],
      extracurriculars: [
        {
          startYear: 2021,
          endYear: 2024,
          title: 'College Magazine Editor-in-Chief',
          description: 'Led editorial team, published monthly magazine, won national journalism award'
        },
        {
          startYear: 2022,
          endYear: 2024,
          title: 'Blog Writer',
          description: 'Maintained blog on social issues, 10,000+ monthly readers'
        }
      ]
    },
    analysis: {
      competitiveness: 'Competitive',
      readinessScore: 73,
      strengths: [
        'Strong academic record',
        'Relevant internships at prestigious media organizations',
        'Editorial leadership experience',
        'Published writing portfolio',
        'Clear career goals'
      ],
      weaknesses: [
        'GRE score could be higher',
        'Limited professional work experience',
        'No international journalism experience',
        'Portfolio could be more diverse'
      ],
      risks: [
        'Journalism programs value writing samples highly',
        'Need strong portfolio of published work',
        'Competition from candidates with more experience',
        'Need to demonstrate commitment to journalism'
      ],
      eligibilityInsights: [
        'Internships at top media organizations are valuable',
        'Editorial experience demonstrates leadership',
        'Writing portfolio is crucial for application',
        'Need strong letters from journalism professionals'
      ],
      shortlist: {
        safe: ['University of Missouri', 'Arizona State University'],
        fit: ['NYU', 'Northwestern', 'LSE'],
        ambitious: ['Columbia', 'UC Berkeley', 'Northwestern (Medill)']
      },
      actionPlan: [
        {
          priority: 'high',
          title: 'Build Writing Portfolio',
          description: 'Publish more articles, create diverse portfolio of work',
          timeline: '6-12 months'
        },
        {
          priority: 'high',
          title: 'Secure Strong Recommendations',
          description: 'Get letters from internship supervisors and professors',
          timeline: '2-3 months'
        },
        {
          priority: 'medium',
          title: 'Improve GRE Score',
          description: 'Retake GRE focusing on verbal and writing sections',
          timeline: '3-6 months'
        }
      ]
    }
  },
  {
    id: 'profile-10',
    profile: {
      name: 'Aditya Verma',
      age: 23,
      email: 'aditya.verma@example.com',
      courses: ['Engineering', 'Aerospace Engineering'],
      countries: ['United States', 'Germany'],
      colleges: ['Georgia Tech', 'TU Delft', 'Purdue'],
      budget: 5500000,
      goals: [
        'Pursue MS in Aerospace Engineering',
        'Specialize in aircraft design',
        'Work in aerospace industry',
        'Contribute to sustainable aviation',
        'Build expertise in aerodynamics'
      ],
      education: [
        {
          degreeType: 'Undergrad',
          scoringMechanism: 'CGPA - 10',
          score: 8.6,
          startYear: 2019,
          endYear: 2023,
          standardExam: 'GRE',
          standardExamScore: 320,
          standardExamYear: 2023,
          languageExam: 'TOEFL',
          languageExamScore: 106,
          languageExamYear: 2023
        }
      ],
      workExperience: [
        {
          startYear: 2023,
          endYear: 2024,
          roleDescription: 'Aerospace Engineer at HAL - Working on aircraft design and testing'
        }
      ],
      internships: [
        {
          startYear: 2022,
          endYear: 2022,
          roleDescription: 'Intern at ISRO - Satellite design team'
        }
      ],
      extracurriculars: [
        {
          startYear: 2020,
          endYear: 2023,
          title: 'Aeromodelling Club President',
          description: 'Led team in designing and building RC aircraft, won national competition'
        }
      ]
    },
    analysis: {
      competitiveness: 'Competitive',
      readinessScore: 74,
      strengths: [
        'Relevant work experience at HAL',
        'Prestigious internship at ISRO',
        'Strong academic record',
        'Practical aeromodelling experience',
        'Good test scores'
      ],
      weaknesses: [
        'Limited research experience',
        'No publications',
        'Could benefit from more technical projects',
        'Work experience is relatively short'
      ],
      risks: [
        'Aerospace programs are competitive',
        'Top programs prefer research experience',
        'Need to demonstrate research potential',
        'International students face funding challenges'
      ],
      eligibilityInsights: [
        'Work experience at HAL and ISRO is highly valued',
        'Aeromodelling experience demonstrates practical skills',
        'Need to highlight technical achievements',
        'Research experience would strengthen application significantly'
      ],
      shortlist: {
        safe: ['University of Florida', 'Arizona State University'],
        fit: ['Purdue', 'TU Delft', 'University of Maryland'],
        ambitious: ['Georgia Tech', 'MIT', 'Stanford']
      },
      actionPlan: [
        {
          priority: 'high',
          title: 'Research Experience',
          description: 'Engage in research projects or publish technical papers',
          timeline: '6-12 months'
        },
        {
          priority: 'high',
          title: 'Build Technical Portfolio',
          description: 'Document design projects and technical achievements',
          timeline: '3-6 months'
        },
        {
          priority: 'medium',
          title: 'Identify Research Fit',
          description: 'Research faculty and labs at target schools',
          timeline: '2-3 months'
        }
      ]
    }
  }
]

