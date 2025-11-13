import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#1E3A8A] via-[#2563EB] to-[#60A5FA] py-32 sm:py-40 overflow-hidden">
        {/* Geometric Pattern Overlay */}
        <div 
          className="absolute inset-0 opacity-[0.03] pointer-events-none z-0"
          style={{
            backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)`,
            backgroundSize: '40px 40px'
          }}
        ></div>
        
        {/* Decorative Blob - Top Right */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl animate-float z-0 pointer-events-none"></div>
        
        {/* Decorative Blob - Bottom Left */}
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl animate-float-reverse z-0 pointer-events-none"></div>
        
        {/* Mesh Gradient Overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.1),transparent_50%)] pointer-events-none z-0"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(255,255,255,0.1),transparent_50%)] pointer-events-none z-0"></div>
        
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
          <div className="text-center">
            <h1 className="text-6xl sm:text-7xl lg:text-8xl font-black text-white mb-10 leading-tight tracking-tight">
              Stop Losing Leads. Start Converting Them.
            </h1>
            <p className="text-xl sm:text-2xl text-white/95 max-w-2xl mx-auto mb-14 leading-relaxed font-medium">
              AI-powered automation that qualifies, nurtures, and converts - while your team focuses on closing deals
            </p>
            <div className="flex flex-col sm:flex-row gap-8 justify-center items-center">
              <Link
                href="/contact"
                className="px-10 py-5 bg-white text-[#2563EB] font-bold rounded-lg hover:scale-105 hover:bg-gray-100 transition-all duration-300 text-lg w-full sm:w-auto shadow-xl"
              >
                Get Started
              </Link>
              <Link
                href="/services"
                className="px-10 py-5 bg-transparent text-white font-bold rounded-lg border-2 border-white hover:bg-white hover:text-[#2563EB] hover:scale-105 transition-all duration-300 text-lg w-full sm:w-auto"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 overflow-hidden">
        {/* Wave Pattern Background */}
        <div 
          className="absolute inset-0 opacity-[0.02] pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 50 Q25 30, 50 50 T100 50' stroke='%23000' fill='none' stroke-width='1'/%3E%3Cpath d='M0 50 Q25 70, 50 50 T100 50' stroke='%23000' fill='none' stroke-width='1'/%3E%3C/svg%3E")`,
            backgroundSize: '100px 100px'
          }}
        ></div>
        
        <div className="relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Lead Generation Card */}
          <div className="bg-white border-2 border-gray-200 rounded-xl p-12 shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300">
            <div className="text-6xl mb-6 filter drop-shadow-lg" style={{ filter: 'drop-shadow(0 4px 6px rgba(34, 197, 94, 0.3))' }}>🎯</div>
            <h2 className="text-2xl font-black text-[#1F2937] mb-5">
              Lead Generation
            </h2>
            <p className="text-gray-600 leading-relaxed text-base">
              AI agents that score and qualify leads automatically
            </p>
          </div>

          {/* Campaign Optimization Card */}
          <div className="bg-white border-2 border-gray-200 rounded-xl p-12 shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300">
            <div className="text-6xl mb-6 filter drop-shadow-lg" style={{ filter: 'drop-shadow(0 4px 6px rgba(249, 115, 22, 0.3))' }}>🚀</div>
            <h2 className="text-2xl font-black text-[#1F2937] mb-5">
              Campaign Optimization
            </h2>
            <p className="text-gray-600 leading-relaxed text-base">
              Real-time performance tracking and competitor intelligence
            </p>
          </div>

          {/* Customer Intelligence Card */}
          <div className="bg-white border-2 border-gray-200 rounded-xl p-12 shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300">
            <div className="text-6xl mb-6 filter drop-shadow-lg" style={{ filter: 'drop-shadow(0 4px 6px rgba(59, 130, 246, 0.3))' }}>📊</div>
            <h2 className="text-2xl font-black text-[#1F2937] mb-5">
              Customer Intelligence
            </h2>
            <p className="text-gray-600 leading-relaxed text-base">
              Call analysis and actionable insights
            </p>
          </div>
        </div>
        </div>
      </section>
    </div>
  );
}
