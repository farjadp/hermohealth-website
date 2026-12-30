import Link from "next/link";
import Image from "next/image";
import { SoundField } from "@/components/visuals";

import { VisitNotes } from "@/components/visit-notes";
import { ResearchPrint } from "@/components/research-print";
import "./home.css";

import { CarePath } from "@/components/care-path";
import { EchoDots, NoiseDetail } from "@/components/sound-details";
import { ReviewDesk } from "@/components/review-desk";
import "./previews.css";
import { ChapterMotion, VoiceMark } from "@/components/chapter-motion";
import "./motion.css";
export default function Home() {
  return (
    <main id="main-content">
      <ChapterMotion />
      <section className="stage">
        <div className="shell composition">
          <div className="lead">
            <h1>
              Clarity in <br />
              <em>tinnitus care.</em>
            </h1>
            <p>
              We’re building a workspace where hearing-care professionals can
              review assessment findings, sound plans and follow-up notes
              together.
            </p>
            <div className="actions">
              <Link
                className="button button-primary"
                href="/contact?intent=demo"
              >
                Request a demo <span aria-hidden="true">↗</span>
              </Link>
              <a href="#program">
                Explore the care program <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
          <SoundField />
        </div>
      </section>
      <CarePath />
      <VisitNotes />
      <section className="practice shell chapter" id="clinicians">
        <div className="chapter-label">03 / For clinicians</div>
        <div className="practice-top">
          <h2>What gets lost between appointments?</h2>
          <div>
            <p>
              Compare the original notes with what came up at follow-up. Select
              the points you want to carry into the next conversation.
            </p>
            <Link className="text-link" href="/clinicians">
              Explore a clinic pilot ↗
            </Link>
          </div>
        </div>
        <div className="desk-layout">
          <Image
            src="/images/conversation.webp"
            alt="Two people discussing notes at a desk beside a pair of headphones"
            width={1536}
            height={1024}
            sizes="(max-width:900px) 88vw, 36vw"
          />
          <NoiseDetail />
          <ReviewDesk />
        </div>
      </section>
      <ResearchPrint />
      <section className="questions shell chapter">
        <div className="chapter-label">
          05 / For patients
          <EchoDots />
        </div>
        <div className="reader">
          <div>
            <h2>
              Before your <em>next visit.</em>
            </h2>
            <VoiceMark />
          </div>
          <div>
            <details name="patient">
              <summary>Can I use HermoHealth today?</summary>
              <p>
                HermoHealth is still in development. This website explains the
                proposed workspace. It offers no personal assessment, diagnosis
                or treatment.
              </p>
            </details>
            <details name="patient">
              <summary>Who would review my sound plan?</summary>
              <p>
                In the proposed workflow, a qualified hearing-care professional
                would review the options with you and remain responsible for
                clinical decisions.
              </p>
            </details>
            <details name="patient">
              <summary>Can I send you my hearing records?</summary>
              <p>
                Please keep your records private. Discuss them directly with
                your healthcare professional. HermoHealth’s contact page is for
                professional and business inquiries.
              </p>
            </details>
            <Link className="text-link" href="/patients">
              More for patients ↗
            </Link>
          </div>
        </div>
      </section>
      <section className="invitation">
        <div className="shell">
          <h2>
            Have a question <br />
            <em>worth studying?</em>
          </h2>
          <div className="actions">
            <Link className="button button-primary" href="/contact?intent=demo">
              Request a demo ↗
            </Link>
            <Link href="/research">Discuss research ↗</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
