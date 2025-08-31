export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Talha AI Content Engine
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            AI-powered content management system that helps content agencies and marketers 
            create strategic, platform-specific content for multiple clients at scale.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-medium transition-colors">
              Get Started
            </button>
            <button className="border border-gray-300 hover:border-gray-400 text-gray-700 px-8 py-3 rounded-lg font-medium transition-colors">
              Learn More
            </button>
          </div>
        </div>
        
        <div className="mt-16 grid md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              🎯
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Strategic Content Planning
            </h3>
            <p className="text-gray-600">
              AI analyzes your brand and generates comprehensive content strategies tailored to your audience.
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
              📱
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Multi-Platform Optimization
            </h3>
            <p className="text-gray-600">
              Create platform-specific content for LinkedIn, Twitter, and email newsletters automatically.
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
              ⚡
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Scale with Quality
            </h3>
            <p className="text-gray-600">
              Reduce planning time by 70% while maintaining high-quality, consistent content across all clients.
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}