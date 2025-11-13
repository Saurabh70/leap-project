import Link from 'next/link'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="container mx-auto px-4 py-16">
        {/* Header */}
        <header className="mb-16">
          <nav className="flex justify-between items-center">
            <div className="text-2xl font-semibold text-slate-800 tracking-tight">Leap</div>
          </nav>
        </header>

        {/* Hero Section */}
        <main className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-light text-slate-900 mb-6 leading-tight">
            AI-Powered Admissions
            <br />
            <span className="font-semibold text-slate-800">Counseling</span>
          </h1>
          <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto leading-relaxed">
            Get instant personalized college admissions evaluations. 
            Understand your competitiveness, discover your best-fit schools, 
            and get a clear action plan—all in minutes.
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/onboard"
              className="px-8 py-4 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-xl text-lg font-medium hover:from-blue-600 hover:to-indigo-700 transition-all duration-300 shadow-md hover:shadow-lg"
            >
              Start Your Evaluation
            </Link>
            <Link
              href="/counselor"
              className="px-8 py-4 bg-white text-slate-700 rounded-xl text-lg font-medium border border-slate-200 hover:bg-slate-50 hover:border-slate-300 transition-all duration-200 shadow-sm hover:shadow-md"
            >
              For Counselors
            </Link>
          </div>
        </main>

        {/* Features Section */}
        <section className="mt-24 max-w-6xl mx-auto">
          <h2 className="text-3xl font-light text-center text-slate-900 mb-12">
            What You Get
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-sm border border-slate-200/50 hover:shadow-md transition-all duration-300">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-slate-900">Profile Analysis</h3>
              <p className="text-slate-600 leading-relaxed">
                Comprehensive evaluation of your academic and extracurricular profile
              </p>
            </div>
            <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-sm border border-slate-200/50 hover:shadow-md transition-all duration-300">
              <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-slate-900">Smart Shortlist</h3>
              <p className="text-slate-600 leading-relaxed">
                Personalized college recommendations: safe, fit, and ambitious options
              </p>
            </div>
            <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-sm border border-slate-200/50 hover:shadow-md transition-all duration-300">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-slate-900">Action Plan</h3>
              <p className="text-slate-600 leading-relaxed">
                Clear, prioritized steps to strengthen your application
              </p>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-24 text-center text-slate-500">
          <p>© 2024 Leap. AI-driven admissions counseling.</p>
        </footer>
      </div>
    </div>
  )
}
