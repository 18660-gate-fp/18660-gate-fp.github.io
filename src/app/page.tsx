import type { Metadata } from 'next';
import { BraxCurvesGrid } from '@/components/gate-fp/BraxCurvesGrid';
import { DiagnosticTabs } from '@/components/gate-fp/DiagnosticTabs';
import { FloatingSectionNav } from '@/components/gate-fp/FloatingSectionNav';
import { GifPlayer } from '@/components/gate-fp/GifPlayer';
import { MethodFlowShowcase } from '@/components/gate-fp/MethodFlowShowcase';
import { BenchmarkTables } from '@/components/gate-fp/ResultsTablesAndCitation';
import { ROLLOUT_PAIRS } from '@/components/gate-fp/data';
import { BlurFade } from '@/components/gate-fp/magic-ui';

export const metadata: Metadata = {
  title:
    'Gate-FP · Accurate Values, Wrong Gradients: Diagnosing and Gating Critic Errors in Short-Horizon Policy Optimization',
  description:
    'Safety-Gated Forward-Probe Subspace Calibration (Gate-FP).',
  authors: [{ name: 'Shane Chen' }],
};

function SectionTitle({ id, children }: { id: string; children: string }) {
  return (
    <h2
      id={id}
      className="scroll-mt-14 border-b border-[#e2e2e3] pb-2.5 text-[22px] font-normal tracking-[-0.02em] text-[#3c3c43]"
    >
      {children}
    </h2>
  );
}

export default function GateFpPage() {
  return (
    <div className="min-h-dvh flex flex-col bg-white font-sans text-[#3c3c43]">
      <FloatingSectionNav />

      {/* Minimal Light Header / Title */}
      <header id="overview" className="mx-auto w-full max-w-[920px] px-5 pt-12 pb-10 sm:pt-16">
        <BlurFade>
          <div className="text-center">
            <h1 className="mx-auto max-w-[880px] text-[22px] font-normal leading-[1.26] tracking-[-0.025em] text-[#3c3c43] sm:text-[28px]">
              Accurate Values, Wrong Gradients:{' '}
              <br className="hidden sm:inline" />
              Diagnosing and Gating Critic Errors in Short-Horizon Policy Optimization
            </h1>
            <p className="mt-3 text-[16.5px] font-normal text-[#67676c] sm:text-[18px]">
              Safety-Gated Forward-Probe Subspace Calibration (Gate-FP)
            </p>

            <div className="mt-5 text-[14.5px] text-[#67676c]">
              <div className="font-medium text-[#3c3c43]">Shane Chen</div>
              <div className="mt-0.5 text-[13.5px] text-[#67676c]">18-660 Final Project</div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
              <a
                href="/report.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-none hover:bg-none inline-flex items-center rounded-full bg-[#3451b2] px-4 py-1.5 text-[13.5px] font-medium text-white transition-colors hover:bg-[#5672cd] hover:text-white"
              >
                Report
              </a>
              <a
                href="#results"
                className="bg-none hover:bg-none inline-flex items-center rounded-full border border-[#e2e2e3] bg-white px-4 py-1.5 text-[13.5px] font-medium text-[#3c3c43] transition-colors hover:border-[#c9cdf5] hover:text-[#3451b2]"
              >
                Results
              </a>
              <a
                href="#rollouts"
                className="bg-none hover:bg-none inline-flex items-center rounded-full border border-[#e2e2e3] bg-white px-4 py-1.5 text-[13.5px] font-medium text-[#3c3c43] transition-colors hover:border-[#c9cdf5] hover:text-[#3451b2]"
              >
                Rollouts
              </a>
            </div>
          </div>
        </BlurFade>
      </header>

      {/* Main Content */}
      <main className="mx-auto w-full max-w-[840px] flex-1 space-y-14 px-5 pb-16">
        {/* Abstract */}
        <BlurFade>
          <section className="space-y-4">
            <SectionTitle id="abstract">Abstract</SectionTitle>
            <p className="text-[15.5px] leading-[1.82] text-[#3c3c43]">
              Short-window policy optimization through differentiable dynamics (e.g., SHAC) replaces
              tail returns with a learned value critic{' '}
              <span className="math">
                <i>V</i><sub><i>φ</i></sub>
              </span>
              , yet the policy update sees{' '}
              <span className="math">
                <i>V</i><sub><i>φ</i></sub>
              </span>{' '}
              only through its <em>terminal state derivative</em>{' '}
              <span className="math">
                ∇<sub><i>s</i></sub><i>V</i><sub><i>φ</i></sub>
              </span>{' '}
              pulled back through the window Jacobian. On linear-quadratic and obstacle testbeds, an
              accurate value fit (0.04–0.16 relative value error) still produces 0.60–0.74 relative
              gradient error. We analyze when these derivative errors harm updates and turn that
              diagnosis into a practical short-window optimizer. Theoretically, we derive an exact
              per-window error decomposition, prove tight ascent bounds whenever the relative
              gradient error <span className="math"><i>ρ</i></span> stays below 1, show that harm
              tends to <span className="math">1/2</span> near an optimum for any continuous partial
              repair, and construct a linear-system counterexample where smaller per-window errors
              flip ascent into descent. Empirically, we find that the critic&apos;s pullback flips
              sign late in training, which drives harm above <span className="math">1/2</span>.
              Guided by this diagnosis, we propose{' '}
              <strong className="font-medium text-[#3451b2]">
                Safety-Gated Forward-Probe Subspace Calibration (Gate-FP)
              </strong>
              : it checks SHAC&apos;s direction with two forward rollouts and, only when the check
              fails, re-weights a low-dimensional temporal subspace with forward-only probes,
              preserving SHAC&apos;s gradient norm for Adam. Across obstacle, CartPole, 12-D
              formation, and a nine-robot Brax suite with up to 17 DoF, Gate-FP prevents
              short-window divergence (0/8 seeds vs. up to 8/8 for SHAC) and outperforms SHAC on 6
              of 9 Brax tasks, while trailing on 3 stable tasks such as 8-DoF Ant.
            </p>
          </section>
        </BlurFade>

        {/* Diagnosis */}
        <BlurFade>
          <section className="space-y-6">
            <SectionTitle id="analysis">Diagnosis</SectionTitle>
            <p className="text-[15px] leading-[1.8] text-[#3c3c43]">
              Although a critic is trained by value regression, the policy update depends only on
              its terminal state derivative pulled back through the window Jacobian{' '}
              <span className="math text-[#3451b2]">
                <i>D</i><sub><i>w</i></sub> = ∂<i>s</i><sub><i>b</i></sub>/∂<i>θ</i>
              </span>
              . Across LQ and obstacle point-mass testbeds (
              <span className="math"><i>H</i> = 8</span>), relative value error is only 4–16% while
              terminal gradient error reaches 60–74%. Ascent is guaranteed whenever{' '}
              <span className="math text-[#3451b2]"><i>ρ</i> &lt; 1</span> (mean harm 0.006 across
              264 of 440 T2 points with <span className="math"><i>ρ</i> &lt; 1</span>), but near a
              maximizer nonvanishing critic error drives{' '}
              <span className="math"><i>ρ</i> ~ 1/<i>ε</i></span> and pushes harm to{' '}
              <span className="math">1/2</span> for any partial repair. Late in training, the critic
              pullback systematically flips sign (
              <span className="math text-[#d5393e]"><i>β</i><sup>*</sup> &lt; 0</span> in every
              late-training <span className="math"><i>H</i> = 32</span> batch), driving harm to
              85–96% and causing SHAC to step downhill.
            </p>

            <figure className="space-y-2">
              <div className="overflow-hidden">
                <iframe
                  src="/gate-fp/shac-cheetah/shac-cheetah.html?clean=1"
                  title="Interactive SHAC update on Brax HalfCheetah showing opposing critic gradient and return drop"
                  className="block aspect-[1240/330] w-full border-0"
                />
              </div>
              <figcaption className="text-[13px] leading-relaxed text-[#67676c]">
                A selected gate-triggered SHAC update on Brax HalfCheetah (window [64, 80]): the
                critic&apos;s terminal velocity gradient points nearly opposite to the exact adjoint
                (cos = −0.98), and the SHAC step drops return by{' '}
                <span className="math">Δ<i>J</i> = −47.5</span>.
              </figcaption>
            </figure>

            <DiagnosticTabs />
          </section>
        </BlurFade>

        {/* Method */}
        <BlurFade>
          <section className="space-y-6">
            <SectionTitle id="method">Method</SectionTitle>
            <p className="text-[15px] leading-[1.8] text-[#3c3c43]">
              Short-window reverse AD already decomposes{' '}
              <span className="math text-[#3451b2]">
                <i>ĝ</i><sub>SHAC</sub> = base + ∑ tail<sub><i>w</i></sub>
              </span>{' '}
              with an <span className="math"><i>O</i>(<i>H</i>)</span> graph and no Jacobian SVD.
              Gate-FP first checks the SHAC direction{' '}
              <span className="math text-[#3451b2]">
                <i>u</i> = <i>ĝ</i><sub>SHAC</sub> / ‖<i>ĝ</i><sub>SHAC</sub>‖
              </span>{' '}
              using a 2-rollout central-difference probe{' '}
              <span className="math text-[#3451b2]">
                <i>κ̂</i><sub>1</sub> = [<i>J</i><sub><i>S</i></sub>(<i>θ</i> + <i>h u</i>) − <i>J</i><sub><i>S</i></sub>(<i>θ</i> − <i>h u</i>)]/(2<i>h</i>)
              </span>
              . If <span className="math"><i>κ̂</i><sub>1</sub> &gt; 0</span>, SHAC is kept directly.
              Only when <span className="math"><i>κ̂</i><sub>1</sub> ≤ 0</span> does Gate-FP
              orthonormalize the temporal subspace{' '}
              <span className="math text-[#3451b2]">
                <i>Q</i> = MGS([<i>u</i>, base, tail<sub>1</sub>, …, tail<sub><i>G</i></sub>])
              </span>{' '}
              (<span className="math"><i>K</i> ∈ {'{2, 3, 4}'}</span>), estimate{' '}
              <span className="math"><i>κ̂</i><sub><i>j</i></sub></span> via{' '}
              <span className="math">2(<i>K</i>−1)</span> forward-only CRN probes, and rescale{' '}
              <span className="math text-[#3451b2]">
                <i>ĝ</i><sub>FP</sub> = <i>Q κ̂</i>
              </span>{' '}
              back to <span className="math">‖<i>ĝ</i><sub>SHAC</sub>‖</span> so Adam&apos;s
              second-moment accumulator is protected from full-horizon norm spikes. Because the exact
              subspace projection satisfies{' '}
              <span className="math"><i>g</i><sub><i>Q</i></sub>(<i>θ</i><sup>*</sup>) = 0</span>{' '}
              and is invariant to arbitrary tail sign flips, it escapes the{' '}
              <span className="math">1/2</span> barrier with zero extra backward passes
              (≈1.4–1.6× per-iteration wall-clock on GPU, 8–20× shorter backprop graph than BPTT).
            </p>

            <div className="rounded-xl border border-[#e2e2e3] bg-[#fafafa] px-5 py-4 text-[13.5px] leading-[1.75] text-[#3c3c43]">
              <div className="mb-2 font-medium text-[#3451b2]">
                Algorithm 1 · Gate-FP (<span className="math"><i>h</i> = 10<sup>−2</sup>, <i>G</i> ∈ {'{1, 2, 3}'}</span>)
              </div>
              <ol className="list-decimal space-y-1 pl-5">
                <li>
                  Run <span className="math"><i>N</i></span> short-window reverse-AD rollouts to get
                  base and <span className="math">tail<sub><i>w</i></sub></span>; form{' '}
                  <span className="math"><i>ĝ</i><sub>SHAC</sub> = base + ∑ tail<sub><i>w</i></sub></span>{' '}
                  and <span className="math"><i>u</i> = <i>ĝ</i><sub>SHAC</sub> / ‖<i>ĝ</i><sub>SHAC</sub>‖</span>.
                </li>
                <li>
                  Evaluate 2-rollout CRN gate{' '}
                  <span className="math">
                    <i>κ̂</i><sub>1</sub> = [<i>J</i><sub><i>S</i></sub>(<i>θ</i> + <i>h u</i>) − <i>J</i><sub><i>S</i></sub>(<i>θ</i> − <i>h u</i>)]/(2<i>h</i>)
                  </span>
                  . If <span className="math"><i>κ̂</i><sub>1</sub> &gt; 0</span>, return{' '}
                  <span className="math"><i>ĝ</i><sub>SHAC</sub></span>.
                </li>
                <li>
                  Group tails into <span className="math"><i>G</i></span> contiguous sums,
                  orthonormalize <span className="math"><i>Q</i> = [<i>q</i><sub>1</sub>, …, <i>q</i><sub><i>K</i></sub>]</span>{' '}
                  with <span className="math"><i>q</i><sub>1</sub> = <i>u</i></span>, and probe{' '}
                  <span className="math"><i>κ̂</i><sub><i>j</i></sub></span> for{' '}
                  <span className="math"><i>j</i> = 2, …, <i>K</i></span>.
                </li>
                <li>
                  Form <span className="math"><i>ĝ</i><sub>FP</sub> = <i>Q κ̂</i></span> and return
                  norm-preserved update{' '}
                  <span className="math">
                    <i>ĝ</i><sub>out</sub> = <i>ĝ</i><sub>FP</sub> · ‖<i>ĝ</i><sub>SHAC</sub>‖ / ‖<i>ĝ</i><sub>FP</sub>‖
                  </span>
                  .
                </li>
              </ol>
            </div>

            <MethodFlowShowcase />
          </section>
        </BlurFade>

        {/* Results */}
        <BlurFade>
          <section className="space-y-6">
            <SectionTitle id="results">Results</SectionTitle>
            <p className="text-[15px] leading-[1.8] text-[#3c3c43]">
              Under strictly paired initializations, batches, Adam optimizers, and critic TD
              updates, Gate-FP shows <strong className="font-medium text-[#3451b2]">0/8</strong>{' '}
              divergence on T2–T4, where SHAC <span className="math"><i>N</i></span> diverges on
              all three short-window benchmarks and SHAC <span className="math">2<i>N</i></span> on
              T3 and T4 (up to 8/8 seeds). On 5-seed Brax Hopper it beats SHAC{' '}
              <span className="math">2<i>N</i></span> (+35.3) and tuned BPTT (+30.6 to +41.9), and
              it outperforms SHAC on <strong className="font-medium text-[#3451b2]">6 of 9</strong>{' '}
              Brax tasks (14/15 seeds on the six contact-rich tasks), including +914.0 on
              HumanoidStandup, while trailing on low-flip Ant and smooth low-DoF tasks.
            </p>

            <BraxCurvesGrid />

            <BenchmarkTables />
          </section>
        </BlurFade>

        {/* Rollouts */}
        <BlurFade>
          <section className="space-y-5">
            <SectionTitle id="rollouts">Rollouts</SectionTitle>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {ROLLOUT_PAIRS.map((pair) => (
                <figure
                  key={pair.id}
                  className="flex flex-col justify-between space-y-2 rounded-xl border border-[#e2e2e3] bg-white p-2.5"
                >
                  <div className="flex items-baseline justify-between gap-1.5 text-[12.5px]">
                    <span className="font-medium text-[#3c3c43]">{pair.name}</span>
                    <span className="shrink-0 text-[11.5px] font-medium text-[#3451b2] tabular-nums">
                      {pair.delta.split(' ')[0]}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-1.5">
                    <div className="overflow-hidden rounded-lg border border-[#e2e2e3] bg-white">
                      <div className="flex items-center justify-between border-b border-[#e2e2e3] bg-[#fafafa] px-2 py-1 text-[10.5px]">
                        <span className="font-medium text-[#d5393e]">SHAC</span>
                        <span className="text-[#67676c] tabular-nums">{pair.shacMetric.split(' ')[0]}</span>
                      </div>
                      <GifPlayer
                        src={pair.shacGif}
                        alt={`SHAC baseline rollout on ${pair.name}`}
                        durationMs={2900}
                      />
                    </div>

                    <div className="overflow-hidden rounded-lg border border-[#c9cdf5] bg-white">
                      <div className="flex items-center justify-between border-b border-[#c9cdf5]/70 bg-[#e9eaff]/45 px-2 py-1 text-[10.5px]">
                        <span className="font-medium text-[#3451b2]">Gate-FP</span>
                        <span className="font-medium text-[#3451b2] tabular-nums">
                          {pair.oursMetric.split(' ')[0]}
                        </span>
                      </div>
                      <GifPlayer
                        src={pair.oursGif}
                        alt={`Gate-FP rollout on ${pair.name}`}
                        durationMs={2900}
                      />
                    </div>
                  </div>
                </figure>
              ))}
            </div>
          </section>
        </BlurFade>
      </main>
    </div>
  );
}
