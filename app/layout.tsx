import type {Metadata} from 'next';
import './globals.css';
import { ConversionProvider } from '@/lib/ConversionContext';
import { AuthProvider } from '@/lib/AuthContext';
import { FavoriteProvider } from '@/lib/FavoriteContext';
import Header from '@/components/layout/Header';
import Sidebar from '@/components/layout/Sidebar';
import RightSidePanel from '@/components/gamification/RightSidePanel';
import LoginOverlay from '@/components/layout/LoginOverlay';
import Footer from '@/components/layout/Footer';
import BottomBar from '@/components/layout/BottomBar';
import MobileMenu from '@/components/layout/MobileMenu';
import MobileHeader from '@/components/layout/MobileHeader';
import SearchModal from '@/components/layout/SearchModal';
import TopLoadingBar from '@/components/layout/TopLoadingBar';
import { UIProvider } from '@/lib/UIContext';
import { Suspense } from 'react';

export const metadata: Metadata = {
  title: 'OnlineCalculators.com',
  description: 'Fast, accurate, and engaging unit converter with XP rewards and daily challenges.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>
        <AuthProvider>
          <FavoriteProvider>
            <ConversionProvider>
              <UIProvider>
                <LoginOverlay />
                <MobileMenu />
                <SearchModal />
                <Suspense fallback={null}>
                  <TopLoadingBar />
                </Suspense>
                <div className="min-h-screen bg-[#f7f9fc] text-slate-600 font-sans">
                  <MobileHeader />
                  <Header />
                  <div className="max-w-[1536px] mx-auto px-4 sm:px-6 py-6 lg:py-8 grid grid-cols-1 lg:grid-cols-[240px_1fr] xl:grid-cols-[250px_1fr_320px] gap-6 lg:gap-8 items-start">
                    <Sidebar />
                    <div className="flex flex-col gap-6 w-full">
                      <div className="flex justify-center xl:justify-start w-full">
                        {children}
                      </div>
                    </div>
                    <RightSidePanel />
                  </div>
                  <Footer />
                  <BottomBar />
                </div>
              </UIProvider>
            </ConversionProvider>
          </FavoriteProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
