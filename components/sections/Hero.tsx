import { HiOutlineChatBubbleLeftRight } from "react-icons/hi2";

export default function Hero() {
  return (
    <section
      className="relative w-full overflow-hidden bg-white"
      aria-labelledby="hero-heading"
    >
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[url('/hero.jpg')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-white/5" />
      </div>

      <div className="relative flex justify-center">
        <div className="w-full max-w-[1440px] px-6 lg:px-10 pt-32 pb-16 flex justify-end">
          <div className="w-full max-w-[720px] px-16 py-12 bg-white/80 backdrop-blur rounded-[1000px] flex flex-col items-center gap-16 shadow-lg">
            <div className="flex flex-col items-center gap-2" aria-label="Brand mark">
              <div className="flex items-center gap-2 text-lg font-bold text-primary-dark">
                <div className="h-5 w-4 bg-zinc-800" />
                <div className="h-4 w-3.5 bg-zinc-800" />
                <div className="h-4 w-3.5 bg-zinc-800" />
                <div className="h-6 w-4 bg-zinc-800" />
                <div className="h-4 w-3.5 bg-zinc-800" />
                <div className="h-4 w-5 bg-zinc-800" />
                <div className="h-4 w-3.5 bg-zinc-800" />
                <div className="h-4 w-2.5 bg-zinc-800" />
                <div className="h-4 w-3 bg-zinc-800" />
                <div className="h-6 w-7 bg-red-600" />
                <div className="h-[2.9px] w-2.5 bg-rose-600" />
                <div className="h-10 w-10 bg-teal-300" />
              </div>
            </div>

            <div className="flex flex-col items-center">
              <h1
                id="hero-heading"
                className="text-center text-rose-600 text-8xl font-bold font-[Li_Ador_Noirrit] leading-[96px]"
              >
                প্রিমিয়াম
              </h1>
              <p className="w-full text-center text-zinc-800 text-8xl font-bold font-[Li_Ador_Noirrit] leading-[72px]">
                Quality Dress
              </p>
            </div>

            <p className="w-full text-center text-zinc-800 text-2xl font-semibold font-[Li_Ador_Noirrit] leading-7">
              সেই ডিজাইন—যেটা পরলে আলাদা করে কিছু বলার দরকার পড়ে না. ফ্যাশন-লাভারদের নতুন
              obsession
            </p>

            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-b from-red-600 to-rose-600 px-7 py-3.5 text-white text-3xl font-bold font-[Li_Ador_Noirrit] leading-10 shadow-lg transition-transform duration-200 hover:scale-[1.01]"
            >
              <HiOutlineChatBubbleLeftRight className="h-10 w-10" aria-hidden="true" />
              এখনই অর্ডার করুন
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
