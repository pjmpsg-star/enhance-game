// app/page.tsx

import Link from "next/link";

type Choice = {
  id: string;
  title: string;
  subtitle?: string;
  href: string;
  imgSrc: string;
};

const choices: Choice[] = [
  {
    id: "one",
    title: "딸깍충 강일 쉐끼",
    subtitle: "난이도 1 딸깍 모쏠쉐끼",
    href: "/to-be-replaced-1",
    imgSrc: "/1.jpg",
  },
  {
    id: "two",
    title: "옵션 2",
    subtitle: "난이도2 난 마딱이를 탈출하겠어",
    href: "/to-be-replaced-2",
    imgSrc: "/2.jpg",
  },
  {
    id: "three",
    title: "옵션 3",
    subtitle: "난이도 100 나를 선택한자 지옥을 맛보게 될 것이다",
    href: "/to-be-replaced-3",
    imgSrc: "/3.png",
  },
];

export default function Page() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-zinc-950 via-zinc-950 to-zinc-900 text-zinc-50">
      {/* background glow */}
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute -top-24 left-1/2 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-fuchsia-500/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6 py-10">
        {/* Header */}
        <header className="mb-8">
          <h1 className="text-4xl font-semibold">캐릭터를 선택해 주세요</h1>
          <p className="mt-2 text-zinc-300">
            캐릭터를 선택하면 돠돌릴수 없으니 신중하게 선택해 주세요.
          </p>
        </header>

        {/* ✅ 무조건 한 줄 */}
        <section className="flex flex-row flex-nowrap gap-5">
          {choices.map((c) => (
            <Link
              key={c.id}
              href={c.href}
              className="group relative flex-1 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-md transition hover:-translate-y-1 hover:border-white/20"
            >
              {/* Image */}
              <div className="relative aspect-[16/7]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={c.imgSrc}
                  alt={c.title}
                  className="h-full w-full object-cover transition group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              </div>

              {/* Text */}
              <div className="p-5">
                <h2 className="text-lg font-semibold">{c.title}</h2>
                <p className="mt-1 text-sm text-zinc-300">
                  {c.subtitle ?? "설명 문구를 넣을 수 있어요."}
                </p>
              </div>
            </Link>
          ))}
        </section>
      </div>
    </main>
  );
}
