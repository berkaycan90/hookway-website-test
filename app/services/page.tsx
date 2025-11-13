export default function Services() {
  return (
    <div className="min-h-screen bg-gray-50 py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-semibold text-[#1F2937] text-center mb-12">
          Our Services
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* CRM Automation Card */}
          <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
            <h2 className="text-2xl font-semibold text-[#1F2937] mb-4">
              CRM Automation
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Streamline your customer relationship management with intelligent automation. 
              Automate data entry, follow-ups, and customer interactions to improve efficiency 
              and enhance customer satisfaction.
            </p>
          </div>

          {/* AI Workflows Card */}
          <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
            <h2 className="text-2xl font-semibold text-[#1F2937] mb-4">
              AI Workflows
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Build intelligent workflows powered by artificial intelligence. Automate complex 
              business processes, make data-driven decisions, and optimize operations with 
              cutting-edge AI technology.
            </p>
          </div>

          {/* Lead Generation Card */}
          <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
            <h2 className="text-2xl font-semibold text-[#1F2937] mb-4">
              Lead Generation
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Generate high-quality leads automatically using AI-powered tools. Identify, 
              qualify, and nurture potential customers to grow your business and increase 
              conversion rates.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

