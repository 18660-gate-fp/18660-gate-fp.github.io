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
  title: 'Gate-FP · Which Terminal Value-Gradient Errors Harm Policy Updates?',
  description:
    'CMU 18-660 Optimization Course Project: Analysis of terminal value-gradient errors in differentiable simulation and Safety-Gated Forward-Probe Subspace Calibration (Gate-FP).',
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
      <header id="overview" className="mx-auto w-full max-w-[840px] px-5 pt-12 pb-10 sm:pt-16">
        <BlurFade>
          <div className="text-center">
            <h1 className="mx-auto max-w-[760px] text-[28px] font-normal leading-[1.24] tracking-[-0.025em] text-[#3c3c43] sm:text-[38px]">
              Which Terminal Value-Gradient Errors Harm Policy Updates?
            </h1>
            <p className="mt-3 text-[16.5px] font-normal text-[#67676c] sm:text-[18px]">
              Analysis and Safety-Gated Forward-Probe Subspace Calibration
            </p>

            <div className="mt-5 text-[14.5px] text-[#67676c]">
              <div className="font-medium text-[#3c3c43]">Shane Chen</div>
              <div className="mt-0.5 text-[13.5px] text-[#67676c]">18-660 Final Project</div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
              <a
                href="/gate-fp/gate-fp-report.pdf"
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
              the tail of the return by a learned value network, yet the policy update only sees
              that network through its <em>state derivative</em> at the window end. We prove that
              the gradient error is exactly{' '}
              <span className="math text-[#3451b2]">
                <i>δ</i> = (1/<i>N</i>) ∑ <i>γ</i><sup><i>b</i></sup> <i>D</i><sub><i>w</i></sub><sup>⊤</sup> <i>e</i><sub><i>w</i></sub>
              </span>
              , establish tight cosine and smoothness ascent bounds for{' '}
              <span className="math text-[#3451b2]">
                <i>ρ</i> = ‖<i>δ</i>‖/‖<i>g</i>‖ &lt; 1
              </span>
              , prove a near-optimum <span className="math">1/2</span> harm limit that no continuous
              partial repair can escape, and uncover a systematic late-training critic pullback sign
              flip (<span className="math text-[#d5393e]"><i>β</i><sup>*</sup> &lt; 0</span>) that pushes
              harm to 85–96%. Motivated directly by this diagnosis, we introduce{' '}
              <strong className="font-medium text-[#3451b2]">
                Safety-Gated Forward-Probe Subspace Calibration (Gate-FP)
              </strong>
              : a deployable short-window optimizer that checks each SHAC step with a 2-rollout
              directional-derivative gate, calibrates a <span className="math"><i>K</i></span>-dimensional
              temporal subspace (<span className="math"><i>K</i> ∈ {'{2, 3, 4}'}</span>) via
              forward-only common-random-number probes when the gate triggers, and preserves
              SHAC&apos;s gradient norm for Adam. Across four core benchmarks and a
              nine-robot GPU Brax suite up to 17-DoF (20,945 parameters), Gate-FP eliminates
              catastrophic short-horizon divergence (0/8 vs. up to 8/8 for SHAC), beats both SHAC 2N
              and tuned BPTT on 5-seed Brax Hopper, and wins 6/6 unstable high-flip Brax tasks while
              cleanly characterizing its low-flip regime boundary.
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
              264 cells), but near a maximizer nonvanishing critic error drives{' '}
              <span className="math"><i>ρ</i> ~ 1/<i>ε</i></span> and pushes harm to{' '}
              <span className="math">1/2</span> for any partial repair. Late in training, the critic
              pullback systematically flips sign (
              <span className="math text-[#d5393e]"><i>β</i><sup>*</sup> &lt; 0</span> in 100% of
              measured <span className="math"><i>H</i> = 32</span> batches), driving harm to 85–96%
              and causing SHAC to step downhill.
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
                A single real SHAC update on Brax HalfCheetah (<span className="math"><i>b</i> = 64</span>):
                the critic gradient <span className="math">∇<i>V</i><sub><i>φ</i></sub></span> opposes
                the true remaining-return gradient <span className="math">∇<i>V</i></span> (cos = −0.55),
                causing SHAC to step downhill (<span className="math">Δ<i>J</i> = −16.4</span>).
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
                <i>κ̂</i><sub>1</sub> = [<i>J</i><sub><i>S</i></sub>(<i>θ</i> + <i>h u</i>) − <i>J</i><sub><i>S</i></sub>(<i>θ</i> − <i>h u</i>)] / 2<i>h</i>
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
              second-moment accumulator is never corrupted by full-horizon norm spikes. Because
              orthogonal projection satisfies{' '}
              <span className="math"><i>g</i><sub><i>Q</i></sub>(<i>θ</i><sup>*</sup>) = 0</span>{' '}
              and is invariant to arbitrary tail sign flips, Gate-FP breaks the{' '}
              <span className="math">1/2</span> barrier with zero extra backward passes (1.5×
              wall-clock per step, 8–20× shorter backprop graph than BPTT).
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
                    <i>κ̂</i><sub>1</sub> = [<i>J</i><sub><i>S</i></sub>(<i>θ</i> + <i>h u</i>) − <i>J</i><sub><i>S</i></sub>(<i>θ</i> − <i>h u</i>)] / 2<i>h</i>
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
              updates, Gate-FP achieves <strong className="font-medium text-[#3451b2]">0/32</strong>{' '}
              catastrophic divergences across T2, T3 CartPole, T4 12-D formation, and 5-seed Brax
              Hopper (where SHAC and equal-cost 2N SHAC diverge up to 8/8 seeds), beats both SHAC 2N
              (+35.3) and tuned BPTT (+30.6 to +41.9) on Brax Hopper, and wins all{' '}
              <strong className="font-medium text-[#3451b2]">6/6</strong> high-flip Brax contact and
              manipulation tasks—including +914.0 (+85.2%) on 17-DoF HumanoidStandup—while
              delimiting its regime boundary on low-flip 8-DoF Ant (15% gate rate) and smooth
              low-DoF tasks.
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
