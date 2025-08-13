import { useQuery } from "@tanstack/react-query";

export default function ProjectOverview() {
  const { data: healthData, isLoading } = useQuery({
    queryKey: ["/api/health"],
  });

  return (
    <div className="max-w-7xl mx-auto mb-8">
      <div className="bg-white rounded-lg border border-slate-200 p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 mb-2">React + Node.js API Project</h1>
            <p className="text-slate-600">Basic React application with Node.js backend API structure</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              {!isLoading && healthData ? (
                <>
                  <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium text-slate-700">Development Ready</span>
                </>
              ) : (
                <>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium text-slate-700">Loading...</span>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
