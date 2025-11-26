import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative w-full bg-white overflow-hidden pt-20 pb-24">
      {/* Background pattern */}
      <div className="absolute inset-0 mx-auto max-w-7xl px-4">
        <div className="h-full w-full opacity-40 bg-[radial-gradient(circle,_#dbe0f2_1px,_transparent_1px)] [background-size:24px_24px]"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-gray-900 leading-tight">
          Learn. Build. Launch
          <span className="block text-blue-600 font-bold">with Innovaft</span>
        </h1>

        <p className="mt-5 max-w-2xl mx-auto text-gray-600 text-base md:text-lg">
          From creating standout websites to empowering future tech talent —
          Innovaft blends expertise, innovation, and mentorship to deliver real
          results.
        </p>

        {/* Trusted Clients Row */}
        <div className="flex items-center justify-center gap-2 mt-6">
          <Image
            src="/avatars.png"
            alt="avatars"
            width={120}
            height={40}
            className="rounded-full"
          />
          <p className="text-gray-700 text-sm md:text-base">
            230+ trusted clients
          </p>
        </div>

        {/* Call Button */}
        <div className="mt-8">
          <Link
            href="#"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl text-sm md:text-base shadow-lg transition duration-200"
          >
            Request a Call →
          </Link>
        </div>

        <p className="text-gray-500 text-xs md:text-sm mt-4">
          No consultation fee. Talk to our experts today.
        </p>
      </div>

      {/* Floating Screens */}
      <div className="absolute left-4 top-1/2 -translate-y-1/2 hidden lg:block">
        <Image
          src="/screen-left-1.png"
          alt="left screen"
          width={260}
          height={160}
          className="rounded-xl shadow-xl rotate-[-8deg]"
        />
      </div>

      <div className="absolute left-14 bottom-10 hidden lg:block">
        <Image
          src="/screen-left-2.png"
          alt="left bottom screen"
          width={240}
          height={150}
          className="rounded-xl shadow-xl rotate-[6deg]"
        />
      </div>

      <div className="absolute right-6 top-1/3 hidden lg:block">
        <Image
          src="/screen-right-1.png"
          alt="right screen"
          width={250}
          height={160}
          className="rounded-xl shadow-xl rotate-[10deg]"
        />
      </div>

      <div className="absolute right-20 bottom-12 hidden lg:block">
        <Image
          src="/screen-right-2.png"
          alt="right bottom screen"
          width={240}
          height={150}
          className="rounded-xl shadow-xl rotate-[-4deg]"
        />
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="h-6 w-6 rounded-full border border-gray-400 flex items-center justify-center">
          <div className="h-2 w-2 rounded-full bg-gray-700"></div>
        </div>
      </div>
    </section>
  );
}
