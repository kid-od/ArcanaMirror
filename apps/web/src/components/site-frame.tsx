import { ReactNode } from 'react';
import { SiteFooter } from './site-footer';
import { SiteHeader } from './site-header';

type SiteFrameProps = {
  children: ReactNode;
};

export function SiteFrame({ children }: SiteFrameProps) {
  return (
    <div className="relative isolate min-h-screen overflow-x-clip">
      <div className="arcana-page-veil pointer-events-none fixed inset-0 z-0" />
      <div className="arcana-scroll-spine pointer-events-none fixed right-3 top-[calc(var(--site-header-height)+1rem)] z-20 hidden h-[calc(100vh-var(--site-header-height)-2rem)] w-px lg:block" />

      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="ambient-orb absolute left-[-8rem] top-[-8rem] h-[24rem] w-[24rem] rounded-full bg-[radial-gradient(circle,_var(--ambient-violet),_transparent_68%)]" />
        <div className="ambient-orb absolute right-[-10rem] top-12 h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(circle,_var(--ambient-rose),_transparent_74%)]" />
        <div className="ambient-orb absolute bottom-[-10rem] left-1/2 h-[22rem] w-[22rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,_var(--ambient-gold),_transparent_74%)]" />
      </div>

      <div className="relative z-10 flex min-h-screen flex-col">
        <SiteHeader />
        <main className="page-shell mx-auto flex w-full max-w-7xl flex-1 flex-col px-4 py-5 sm:px-6 sm:py-8 lg:px-8 lg:py-12">
          {children}
        </main>
        <SiteFooter />
      </div>
    </div>
  );
}
