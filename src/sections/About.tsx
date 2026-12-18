import ScrollReveal from '@/components/ScrollReveal'
import SectionHead from './SectionHead'

const timeline = [
  {
    title: 'B.Sc. Digital Innovation Technology',
    body: (
      <>
        College of Digital Innovation Technology, Rangsit University, Thailand. <b className="font-medium text-fg">GPA 3.8+ / 4.00</b>. Final semester completed; graduation pending.
      </>
    ),
  },
  {
    title: 'Paper accepted at IEEE InCIT 2026',
    body: (
      <>
        <i>Design and Evaluation of a Multi-Agent RAG-Based Research Assistant for Academic Literature Analysis</i>. It will be published in IEEE Xplore.
      </>
    ),
  },
  {
    title: 'Shipped 5 AI products',
    body: (
      <>
        Automation, agentic RAG and computer-vision apps, all deployed on <span className="font-mono text-[0.92em] text-gold-soft">*.k-era.dev</span>.
      </>
    ),
  },
]

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-24">
      <SectionHead index="03" label="About" title={<>About <span className="serif-accent text-gold">me.</span></>} />

      <ScrollReveal
        baseOpacity={0.12}
        enableBlur
        blurStrength={6}
        baseRotation={0}
        containerClassName="!my-0 max-w-5xl"
        textClassName="!text-[clamp(1.6rem,3.6vw,2.7rem)] !leading-[1.25] !font-medium tracking-[-0.02em]"
      >
        I like turning repetitive work into systems that run themselves. My projects combine LLMs with real-world tools such as Telegram, email, schedulers, databases and cameras, so the AI does things as well as chatting.
      </ScrollReveal>

      <div className="mt-20 grid gap-14 lg:grid-cols-[1.1fr_1fr]">
        <div className="space-y-5 text-[1.05rem] leading-relaxed text-muted">
          <p>
            I'm a new graduate in <b className="font-medium text-fg">Digital Innovation Technology</b>. I build the whole thing myself: the agent design, the backend, the frontend, the
            database and the deployment. I also care about the parts that make AI trustworthy: guardrails, grounding answers in sources, evaluation, and privacy.
          </p>
          <p>
            <b className="font-medium text-fg">Languages:</b> Burmese (native) · English (upper intermediate). Based in Bangkok, Thailand.
          </p>
          <p>
            I'm looking for roles as an <b className="font-medium text-fg">AI Engineer</b>, <b className="font-medium text-fg">AI Agent Developer</b> or{' '}
            <b className="font-medium text-fg">AI Automation Specialist</b>.
          </p>
        </div>

        <ol className="relative space-y-9 border-l border-line-2 pl-8">
          {timeline.map((t) => (
            <li key={t.title} className="relative">
              <span className="absolute -left-[37px] top-1.5 size-2.5 rounded-full bg-gold shadow-[0_0_0_5px_#0c0b09,0_0_18px_rgba(245,197,66,.6)]" />
              <span className="font-mono text-xs text-gold">2026</span>
              <h3 className="mt-1 text-lg font-semibold tracking-tight">{t.title}</h3>
              <p className="mt-1.5 text-[14.5px] leading-relaxed text-muted">{t.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
