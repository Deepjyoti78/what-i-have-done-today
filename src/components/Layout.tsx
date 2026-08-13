import { type ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Navbar from './Navbar';

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const showBackButton = location.pathname !== '/';
  
  const isDsaSessionPage = location.pathname.startsWith('/dsa/') && location.pathname !== '/dsa';

  return (
    <div className="min-h-screen relative">
      {/* Floating Navbar Wrapper */}
      {!isDsaSessionPage && (
        <div className="absolute top-0 w-full z-50 pointer-events-none">
          <Navbar />
        </div>
      )}

      {/* Centered Content Container */}
      <main className="max-w-[1100px] mx-auto min-h-screen px-4 sm:px-6 lg:px-8">
        <div
          className={`relative min-h-screen px-6 sm:px-16 ${isDsaSessionPage ? 'pt-12' : 'pt-32'} pb-16 sm:pb-24`}
          style={{
            borderLeft: '1.5px dashed var(--color-divider)',
            borderRight: '1.5px dashed var(--color-divider)',
            backgroundColor: 'rgba(250, 247, 240, 0.5)',
          }}
        >
          {showBackButton && (
            <button 
              onClick={() => navigate(-1)}
              className={`absolute left-0 ${isDsaSessionPage ? 'top-[48px]' : 'top-[176px]'} -translate-x-1/2 -translate-y-1/2 flex items-center justify-center w-10 h-10 rounded-full border z-40 hidden md:flex`}
              style={{ 
                backgroundColor: '#f7f0f0', /* Opaque light reddish tint to block the border underneath */
                borderColor: 'rgba(122, 30, 30, 0.3)', /* Softer burgundy border */
                color: 'var(--color-burgundy)'
              }}
              aria-label="Go back"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6"></polyline>
              </svg>
            </button>
          )}
          {children}
        </div>
      </main>
    </div>
  );
}
