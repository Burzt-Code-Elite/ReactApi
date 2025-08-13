import { useQuery } from "@tanstack/react-query";

export default function ServerStatus() {
  const { data: healthData, isLoading } = useQuery({
    queryKey: ["/api/health"],
  });

  const { data: projectData, isLoading: isProjectLoading } = useQuery({
    queryKey: ["/api/data"],
  });

  return (
    <div className="space-y-6">
      {/* Frontend Server */}
      <div className="bg-white rounded-lg border border-slate-200 shadow-sm">
        <div className="p-6 border-b border-slate-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <h2 className="text-lg font-semibold text-slate-900">Frontend Server</h2>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
              <span className="text-sm font-medium text-emerald-600">Running</span>
            </div>
          </div>
        </div>
        <div className="p-6">
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">Port:</span>
              <span className="text-sm font-mono bg-slate-100 px-2 py-1 rounded">5000</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">URL:</span>
              <span className="text-sm font-mono bg-slate-100 px-2 py-1 rounded">http://localhost:5000</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">Framework:</span>
              <span className="text-sm font-semibold text-blue-600">React</span>
            </div>
          </div>
        </div>
      </div>

      {/* Backend Server */}
      <div className="bg-white rounded-lg border border-slate-200 shadow-sm">
        <div className="p-6 border-b border-slate-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
              </svg>
              <h2 className="text-lg font-semibold text-slate-900">Backend Server</h2>
            </div>
            <div className="flex items-center space-x-2">
              {!isLoading && healthData ? (
                <>
                  <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                  <span className="text-sm font-medium text-emerald-600">Running</span>
                </>
              ) : (
                <>
                  <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium text-yellow-600">Loading</span>
                </>
              )}
            </div>
          </div>
        </div>
        <div className="p-6">
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">Port:</span>
              <span className="text-sm font-mono bg-slate-100 px-2 py-1 rounded">5000</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">URL:</span>
              <span className="text-sm font-mono bg-slate-100 px-2 py-1 rounded">http://localhost:5000</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">Runtime:</span>
              <span className="text-sm font-semibold text-green-600">Node.js</span>
            </div>
            {healthData && (
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-600">Uptime:</span>
                <span className="text-sm font-mono bg-slate-100 px-2 py-1 rounded">
                  {Math.floor(healthData.uptime)}s
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
