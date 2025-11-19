import Navbar from '@/app/components/Navbar';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900">
      <Navbar />

      <section className="pt-32 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent">
            Welcome to Rexo
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8">
            Professional Screen Recording Platform
          </p>
        </div>
      </section>
    </div>
  );
}
