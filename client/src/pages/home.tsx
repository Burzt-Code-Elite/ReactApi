import ProjectOverview from "@/components/project-overview";
import ServerStatus from "@/components/server-status";
import ApiEndpoints from "@/components/api-endpoints";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 font-inter">
      <div className="min-h-screen p-6">
        <ProjectOverview />
        
        {/* Main Content Grid */}
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Project Structure */}
          <div className="bg-white rounded-lg border border-slate-200 shadow-sm">
            <div className="p-6 border-b border-slate-200">
              <div className="flex items-center space-x-2">
                <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2V5a2 2 0 002-2h14a2 2 0 012 2v2a2 2 0 01-2 2H5a2 2 0 00-2 2z" />
                </svg>
                <h2 className="text-lg font-semibold text-slate-900">Project Structure</h2>
              </div>
            </div>
            <div className="p-6">
              <div className="font-mono text-sm space-y-1">
                <div className="flex items-center space-x-2">
                  <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2V5a2 2 0 002-2h14a2 2 0 012 2v2a2 2 0 01-2 2H5a2 2 0 00-2 2z" />
                  </svg>
                  <span className="font-medium">my-react-app/</span>
                </div>
                <div className="ml-4 space-y-1">
                  <div className="flex items-center space-x-2">
                    <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2V5a2 2 0 002-2h14a2 2 0 012 2v2a2 2 0 01-2 2H5a2 2 0 00-2 2z" />
                    </svg>
                    <span className="font-medium">client/</span>
                  </div>
                  <div className="ml-6 space-y-1 text-slate-600">
                    <div className="flex items-center space-x-2">
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2V5a2 2 0 002-2h14a2 2 0 012 2v2a2 2 0 01-2 2H5a2 2 0 00-2 2z" />
                      </svg>
                      <span>src/</span>
                    </div>
                    <div className="ml-4 space-y-1">
                      <div>├── components/</div>
                      <div>├── pages/</div>
                      <div>├── App.tsx</div>
                      <div>└── main.tsx</div>
                    </div>
                    <div>├── index.html</div>
                    <div>└── package.json</div>
                  </div>
                </div>
                <div className="ml-4 space-y-1 mt-3">
                  <div className="flex items-center space-x-2">
                    <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2V5a2 2 0 002-2h14a2 2 0 012 2v2a2 2 0 01-2 2H5a2 2 0 00-2 2z" />
                    </svg>
                    <span className="font-medium">server/</span>
                  </div>
                  <div className="ml-6 space-y-1 text-slate-600">
                    <div>├── routes.ts</div>
                    <div>├── storage.ts</div>
                    <div>├── index.ts</div>
                    <div>└── vite.ts</div>
                  </div>
                </div>
                <div className="ml-4 space-y-1 mt-3">
                  <div className="flex items-center space-x-2">
                    <svg className="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2V5a2 2 0 002-2h14a2 2 0 012 2v2a2 2 0 01-2 2H5a2 2 0 00-2 2z" />
                    </svg>
                    <span className="font-medium">shared/</span>
                  </div>
                  <div className="ml-6 space-y-1 text-slate-600">
                    <div>└── schema.ts</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <ServerStatus />
          <ApiEndpoints />

          {/* React Components */}
          <div className="bg-white rounded-lg border border-slate-200 shadow-sm">
            <div className="p-6 border-b border-slate-200">
              <div className="flex items-center space-x-2">
                <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
                <h2 className="text-lg font-semibold text-slate-900">React Components</h2>
              </div>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                <div className="border border-slate-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-medium text-slate-900">App.tsx</h3>
                    <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded">Main Component</span>
                  </div>
                  <p className="text-sm text-slate-600">Root application component with routing and state management</p>
                </div>
                
                <div className="border border-slate-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-medium text-slate-900">ProjectOverview</h3>
                    <span className="px-2 py-1 bg-purple-100 text-purple-800 text-xs font-medium rounded">Functional</span>
                  </div>
                  <p className="text-sm text-slate-600">Displays project information and status</p>
                </div>
                
                <div className="border border-slate-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-medium text-slate-900">ServerStatus</h3>
                    <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded">Service</span>
                  </div>
                  <p className="text-sm text-slate-600">Shows frontend and backend server status</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Communication Flow */}
        <div className="max-w-7xl mx-auto mt-6">
          <div className="bg-white rounded-lg border border-slate-200 shadow-sm">
            <div className="p-6 border-b border-slate-200">
              <div className="flex items-center space-x-2">
                <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                </svg>
                <h2 className="text-lg font-semibold text-slate-900">Frontend ↔ Backend Communication</h2>
              </div>
            </div>
            <div className="p-6">
              <div className="flex items-center justify-between">
                {/* Frontend */}
                <div className="flex-1 text-center">
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                    <svg className="w-8 h-8 text-blue-600 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <h3 className="font-semibold text-blue-900 mb-1">React Frontend</h3>
                    <p className="text-sm text-blue-600">Port 5000</p>
                  </div>
                  <div className="text-xs text-slate-500 space-y-1">
                    <div>• Functional Components</div>
                    <div>• React Query</div>
                    <div>• Fetch API calls</div>
                  </div>
                </div>

                {/* Connection Arrow */}
                <div className="flex-shrink-0 mx-8">
                  <div className="flex items-center space-x-2">
                    <svg className="w-6 h-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                    <span className="text-sm text-slate-500 font-mono">HTTP</span>
                    <svg className="w-6 h-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
                    </svg>
                  </div>
                </div>

                {/* Backend */}
                <div className="flex-1 text-center">
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
                    <svg className="w-8 h-8 text-green-600 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
                    </svg>
                    <h3 className="font-semibold text-green-900 mb-1">Node.js Backend</h3>
                    <p className="text-sm text-green-600">Port 5000 (same)</p>
                  </div>
                  <div className="text-xs text-slate-500 space-y-1">
                    <div>• Express.js Server</div>
                    <div>• RESTful API routes</div>
                    <div>• JSON responses</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Development Commands */}
        <div className="max-w-7xl mx-auto mt-6">
          <div className="bg-white rounded-lg border border-slate-200 shadow-sm">
            <div className="p-6 border-b border-slate-200">
              <div className="flex items-center space-x-2">
                <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2-2v16z" />
                </svg>
                <h2 className="text-lg font-semibold text-slate-900">Development Commands</h2>
              </div>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-slate-900 mb-3">Start Development Server</h3>
                  <div className="space-y-2">
                    <div className="bg-slate-900 rounded-lg p-3">
                      <code className="text-sm text-green-400 font-mono">npm run dev</code>
                    </div>
                    <p className="text-xs text-slate-500">Starts both frontend and backend on port 5000</p>
                  </div>
                </div>
                
                <div>
                  <h3 className="font-semibold text-slate-900 mb-3">Build for Production</h3>
                  <div className="space-y-2">
                    <div className="bg-slate-900 rounded-lg p-3">
                      <code className="text-sm text-green-400 font-mono">npm run build</code>
                    </div>
                    <p className="text-xs text-slate-500">Builds optimized production bundle</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
