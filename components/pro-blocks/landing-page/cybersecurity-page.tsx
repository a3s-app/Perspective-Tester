import Image from "next/image";
import {
  ArrowRight,
  Check,
  CodeXml,
  Download,
  ExternalLink,
  FileCheck2,
  Landmark,
  RefreshCw,
  Search,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { CybersecurityCallForm } from "@/components/pro-blocks/landing-page/cybersecurity-call-form";
import { Tagline } from "@/components/pro-blocks/landing-page/tagline";

const REPORT_PDF = "/reports/accessibility-in-government-software-contracts.pdf";
const REPORT_COVER =
  "/reports/accessibility-in-government-software-contracts-cover.png";
const REPORT_FILENAME = "Accessibility in Government Software Contracts.pdf";

const SALE_POINTS = [
  {
    title: "Getting considered",
    text: "Buyers ask for your Accessibility Conformance Report (ACR) up front.",
  },
  {
    title: "Being evaluated",
    text: "A weak or incomplete ACR can sink the bid.",
  },
  {
    title: "Having it accepted",
    text: "The agency can test the product before it signs off.",
  },
  {
    title: "Renewing",
    text: "Last year's ACR doesn't cover this year's release.",
  },
];

const TITLE_II = [
  {
    title: "WCAG 2.1 AA",
    text: "The accessibility standard their web content and mobile apps have to meet.",
  },
  {
    title: "April 26, 2027",
    text: "The deadline for governments serving 50,000 people or more.",
  },
  {
    title: "April 26, 2028",
    text: "The deadline for smaller governments and all special districts.",
  },
];

const CASES = [
  {
    title: "Ineligible",
    subtitle: "Medicare agency bid, 2021",
    text: "A bidder's ACR left some sections blank and others unexplained. It was ruled ineligible, protested and lost. Its bid had other weaknesses, too.",
    href: "https://www.gao.gov/products/b-420030,b-420030.2",
    source: "GAO decision B-420030",
  },
  {
    title: "$2 million",
    subtitle: "California state contract, 2023",
    text: "Two contractors paid to settle a suit over a camping reservation website. It alleged that the contract required an accessible site and that they billed the state knowing theirs was not.",
    href: "https://www.relmanlaw.com/news-513",
    source: "Settlement announcement, Relman Colfax",
  },
  {
    title: "Sued",
    subtitle: "Department of Veterans Affairs lawsuit, 2024",
    text: "The VA was sued over health record software it bought. In 2025 the judge wrote that it “cannot use a contract to hide from its statutory obligations.” The vendor is now redesigning the product's interfaces.",
    href: "https://fedscoop.com/va-secretary-ehr-section-508-compliance-oracle-cerner/",
    source: "FedScoop, November 2026",
  },
];

const SERVICES = [
  {
    icon: Search,
    title: "Test",
    text: "We test your product by hand, from sign-in to alerts and reports, against the standard your buyer requires, such as WCAG 2.1 AA.",
    result: "A prioritized list of what fails and where",
  },
  {
    icon: CodeXml,
    title: "Fix",
    text: "Our developers correct the problems in the code alongside your engineers. Then we test again.",
    result: "Fixes confirmed by retesting",
  },
  {
    icon: FileCheck2,
    title: "Document",
    text: "We write the ACR for the version you are selling, measured against that standard.",
    result: "An ACR based on real test results",
  },
  {
    icon: RefreshCw,
    title: "Keep it current",
    text: "When your product changes, we retest it and update the ACR.",
    result: "Proof that keeps up with your releases",
  },
];

const TEST_FIRST = [
  {
    term: "Sign-in and multifactor prompts",
    text: "Can someone finish without a mouse, and before the code times out?",
  },
  {
    term: "Alerts and severity levels",
    text: "Is severity given in words as well as color? Is a new alert announced to a screen reader?",
  },
  {
    term: "Dashboards and charts",
    text: "Is the same information available as text or a table?",
  },
  {
    term: "Event tables and filters",
    text: "Can every sort, filter and row action be reached from the keyboard?",
  },
  {
    term: "Investigation graphs and maps",
    text: "Is there another way to follow the same path?",
  },
  {
    term: "Desktop agents and pop-ups",
    text: "Do they work with screen readers and follow the system's contrast settings?",
  },
];

const BOTH_SIDES = [
  {
    title: "We test the way federal agencies do",
    text: "Our team includes a certified DHS Trusted Tester. Agencies that use that process accept results only from certified testers.",
  },
  {
    title: "We sell software to government too",
    text: "Counties in Colorado and Utah use A3S, the accessibility platform we built. We keep our own ACR for it.",
  },
  {
    title: "We review vendor ACRs for buyers",
    text: "Our clients ask us to check the ACRs their vendors send them. We know which ones hold up.",
  },
  {
    title: "We are already approved",
    text: "We hold a Pennsylvania state IT contract, and Carahsoft offers our products to government buyers.",
  },
];

const SIMILAR_WORK = [
  {
    title: "Vertex Systems",
    subtitle: "Case management software",
    text: "We tested the application by keyboard and screen reader, fixed problems in its code and wrote its ACR.",
  },
  {
    title: "SubItUp",
    subtitle: "Employee scheduling software",
    text: "We tested its employee pages and walked its developers through what to fix.",
  },
  {
    title: "Marsh (formerly Mercer)",
    subtitle: "Contractor with government clients",
    text: "Marsh prepares documents for government clients who need them to be accessible. We test and correct them.",
  },
];

const ORGANIZATIONS = [
  {
    title: "State government",
    names: ["State of Colorado", "State of Alaska"],
  },
  {
    title: "Local government",
    names: [
      "El Paso County, Colorado",
      "El Paso County Sheriff's Office",
      "El Paso County Public Health",
      "Gilpin County, Colorado",
      "Kit Carson County, Colorado",
      "Saguache County, Colorado",
      "Box Elder County, Utah",
      "Sanpete County, Utah",
    ],
  },
  {
    title: "Software, health care and business",
    names: [
      "Marsh (formerly Mercer)",
      "Jackson Healthcare",
      "MRO Corp",
      "Vertex Systems",
      "SubItUp",
      "edCount",
      "Atlantic Realty Development",
    ],
  },
  {
    title: "Education and nonprofit",
    names: [
      "Fordham University",
      "Portland State University",
      "Education Affiliates",
      "Concorde Career Colleges",
      "Oprah Winfrey Charitable Foundation",
      "VisAbility Pittsburgh",
    ],
  },
];

const QUOTES = [
  {
    text: "The A3S program works like an extension of our team. They identify accessibility issues, fix them, retest, and monitor new releases. The monthly reports and expert support give us real confidence in compliance.",
    name: "T. Holmes",
    role: "Information Technology Director, Kit Carson County, Colorado",
  },
  {
    text: "I would definitely recommend Perspective Tester to other government agencies, nonprofits, and corporations trying to make their website accessible and/or compliant with digital accessibility laws.",
    name: "M. Bleyler",
    role: "Community Engagement Officer, Gilpin County, Colorado",
  },
  {
    text: "This has been a positive experience. It has made a very large and overwhelming project manageable!",
    name: "J. Stanley",
    role: "Communications and Public Relations Manager, El Paso County Public Health, Colorado",
  },
];

const CONTAINER = "container-padding-x container mx-auto";
const SOURCE_LINK =
  "inline-block py-0.5 text-sm font-medium underline underline-offset-4 hover:no-underline";

function NewTabMark() {
  return (
    <>
      <ExternalLink
        className="ml-1.5 inline h-3.5 w-3.5 align-[-0.125em]"
        aria-hidden="true"
      />
      <span className="sr-only"> (opens in a new tab)</span>
    </>
  );
}

// Lets a long label wrap when text spacing or size is increased on a phone.
const WRAPPING_BUTTON = "h-auto min-h-10 max-w-full whitespace-normal py-2";

export function CybersecurityPage() {
  return (
    <>
      <section className="bg-background section-padding-y border-b">
        <div className={CONTAINER}>
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-16">
            <div className="flex flex-col items-start gap-6">
              <Tagline className="h-auto min-h-7 py-1">
                <Landmark className="text-primary" aria-hidden="true" />
                For cybersecurity companies that sell to government
              </Tagline>
              <h1 className="heading-xl text-balance text-foreground">
                Keep your security software ready for government contracts
              </h1>
              <p className="max-w-xl text-base leading-relaxed text-muted-foreground lg:text-lg">
                Government agencies are legally responsible for the
                accessibility of the software they buy. We test your product,
                fix the code and prepare the Accessibility Conformance Report
                they ask for. Your engineers stay on their own work.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button asChild size="lg" className={WRAPPING_BUTTON}>
                  <a href="#call">
                    Set up a short call
                    <ArrowRight aria-hidden="true" />
                  </a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className={WRAPPING_BUTTON}
                >
                  <a href={REPORT_PDF} download={REPORT_FILENAME}>
                    <Download aria-hidden="true" />
                    Download the report (PDF)
                  </a>
                </Button>
              </div>
            </div>
            <div className="rounded-2xl bg-primary p-7 text-primary-foreground shadow-lg sm:p-9">
              <h2 className="text-xl font-semibold text-balance">
                Four points where accessibility can decide the sale
              </h2>
              <ol role="list" className="mt-7 flex list-none flex-col">
                {SALE_POINTS.map((point, index) => {
                  const last = index === SALE_POINTS.length - 1;
                  return (
                    <li key={point.title} className="flex gap-4">
                      <div
                        className="flex flex-col items-center"
                        aria-hidden="true"
                      >
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-foreground text-sm font-semibold text-primary">
                          {index + 1}
                        </span>
                        {last ? null : (
                          <span className="my-1 w-px flex-1 bg-primary-foreground/50" />
                        )}
                      </div>
                      <div className={last ? undefined : "pb-6"}>
                        <h3 className="pt-1 font-semibold">{point.title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-primary-foreground/90">
                          {point.text}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-primary section-padding-y text-primary-foreground">
        <div className={CONTAINER}>
          <div className="mx-auto max-w-6xl">
            <h2 className="heading-lg max-w-3xl text-balance">
              ADA Title II now reaches every state and local government
            </h2>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-primary-foreground/90 lg:text-lg">
              One accessibility standard applies to their digital services
              nationwide, including what they provide through a vendor. Your
              government customers need products that meet it, with an ACR to
              show it.
            </p>
            <ul role="list" className="mt-10 grid list-none gap-8 md:grid-cols-3">
              {TITLE_II.map((item) => (
                <li
                  key={item.title}
                  className="border-t-2 border-primary-foreground pt-5"
                >
                  <h3 className="text-3xl font-semibold tracking-tight">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-primary-foreground/90">
                    {item.text}
                  </p>
                </li>
              ))}
            </ul>
            {/* The site's focus ring is navy, so it needs a light one here. */}
            <a
              href="https://www.ada.gov/resources/2024-03-08-web-rule/"
              target="_blank"
              rel="noopener noreferrer"
              className={`${SOURCE_LINK} mt-8 focus-visible:outline-primary-foreground!`}
            >
              The rule, from the U.S. Department of Justice
              <NewTabMark />
            </a>
          </div>
        </div>
      </section>

      <section className="bg-secondary section-padding-y border-b">
        <div className={CONTAINER}>
          <div className="mx-auto max-w-6xl">
            <h2 className="heading-lg max-w-2xl text-balance text-foreground">
              When the work doesn&apos;t get done, it gets expensive
            </h2>
            <ul role="list" className="mt-10 grid list-none gap-6 md:grid-cols-3">
              {CASES.map((item) => (
                <li
                  key={item.title}
                  className="flex flex-col rounded-xl border bg-card p-6"
                >
                  <h3>
                    <span className="block text-3xl font-semibold tracking-tight text-primary">
                      {item.title}
                    </span>{" "}
                    <span className="mt-2 block text-sm font-semibold text-foreground">
                      {item.subtitle}
                    </span>
                  </h3>
                  <p className="mt-3 flex-1 text-base leading-relaxed text-muted-foreground">
                    {item.text}
                  </p>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${SOURCE_LINK} mt-5 text-primary`}
                  >
                    {item.source}
                    <NewTabMark />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section
        id="report"
        className="bg-background section-padding-y scroll-mt-16 border-b"
      >
        <div className={CONTAINER}>
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 md:grid-cols-[260px_1fr] lg:gap-16">
            <Image
              src={REPORT_COVER}
              alt=""
              width={935}
              height={1210}
              className="h-auto w-full max-w-[260px] rounded-md border shadow-lg"
            />
            <div>
              <h2 className="heading-lg text-balance text-foreground">
                Read the report: Accessibility in Government Software Contracts
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground lg:text-lg">
                See what ADA Title II means for companies that sell software to
                government, the standard and documentation each buyer requires,
                where a sale can fail, and eight questions to take to your
                product team.
              </p>
              <Button asChild size="lg" className={`${WRAPPING_BUTTON} mt-7`}>
                <a href={REPORT_PDF} download={REPORT_FILENAME}>
                  <Download aria-hidden="true" />
                  Get the report (PDF, 12 pages)
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section
        id="work"
        className="bg-secondary section-padding-y scroll-mt-16 border-b"
      >
        <div className={CONTAINER}>
          <div className="mx-auto max-w-6xl">
            <h2 className="heading-lg text-balance text-foreground">
              We do the accessibility work for you
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground lg:text-lg">
              FedRAMP covers security, not accessibility. Accessibility is its
              own job, and it often loses out to the product roadmap. Hand it to
              us.
            </p>
            <ol
              role="list"
              className="mt-10 grid list-none gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4"
            >
              {SERVICES.map(({ icon: Icon, title, text, result }) => (
                <li
                  key={title}
                  className="flex flex-col border-t-2 border-primary pt-5"
                >
                  <Icon className="h-6 w-6 text-primary" aria-hidden="true" />
                  <h3 className="mt-4 text-xl font-semibold text-foreground">
                    {title}
                  </h3>
                  <p className="mt-2 flex-1 text-base leading-relaxed text-muted-foreground">
                    {text}
                  </p>
                  <p className="mt-4 flex items-start gap-2 text-sm font-medium text-foreground lg:min-h-10">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <span>
                      <span className="sr-only">You get: </span>
                      {result}
                    </span>
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="bg-background section-padding-y border-b">
        <div className={CONTAINER}>
          <div className="mx-auto max-w-6xl">
            <h2 className="heading-lg text-balance text-foreground">
              Where we would test a security product first
            </h2>
            <dl className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
              {TEST_FIRST.map((item) => (
                <div key={item.term} className="border-l-4 border-primary pl-5">
                  <dt className="text-lg font-semibold text-foreground">
                    {item.term}
                  </dt>
                  <dd className="mt-1.5 text-base leading-relaxed text-muted-foreground">
                    {item.text}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="bg-secondary section-padding-y border-b">
        <div className={CONTAINER}>
          <div className="mx-auto max-w-6xl">
            <h2 className="heading-lg text-balance text-foreground">
              We work on both sides of the government sale
            </h2>
            <div className="mt-10 grid gap-x-12 gap-y-8 sm:grid-cols-2">
              {BOTH_SIDES.map((item) => (
                <div key={item.title} className="border-t-2 border-primary pt-5">
                  <h3 className="text-xl font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-muted-foreground">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
            <h2 className="heading-md mt-16 text-foreground">
              Work that looks like yours
            </h2>
            <ul role="list" className="mt-6 grid list-none gap-6 md:grid-cols-3">
              {SIMILAR_WORK.map((item) => (
                <li key={item.title} className="rounded-xl border bg-card p-6">
                  <h3>
                    <span className="block text-xl font-semibold text-foreground">
                      {item.title}
                    </span>{" "}
                    <span className="mt-1 block text-sm font-semibold text-primary">
                      {item.subtitle}
                    </span>
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                    {item.text}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-background section-padding-y border-b">
        <div className={CONTAINER}>
          <div className="mx-auto max-w-6xl">
            <h2 className="heading-lg text-balance text-foreground">
              Organizations we have worked with
            </h2>
            <div className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {ORGANIZATIONS.map((group) => (
                <div key={group.title}>
                  <h3 className="border-b-2 border-primary pb-3 text-lg font-semibold text-foreground lg:min-h-18">
                    {group.title}
                  </h3>
                  <ul
                    role="list"
                    className="mt-4 list-none space-y-2.5 text-base text-foreground"
                  >
                    {group.names.map((name) => (
                      <li key={name}>{name}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <h2 className="heading-md mt-16 text-foreground">
              What our clients say
            </h2>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {QUOTES.map((quote) => (
                <figure
                  key={quote.name}
                  className="flex flex-col justify-between rounded-xl border bg-card p-6"
                >
                  <blockquote className="text-lg leading-relaxed font-medium text-foreground">
                    <p>“{quote.text}”</p>
                  </blockquote>
                  <figcaption className="mt-5 text-sm leading-relaxed text-muted-foreground">
                    <span className="block font-semibold text-foreground">
                      {quote.name}
                    </span>
                    {quote.role}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="call" className="bg-secondary section-padding-y scroll-mt-16">
        <div className={CONTAINER}>
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
            <div>
              <h2 className="heading-lg text-balance text-foreground">
                Set up a short call
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground lg:text-lg">
                Tell us what you sell to government. We will talk through what
                your buyers ask for and what it would take to get your product
                there.
              </p>
              <p className="mt-6 text-base leading-relaxed text-muted-foreground">
                Prefer email? Write to{" "}
                <a
                  href="mailto:jmckee@perspectivetester.com"
                  className="font-medium text-primary underline underline-offset-4 [overflow-wrap:anywhere] hover:no-underline"
                >
                  jmckee@perspectivetester.com
                </a>
                .
              </p>
            </div>
            <CybersecurityCallForm />
          </div>
        </div>
      </section>
    </>
  );
}
