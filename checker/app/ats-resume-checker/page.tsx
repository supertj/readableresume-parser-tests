import { Check } from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"

import { AtsChecker } from "@/components/ats-checker/ats-checker"
import { Prose } from "@/components/content/article"
import { Faq } from "@/components/content/faq"
import { breadcrumbs, JsonLd } from "@/components/content/json-ld"
import { Container, Section } from "@/components/layout/container"
import { SectionHeader } from "@/components/layout/section-header"
import { TemplateGrid } from "@/components/templates/template-grid"
import { getSet } from "@/lib/catalog"
import { gridItem } from "@/lib/grid"
import { CHECKER_SOURCE_URL } from "@/lib/proof"
import { SITE_URL } from "@/lib/site"

const PATH = "/ats-resume-checker"

export const metadata: Metadata = {
  title: { absolute: "Free ATS Resume Checker with Score: See What a Parser Reads" },
  description:
    "Drop in your resume PDF and see what an open-source ATS parser reads. Get an ATS score out of ten checks, with fixes for any that fail. Nothing is uploaded.",
  alternates: { canonical: PATH },
}

// Every one of these passes all ten checks, in both paper sizes
const TEMPLATE_SLUGS = ["jakes", "classic", "modern-minimal", "student", "technical", "plain"]

const CHECKS: { name: string; why: React.ReactNode }[] = [
  { name: "Name, email and phone", why: "read from the lines above your first heading." },
  { name: "Work experience, education and skills", why: "each found under a heading the parser recognizes." },
  { name: "Dates on every job", why: "so the parser can tell how long you held each one." },
  {
    name: "One column",
    why: (
      <>
        because a narrow column makes lines wrap. In our <Link href="/research/ats-parsing-test">ATS parsing test</Link>,
        OpenResume kept the two columns of a Google Docs PDF apart, but wrapped lines came back cut short or misread.
      </>
    ),
  },
  { name: "No joined letters", why: "a PDF that stores “fi” as one character can run words together: in our font test, the parser read “checks first” as “checksfirst”." },
  { name: "No unreadable symbols", why: "bullets and icons from symbol fonts often come out as private-use characters with no letter behind them." },
]

const linkClass = "font-medium text-primary underline-offset-4 hover:underline"

export default function AtsResumeCheckerPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbs([
          { name: "Google Docs resume templates", path: "/" },
          { name: "ATS resume checker", path: PATH },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "ATS resume checker",
          url: `${SITE_URL}${PATH}`,
          applicationCategory: "BusinessApplication",
          operatingSystem: "Any",
          browserRequirements: "Requires JavaScript",
          isAccessibleForFree: true,
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        }}
      />

      <AtsChecker>
        <h1 className="text-balance">Free ATS resume checker</h1>
        <p className="mt-5 max-w-xl text-pretty text-lg text-foreground/80">
          See what a resume parser reads from your PDF, with a score out of ten and fixes for anything that fails.
        </p>
        <ul className="mt-8 flex flex-col gap-2 text-sm text-muted-foreground sm:flex-row sm:flex-wrap sm:gap-x-6">
          {["Your file stays in your browser", "No sign-up or email", "Open-source parser"].map((fact) => (
            <li key={fact} className="flex items-center gap-2">
              <Check className="size-4 shrink-0 text-primary" aria-hidden="true" />
              {fact}
            </li>
          ))}
        </ul>
      </AtsChecker>

      <div className="pt-12 md:pt-16">
        <Prose>
          <h2>How the ATS resume checker works</h2>
          <p>
            When you choose a PDF, code running in this tab pulls the text out with pdf.js (the PDF reader built into
            Firefox) and hands it to OpenResume, an open-source resume parser. It&apos;s the same parser, at the same
            version, that we run on every one of our templates. The file isn&apos;t uploaded anywhere: close the tab and
            it&apos;s gone.
          </p>
          <p>Then it runs ten checks and scores your resume by how many pass:</p>
          <ul>
            {CHECKS.map((check) => (
              <li key={check.name}>
                <strong>{check.name}</strong>, {check.why}
              </li>
            ))}
          </ul>
          <p>
            Below the checklist you get what the parser put in each field, and every line of text it read, so you can see
            the reason for each result yourself.
          </p>
          <p>
            Wondering what a text box, two columns or a photo does to the result? We tested them on one resume in our{" "}
            <Link href="/research/ats-parsing-test">ATS parsing test</Link>.
          </p>

          <h2>What an ATS check here can&apos;t tell you</h2>
          <ul>
            <li>
              How Workday, Greenhouse, iCIMS or any other hiring system will read your resume. Their parsers aren&apos;t
              public, and we can&apos;t test them. OpenResume is a stand-in that catches common layout problems.
            </li>
            <li>Whether your resume fits a job. It doesn&apos;t compare your resume with a job posting.</li>
            <li>Anything about resumes in other languages. OpenResume only looks for English section headings.</li>
            <li>
              Phone numbers and locations in non-US formats. OpenResume is built around US formats: (555) 555-5555 and
              &ldquo;City, ST&rdquo;. For the phone check we also look for other formats ourselves.
            </li>
            <li>Pages after the third, or Word files. Save a Word file as a PDF first.</li>
          </ul>

          <h2>How the ATS score works</h2>
          <p>
            The score is a count: 8 of 10 means two checks failed. Failed checks go to the top of the list, each with what
            the parser found and what to change, so you can see where every missing point went. If the parser finds no
            jobs at all, the dates check is skipped rather than failed a second time, and the score is out of 9.
          </p>
          <p>
            Most ATS checkers give you a number out of 100 instead. Nobody outside those companies can say what goes into
            it, and a low number tends to come with an offer to rewrite your resume. Here, every point is a check you can
            see in the readout and fix yourself.
          </p>
          <p>
            The checker is open source under AGPL-3.0, like the parser it runs.{" "}
            <a href={CHECKER_SOURCE_URL} rel="nofollow" className={linkClass}>
              Read the source
            </a>
            , or see <Link href="/how-we-test">how we test our templates</Link> with the same parser.
          </p>
        </Prose>
      </div>

      <Section className="border-t border-border bg-secondary" aria-labelledby="checker-templates-heading">
        <Container>
          <SectionHeader
            id="checker-templates-heading"
            title="ATS-friendly templates that pass all ten checks"
            subtitle="Google Docs templates with one column and standard headings. Copy one in two clicks."
            wrapsThreeLinesOnPhone
          />
          <div className="mt-8">
            <TemplateGrid
              items={TEMPLATE_SLUGS.map((slug) => gridItem(getSet(slug)!))}
              showFilters={false}
              columns={3}
            />
          </div>
          <p className="mt-8 text-center">
            <Link href="/ats-friendly-resume-template" className={linkClass}>
              See all ATS-friendly templates
            </Link>
          </p>
        </Container>
      </Section>

      <Faq
        items={[
          {
            question: "Is this ATS resume checker free?",
            answer: "Yes. There's no account, no email and no limit on how many times you check.",
          },
          {
            question: "What's a good ATS score?",
            answer:
              "10 of 10. The checker found your name, email and phone, your experience, education and skills sections with a date on every job, and none of the layout problems we look for. It doesn't mean you fit the role: we don't compare your resume with a job posting.",
          },
          {
            question: "Do you keep a copy of my resume?",
            answer:
              "No. The PDF is read by code running on this page and never sent to our server or anyone else's. We only record that a check ran and how many checks passed.",
          },
          {
            question: "If my resume passes here, will it pass Workday or Greenhouse?",
            answer:
              "Not necessarily. Passing means OpenResume, the open-source parser we test with, could read your layout. Workday and Greenhouse don't publish how their parsers work, so we can't test against them. What it does catch are layout problems like symbol fonts, unusual headings or an email hidden behind an icon. It also flags two columns: in our parsing test, OpenResume kept the columns apart but lost fields where lines wrapped in the narrower column.",
          },
          {
            question: "Why is my phone number or location empty in the readout?",
            answer:
              "OpenResume is built around US formats: (555) 555-5555 and City, ST. If your number is written another way, the phone check still passes when we find it in your contact lines. The readout shows what OpenResume itself put in each field.",
          },
          {
            question: "Can I check a Word document?",
            answer: (
              <>
                Not yet. Save it as a PDF first: in Word, File &gt; Save As &gt; PDF; in Google Docs, File &gt; Download
                &gt; PDF Document. Our{" "}
                <Link href="/guides/export-resume-pdf-word" className={linkClass}>
                  export guide
                </Link>{" "}
                has the details.
              </>
            ),
          },
          {
            question: "Is the ATS checker open source?",
            answer: (
              <>
                Yes. OpenResume is licensed under AGPL-3.0, so the checker is too. The{" "}
                <a href={CHECKER_SOURCE_URL} rel="nofollow" className={linkClass}>
                  source code
                </a>
                , including our checks, is in our public test repository.
              </>
            ),
          },
        ]}
      />
    </>
  )
}
