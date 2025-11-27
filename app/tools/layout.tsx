import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Tools - Centers.pk',
  description: 'Browse our collection of free online tools',
};

export default function ToolsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        {/* Left Sidebar Ad - Desktop Only */}
        <aside className="hidden xl:block w-64 flex-shrink-0">
          <div className="sticky top-8 p-4">
            <div className="bg-white rounded-lg border border-gray-200 p-6 text-center mb-4">
              <div className="text-gray-500 text-sm mb-2">Advertisement</div>
              <div className="h-96 bg-gray-100 rounded flex items-center justify-center">
                <span className="text-gray-400 text-xs">Left Rail Ad<br />(160x600)</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 min-w-0">
          {children}
        </main>

        {/* Right Sidebar Ad - Desktop Only */}
        <aside className="hidden xl:block w-64 flex-shrink-0">
          <div className="sticky top-8 p-4">
            <div className="bg-white rounded-lg border border-gray-200 p-6 text-center mb-4">
              <div className="text-gray-500 text-sm mb-2">Advertisement</div>
              <div className="h-96 bg-gray-100 rounded flex items-center justify-center">
                <span className="text-gray-400 text-xs">Right Rail Ad<br />(160x600)</span>
              </div>
            </div>
            
            {/* Additional Right Side Ad */}
            <div className="bg-white rounded-lg border border-gray-200 p-6 text-center">
              <div className="text-gray-500 text-sm mb-2">Sponsored</div>
              <div className="h-48 bg-gray-100 rounded flex items-center justify-center">
                <span className="text-gray-400 text-xs">Sponsor Ad<br />(300x250)</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}