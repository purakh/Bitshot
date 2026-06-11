import Image from "next/image";
import localFont from "next/font/local";
import Link from "next/link";

const poppins = localFont({
  src: "./fonts/Poppins-ExtraBold.ttf",
  variable: "--font-poppins",
  weight: "100 900",
});

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-purple-100">
      <section className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl grid-cols-1 items-center gap-10 px-6 py-16 md:grid-cols-2 lg:px-8">
        <div className="flex flex-col items-start justify-center">
          <span className="mb-4 rounded-full bg-purple-100 px-4 py-2 text-sm font-bold text-purple-700 ring-1 ring-purple-200">
            Fast. Simple. Private.
          </span>

          <h1
            className={`max-w-2xl text-4xl font-black leading-tight tracking-tight text-gray-950 sm:text-5xl lg:text-6xl ${poppins.className}`}
          >
            Shorten your links without the extra noise.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-8 text-gray-600 sm:text-lg">
            BitShot is a straightforward URL shortener built for speed,
            simplicity, and privacy. No unnecessary tracking, no forced login,
            just clean short links that work.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/shorten"
              className="rounded-xl bg-purple-700 px-6 py-3 text-center text-sm font-bold text-white shadow-lg shadow-purple-700/25 transition hover:bg-purple-800"
            >
              Try Now
            </Link>

          </div>

          <div className="mt-10 grid grid-cols-3 gap-6 text-sm">
            <div>
              <p className="text-2xl font-black text-gray-950">0</p>
              <p className="text-gray-500">Login required</p>
            </div>

            <div>
              <p className="text-2xl font-black text-gray-950">1s</p>
              <p className="text-gray-500">To shorten</p>
            </div>

            <div>
              <p className="text-2xl font-black text-gray-950">100%</p>
              <p className="text-gray-500">Simple</p>
            </div>
          </div>
        </div>

        <div className="relative flex min-h-[360px] items-center justify-center md:min-h-[520px]">
          <div className="absolute h-72 w-72 rounded-full bg-purple-300/30 blur-3xl" />

          <div className="relative h-[320px] w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl shadow-purple-900/10 ring-1 ring-purple-100 sm:h-[420px]">
            <Image
              className="object-cover"
              alt="URL shortener illustration"
              src="/vector.jpg"
              fill
              priority
            />
          </div>
        </div>
      </section>
    </main>
  );
}