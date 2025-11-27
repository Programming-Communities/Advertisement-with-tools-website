export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-gray-900 mb-4">
          Welcome to Centers.pk
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Your ultimate destination for free online tools
        </p>
        <a 
          href="/tools" 
          className="bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors"
        >
          Explore Tools
        </a>
      </div>
    </div>
  );
}