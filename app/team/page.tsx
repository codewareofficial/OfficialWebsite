import type { Metadata } from 'next';
import { TEAMS } from '@/lib/data/teams';
import TeamsFilteredList from '@/components/team/TeamsFilteredList';

export const metadata: Metadata = {
  title: 'Our Team',
  description: 'Explore the technical areas of Codeware Coding Club at Yeshwantrao Chavan College of Engineering.',
};

export default function TeamPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050505] pt-24">
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#050505]">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'url(\"/images/bg/bg_grunge_2_1779981294962.png\")',
            backgroundRepeat: 'repeat',
          }}
        />
      </div>

      <div className="relative z-10">
        <section className="section-padding flex flex-col items-center pb-8 text-center">
          <div className="container-wide flex flex-col items-center text-center">
            <p className="text-mono mb-4 text-xs tracking-[0.2em]">{'// OUR TEAMS'}</p>
            <h1 className="text-display mb-4 text-[#51C4F9]">Technical Teams</h1>
            <p className="text-body mx-auto max-w-2xl text-lg">
              Explore the technical areas Codeware brings together. Confirmed member details will be added as they are provided.
            </p>
          </div>
        </section>

        <hr className="section-divider" />

        <div className="container-wide">
          <TeamsFilteredList teams={TEAMS} />
        </div>
      </div>
    </main>
  );
}
