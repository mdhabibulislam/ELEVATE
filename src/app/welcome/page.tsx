"use client";
import { Logo, LinkButton, Reveal } from "@/components/ui";
import { supabaseConfigured } from "@/lib/supabase";

export default function Welcome() {
  return (
    <div className="grain relative flex min-h-dvh flex-col overflow-hidden bg-[#050505]">
      {/* Original lighting composition: a warm side light raking across a dark room */}
      <div aria-hidden className="absolute inset-0">
        <div className="absolute inset-0" style={{ background: "radial-gradient(120% 70% at 100% 18%, rgba(255,77,0,0.34), rgba(255,77,0,0.06) 42%, transparent 62%)" }} />
        <div className="absolute -right-[30%] top-[6%] h-[70%] w-[90%] rotate-[-24deg]" style={{ background: "linear-gradient(90deg, transparent, rgba(255,110,40,0.10) 40%, rgba(255,77,0,0.22) 50%, rgba(255,110,40,0.08) 60%, transparent)" }} />
        <svg className="absolute -right-16 top-[9%] h-[58%] opacity-[0.16]" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet">
          <path d="M22 20h14v60H22z" fill="#FF4D00" />
          <path d="M36 66h20l-6 14H36z" fill="#FF4D00" />
          <path d="M36 43h32l-6 14H36z" fill="#FF4D00" />
          <path d="M36 20h44l-6 14H36z" fill="#FF4D00" />
        </svg>

        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(5,5,5,0.35) 0%, rgba(5,5,5,0.2) 30%, rgba(5,5,5,0.92) 72%, #050505 100%)" }} />
      </div>

      <div className="relative z-10 flex flex-1 flex-col px-6" style={{ paddingTop: "calc(var(--safe-top) + 1.5rem)", paddingBottom: "calc(var(--safe-bottom) + 1.75rem)" }}>
        <Reveal index={0}>
          <Logo size={34} wordmark />
        </Reveal>
        <div className="mt-auto max-w-xl">
          <Reveal index={1}>
            <h1 className="display text-[5.25rem] sm:text-[7rem]">Elevate.</h1>
          </Reveal>
          <Reveal index={2}>
            <p className="heading mt-4 text-[1.75rem] leading-[1.02] text-primary">
              Build your body.
              <br />
              Build your mind.
            </p>
          </Reveal>
          <Reveal index={3}>
            <p className="mt-4 max-w-xs text-[15px] text-[#bdbdbd]">Two goals. One system. Progress every day.</p>
          </Reveal>
          <Reveal index={4} className="mt-9 flex flex-col gap-3">
            <LinkButton href={supabaseConfigured ? "/login?next=onboarding" : "/onboarding"} variant="glow" block>
              BEGIN YOUR JOURNEY
            </LinkButton>
            {supabaseConfigured ? (
              <LinkButton href="/login" variant="secondary" block>
                SIGN IN
              </LinkButton>
            ) : (
              <p className="text-center text-xs text-muted-foreground">Device-only mode: no account is configured, so your data stays on this device.</p>
            )}
          </Reveal>
        </div>
      </div>
    </div>
  );
}
