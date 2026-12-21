// The campaign article as a blog post, so it renders in the site's blog
// template and appears in the blog list, RSS feed and sitemap. Review builds
// only: every export below is inert unless campaignReviewEnabled().
// Body text is the article's original copy, converted to the Portable Text
// shape that ArticleBody renders for Sanity posts.
import type { BlogPost } from "@/lib/blog";
import { campaignReviewEnabled } from "./review-mode";
import { BLOG_PATH } from "./review-routes";

// Placeholder publication date (the package date) until the real one is set.
const DATE = "2026-12-21";

export const campaignBlogPost: BlogPost = {
  slug: BLOG_PATH.slice("/blog/".length),
  title: "When Authorized Users Cannot Operate Security Software",
  description: "Accessibility belongs in the product conversation, alongside reliability and security. An interface barrier can prevent an authorized person from doing the work your software was designed to make possible.",
  author: { name: "Perspective Tester team", role: "", photo: "/pt-logo.png" },
  date: DATE,
  dateLabel: "December 21, 2026",
  heroImage: "/pt-logo.png",
  hasHero: false,
  heroAlt: "",
  tags: ["Cybersecurity & accessibility"],
  body: [
  {
    "_key": "k9",
    "_type": "block",
    "style": "normal",
    "markDefs": [],
    "children": [
      {
        "_key": "k10",
        "_type": "span",
        "text": "Imagine an authorized analyst who signs in, filters alerts, identifies the affected asset, investigates severity, executes an approved response and verifies the outcome. An analyst may use a screen reader or keyboard. A dashboard shows a critical finding, but only its red color identifies the risk. A new alert appears, yet the analyst’s assistive technology does not announce it. These are hypothetical examples, not findings about any vendor. Test the sequence from alert discovery to acknowledgment. If an authorized analyst cannot complete a step, record the barrier, its impact and the result after remediation. Not every accessibility barrier is a security vulnerability. Test the actual consequence for the authorized task.",
        "marks": []
      }
    ]
  },
  {
    "_key": "k11",
    "_type": "block",
    "style": "h2",
    "markDefs": [],
    "children": [
      {
        "_key": "k12",
        "_type": "span",
        "text": "Start with the tasks, not the checklist",
        "marks": []
      }
    ]
  },
  {
    "_key": "k13",
    "_type": "block",
    "style": "normal",
    "markDefs": [
      {
        "_key": "k15",
        "_type": "link",
        "href": "https://www.access-board.gov/ict/"
      },
      {
        "_key": "k18",
        "_type": "link",
        "href": "https://www.w3.org/TR/WCAG21/"
      },
      {
        "_key": "k21",
        "_type": "link",
        "href": "https://www.w3.org/TR/WCAG22/"
      }
    ],
    "children": [
      {
        "_key": "k14",
        "_type": "span",
        "text": "Assess the applicable standard. Revised federal Section 508 incorporates WCAG 2.0 A and AA plus other applicable ICT requirements. WCAG 2.1 AA is the technical baseline for covered state and local web and mobile content under the Title II rule. WCAG 2.2 is a useful additional design target unless specifically required by the procurement. Status messages at 4.1.3 were added in WCAG 2.1. Accessible authentication at 3.3.8 was added in WCAG 2.2. ",
        "marks": []
      },
      {
        "_key": "k16",
        "_type": "span",
        "text": "Revised Section 508 Standards",
        "marks": [
          "k15"
        ]
      },
      {
        "_key": "k17",
        "_type": "span",
        "text": "; ",
        "marks": []
      },
      {
        "_key": "k19",
        "_type": "span",
        "text": "WCAG 2.1",
        "marks": [
          "k18"
        ]
      },
      {
        "_key": "k20",
        "_type": "span",
        "text": "; ",
        "marks": []
      },
      {
        "_key": "k22",
        "_type": "span",
        "text": "WCAG 2.2",
        "marks": [
          "k21"
        ]
      },
      {
        "_key": "k23",
        "_type": "span",
        "text": ".",
        "marks": []
      }
    ]
  },
  {
    "_key": "k24",
    "_type": "block",
    "style": "normal",
    "markDefs": [
      {
        "_key": "k26",
        "_type": "link",
        "href": "https://www.w3.org/TR/WCAG22/#accessible-authentication-minimum"
      }
    ],
    "children": [
      {
        "_key": "k25",
        "_type": "span",
        "text": "Consider sign-in and account recovery. If authentication depends on a memory task or puzzle without a suitable alternative or assistance mechanism, some users may be blocked. WCAG 2.2 addresses accessible authentication while allowing the options described in the criterion. This is not an instruction to remove security controls; it is a reason to design accessible ways to satisfy them. ",
        "marks": []
      },
      {
        "_key": "k27",
        "_type": "span",
        "text": "WCAG 2.2, 3.3.8",
        "marks": [
          "k26"
        ]
      }
    ]
  },
  {
    "_key": "k28",
    "_type": "block",
    "style": "normal",
    "markDefs": [
      {
        "_key": "k30",
        "_type": "link",
        "href": "https://www.w3.org/TR/WCAG22/#keyboard"
      },
      {
        "_key": "k33",
        "_type": "link",
        "href": "https://www.w3.org/TR/WCAG22/#use-of-color"
      },
      {
        "_key": "k36",
        "_type": "link",
        "href": "https://www.w3.org/TR/WCAG22/#non-text-content"
      }
    ],
    "children": [
      {
        "_key": "k29",
        "_type": "span",
        "text": "Consider the dashboard. Keyboard users need to reach and operate the controls; color should not be the only visual way information is communicated. Give charts meaningful labels and provide an alternative representation of the data. ",
        "marks": []
      },
      {
        "_key": "k31",
        "_type": "span",
        "text": "WCAG 2.2, 2.1.1",
        "marks": [
          "k30"
        ]
      },
      {
        "_key": "k32",
        "_type": "span",
        "text": "; ",
        "marks": []
      },
      {
        "_key": "k34",
        "_type": "span",
        "text": "1.4.1",
        "marks": [
          "k33"
        ]
      },
      {
        "_key": "k35",
        "_type": "span",
        "text": "; ",
        "marks": []
      },
      {
        "_key": "k37",
        "_type": "span",
        "text": "1.1.1",
        "marks": [
          "k36"
        ]
      },
      {
        "_key": "k38",
        "_type": "span",
        "text": ".",
        "marks": []
      }
    ]
  },
  {
    "_key": "k39",
    "_type": "block",
    "style": "normal",
    "markDefs": [
      {
        "_key": "k41",
        "_type": "link",
        "href": "https://www.w3.org/TR/WCAG22/#status-messages"
      }
    ],
    "children": [
      {
        "_key": "k40",
        "_type": "span",
        "text": "Consider a new notification that appears without moving focus. WCAG 2.2 calls for covered status messages to be programmatically available so assistive technology can present them without requiring focus. Test the actual alert and acknowledgment workflow, including confirmation of the action. ",
        "marks": []
      },
      {
        "_key": "k42",
        "_type": "span",
        "text": "WCAG 2.2, 4.1.3",
        "marks": [
          "k41"
        ]
      },
      {
        "_key": "k43",
        "_type": "span",
        "text": ".",
        "marks": []
      }
    ]
  },
  {
    "_key": "k44",
    "_type": "block",
    "style": "normal",
    "markDefs": [
      {
        "_key": "k46",
        "_type": "link",
        "href": "https://www.w3.org/TR/WCAG22/#captions-prerecorded"
      },
      {
        "_key": "k49",
        "_type": "link",
        "href": "https://www.w3.org/TR/WCAG22/#info-and-relationships"
      }
    ],
    "children": [
      {
        "_key": "k45",
        "_type": "span",
        "text": "And consider the training. Captions for applicable prerecorded audio in synchronized media and meaningful document structure are among the accessibility requirements in WCAG. Check the procedures employees must follow, too. ",
        "marks": []
      },
      {
        "_key": "k47",
        "_type": "span",
        "text": "WCAG 2.2, 1.2.2",
        "marks": [
          "k46"
        ]
      },
      {
        "_key": "k48",
        "_type": "span",
        "text": "; ",
        "marks": []
      },
      {
        "_key": "k50",
        "_type": "span",
        "text": "1.3.1",
        "marks": [
          "k49"
        ]
      },
      {
        "_key": "k51",
        "_type": "span",
        "text": ".",
        "marks": []
      }
    ]
  },
  {
    "_key": "k52",
    "_type": "block",
    "style": "h2",
    "markDefs": [],
    "children": [
      {
        "_key": "k53",
        "_type": "span",
        "text": "Government customers need evidence",
        "marks": []
      }
    ]
  },
  {
    "_key": "k54",
    "_type": "block",
    "style": "normal",
    "markDefs": [
      {
        "_key": "k56",
        "_type": "link",
        "href": "https://www.section508.gov/blog/Compliance-or-Conformance/"
      },
      {
        "_key": "k59",
        "_type": "link",
        "href": "https://www.section508.gov/sell/acr/"
      }
    ],
    "children": [
      {
        "_key": "k55",
        "_type": "span",
        "text": "Section 508 requires federal agencies to address accessibility in the technology they develop, acquire, use and maintain. The duty is on the agency; applicable procurement requirements govern what a vendor must deliver. An ACR gives government buyers product-specific information to assess conformance. ",
        "marks": []
      },
      {
        "_key": "k57",
        "_type": "span",
        "text": "Section508.gov: compliance or conformance",
        "marks": [
          "k56"
        ]
      },
      {
        "_key": "k58",
        "_type": "span",
        "text": "; ",
        "marks": []
      },
      {
        "_key": "k60",
        "_type": "span",
        "text": "ACR guidance",
        "marks": [
          "k59"
        ]
      },
      {
        "_key": "k61",
        "_type": "span",
        "text": ".",
        "marks": []
      }
    ]
  },
  {
    "_key": "k62",
    "_type": "block",
    "style": "normal",
    "markDefs": [
      {
        "_key": "k64",
        "_type": "link",
        "href": "https://www.ada.gov/resources/2024-03-08-web-rule/"
      },
      {
        "_key": "k67",
        "_type": "link",
        "href": "https://www.ada.gov/resources/web-rule-first-steps/"
      }
    ],
    "children": [
      {
        "_key": "k63",
        "_type": "span",
        "text": "For state and local governments, the Department of Justice’s Title II rule sets WCAG 2.1 AA as the technical standard for covered web content and mobile apps, with specified exceptions. Current guidance following the April 2026 extension sets deadlines of April 26, 2027 for entities with populations of 50,000 or more, and April 26, 2028 for smaller entities and special districts. The scope is important: not every cybersecurity interface is necessarily covered. ",
        "marks": []
      },
      {
        "_key": "k65",
        "_type": "span",
        "text": "DOJ fact sheet",
        "marks": [
          "k64"
        ]
      },
      {
        "_key": "k66",
        "_type": "span",
        "text": "; ",
        "marks": []
      },
      {
        "_key": "k68",
        "_type": "span",
        "text": "DOJ’s current deadline guidance",
        "marks": [
          "k67"
        ]
      },
      {
        "_key": "k69",
        "_type": "span",
        "text": ".",
        "marks": []
      }
    ]
  },
  {
    "_key": "k70",
    "_type": "block",
    "style": "h2",
    "markDefs": [],
    "children": [
      {
        "_key": "k71",
        "_type": "span",
        "text": "Why this matters to the software business",
        "marks": []
      }
    ]
  },
  {
    "_key": "k72",
    "_type": "block",
    "style": "normal",
    "markDefs": [
      {
        "_key": "k74",
        "_type": "link",
        "href": "https://www.section508.gov/sell/acr/"
      }
    ],
    "children": [
      {
        "_key": "k73",
        "_type": "span",
        "text": "Applicable accessibility requirements may shape the evaluation of government proposals. Current, version-specific evidence can help a provider address those requirements. ",
        "marks": []
      },
      {
        "_key": "k75",
        "_type": "span",
        "text": "GSA’s procurement evidence guidance",
        "marks": [
          "k74"
        ]
      },
      {
        "_key": "k76",
        "_type": "span",
        "text": ".",
        "marks": []
      }
    ]
  },
  {
    "_key": "k77",
    "_type": "block",
    "style": "normal",
    "markDefs": [
      {
        "_key": "k79",
        "_type": "link",
        "href": "https://www.section508.gov/sell/acr-supplement/"
      }
    ],
    "children": [
      {
        "_key": "k78",
        "_type": "span",
        "text": "Do not wait until delivery to discover barriers in key workflows. Some contracts require accessibility verification before acceptance and corrective work at the contractor’s expense. ",
        "marks": []
      },
      {
        "_key": "k80",
        "_type": "span",
        "text": "GSA’s sample acceptance and corrective-work language",
        "marks": [
          "k79"
        ]
      },
      {
        "_key": "k81",
        "_type": "span",
        "text": " describes recommended language, not a requirement in every award.",
        "marks": []
      }
    ]
  },
  {
    "_key": "k82",
    "_type": "block",
    "style": "normal",
    "markDefs": [
      {
        "_key": "k84",
        "_type": "link",
        "href": "https://www.ada.gov/resources/web-rule-first-steps/"
      }
    ],
    "children": [
      {
        "_key": "k83",
        "_type": "span",
        "text": "Keep evidence aligned with the product as customers consider renewals or additional modules. ",
        "marks": []
      },
      {
        "_key": "k85",
        "_type": "span",
        "text": "DOJ’s guidance for state and local governments",
        "marks": [
          "k84"
        ]
      },
      {
        "_key": "k86",
        "_type": "span",
        "text": " discusses reviewing vendor arrangements where accessibility barriers exist. No individual finding proves a contract will be lost. Awards, renewals and costs depend on the actual contract, evaluation and product.",
        "marks": []
      }
    ]
  },
  {
    "_key": "k87",
    "_type": "block",
    "style": "h2",
    "markDefs": [],
    "children": [
      {
        "_key": "k88",
        "_type": "span",
        "text": "Turn a report into a better product",
        "marks": []
      }
    ]
  },
  {
    "_key": "k89",
    "_type": "block",
    "style": "normal",
    "markDefs": [],
    "children": [
      {
        "_key": "k90",
        "_type": "span",
        "text": "We recommend using the report as the beginning of the engineering conversation. Choose a current release and a set of essential tasks. Test them with relevant assistive technology. Agree on user participation and representative coverage. Put reproducible failures into the engineering backlog. Fix the underlying code, then independently repeat the same tasks. Update the ACR with the results of that evaluation, including what remains unresolved.",
        "marks": []
      }
    ]
  },
  {
    "_key": "k91",
    "_type": "block",
    "style": "normal",
    "markDefs": [],
    "children": [
      {
        "_key": "k92",
        "_type": "span",
        "text": "This is the approach we would take to a cybersecurity product. It does not substitute for a security audit and it does not guarantee a legal outcome. It gives engineering and procurement teams a clearer record of what was tested and what changed.",
        "marks": []
      }
    ]
  },
  {
    "_key": "k93",
    "_type": "block",
    "style": "h2",
    "markDefs": [],
    "children": [
      {
        "_key": "k94",
        "_type": "span",
        "text": "Build accessibility into the release cycle",
        "marks": []
      }
    ]
  },
  {
    "_key": "k95",
    "_type": "block",
    "style": "normal",
    "markDefs": [],
    "children": [
      {
        "_key": "k96",
        "_type": "span",
        "text": "We recommend adding the priority workflows to release acceptance tests. When an authentication component, dashboard, notification or training flow changes, check its accessibility again. Keep the report aligned with the version buyers are evaluating. Perspective Tester helps teams assess the current release, fix barriers in code, verify the corrected workflows, update the ACR and monitor subsequent changes. The result is evidence that supports procurement and delivery decisions, not an assurance of award or renewal.",
        "marks": []
      }
    ]
  },
  {
    "_key": "k97",
    "_type": "block",
    "style": "normal",
    "markDefs": [],
    "children": [
      {
        "_key": "k98",
        "_type": "span",
        "text": "Track remediation hours, repeat defects, acceptance findings and buyer questions. Use those facts to decide where to invest engineering effort. Ask for evidence from the release the buyer will use. Can the analyst complete the task? Does the report identify the version, tested workflows and remaining exceptions?",
        "marks": []
      }
    ]
  },
  {
    "_key": "k99",
    "_type": "block",
    "style": "normal",
    "markDefs": [
      {
        "_key": "k100",
        "_type": "link",
        "href": "/resources/accessibility/government-software-sales-report"
      }
    ],
    "children": [
      {
        "_key": "k101",
        "_type": "span",
        "text": "Read the executive report online",
        "marks": [
          "k100"
        ]
      },
      {
        "_key": "k102",
        "_type": "span",
        "text": ".",
        "marks": []
      }
    ]
  },
  {
    "_key": "k103",
    "_type": "block",
    "style": "normal",
    "markDefs": [
      {
        "_key": "k104",
        "_type": "link",
        "href": "/services/from-conformance-report-to-fixed-product"
      },
      {
        "_key": "k107",
        "_type": "link",
        "href": "/contact"
      }
    ],
    "children": [
      {
        "_key": "k105",
        "_type": "span",
        "text": "Explore our testing-to-remediation process",
        "marks": [
          "k104"
        ]
      },
      {
        "_key": "k106",
        "_type": "span",
        "text": " or ",
        "marks": []
      },
      {
        "_key": "k108",
        "_type": "span",
        "text": "talk to our team",
        "marks": [
          "k107"
        ]
      },
      {
        "_key": "k109",
        "_type": "span",
        "text": ".",
        "marks": []
      }
    ]
  },
  {
    "_key": "k110",
    "_type": "block",
    "style": "h2",
    "markDefs": [],
    "children": [
      {
        "_key": "k111",
        "_type": "span",
        "text": "Related reading",
        "marks": []
      }
    ]
  },
  {
    "_key": "k112",
    "_type": "block",
    "style": "normal",
    "markDefs": [
      {
        "_key": "k113",
        "_type": "link",
        "href": "/resources/accessibility-and-government-software-sales"
      }
    ],
    "children": [
      {
        "_key": "k114",
        "_type": "span",
        "text": "Read our guide to accessibility and government software sales",
        "marks": [
          "k113"
        ]
      }
    ]
  },
  {
    "_key": "k115",
    "_type": "block",
    "style": "normal",
    "markDefs": [
      {
        "_key": "k116",
        "_type": "link",
        "href": "/blog/why-government-procurement-looks-at-your-accessibility-practices"
      }
    ],
    "children": [
      {
        "_key": "k117",
        "_type": "span",
        "text": "Why Government Procurement Looks at Your Accessibility Practices, Not Just Your Product",
        "marks": [
          "k116"
        ]
      }
    ],
    "listItem": "bullet",
    "level": 1
  },
  {
    "_key": "k118",
    "_type": "block",
    "style": "normal",
    "markDefs": [
      {
        "_key": "k119",
        "_type": "link",
        "href": "/blog/va-admits-it-knowingly-bought-software-that-fell-short-of-federal-accessibility-law"
      }
    ],
    "children": [
      {
        "_key": "k120",
        "_type": "span",
        "text": "VA admits it knowingly bought software that fell short of federal accessibility law",
        "marks": [
          "k119"
        ]
      }
    ],
    "listItem": "bullet",
    "level": 1
  },
  {
    "_key": "k121",
    "_type": "block",
    "style": "normal",
    "markDefs": [
      {
        "_key": "k122",
        "_type": "link",
        "href": "/services/accessibility-for-cybersecurity-companies"
      }
    ],
    "children": [
      {
        "_key": "k123",
        "_type": "span",
        "text": "Accessibility for Cybersecurity Companies",
        "marks": [
          "k122"
        ]
      }
    ],
    "listItem": "bullet",
    "level": 1
  },
  {
    "_key": "k124",
    "_type": "block",
    "style": "normal",
    "markDefs": [
      {
        "_key": "k125",
        "_type": "link",
        "href": "/services/from-conformance-report-to-fixed-product"
      }
    ],
    "children": [
      {
        "_key": "k126",
        "_type": "span",
        "text": "From Conformance Report to Fixed Product",
        "marks": [
          "k125"
        ]
      }
    ],
    "listItem": "bullet",
    "level": 1
  }
] as unknown as BlogPost["body"],
  content: [
  {
    "type": "paragraph",
    "text": "Imagine an authorized analyst who signs in, filters alerts, identifies the affected asset, investigates severity, executes an approved response and verifies the outcome. An analyst may use a screen reader or keyboard. A dashboard shows a critical finding, but only its red color identifies the risk. A new alert appears, yet the analyst’s assistive technology does not announce it. These are hypothetical examples, not findings about any vendor. Test the sequence from alert discovery to acknowledgment. If an authorized analyst cannot complete a step, record the barrier, its impact and the result after remediation. Not every accessibility barrier is a security vulnerability. Test the actual consequence for the authorized task."
  },
  {
    "type": "heading",
    "text": "Start with the tasks, not the checklist"
  },
  {
    "type": "paragraph",
    "text": "Assess the applicable standard. Revised federal Section 508 incorporates WCAG 2.0 A and AA plus other applicable ICT requirements. WCAG 2.1 AA is the technical baseline for covered state and local web and mobile content under the Title II rule. WCAG 2.2 is a useful additional design target unless specifically required by the procurement. Status messages at 4.1.3 were added in WCAG 2.1. Accessible authentication at 3.3.8 was added in WCAG 2.2. Revised Section 508 Standards; WCAG 2.1; WCAG 2.2."
  },
  {
    "type": "paragraph",
    "text": "Consider sign-in and account recovery. If authentication depends on a memory task or puzzle without a suitable alternative or assistance mechanism, some users may be blocked. WCAG 2.2 addresses accessible authentication while allowing the options described in the criterion. This is not an instruction to remove security controls; it is a reason to design accessible ways to satisfy them. WCAG 2.2, 3.3.8"
  },
  {
    "type": "paragraph",
    "text": "Consider the dashboard. Keyboard users need to reach and operate the controls; color should not be the only visual way information is communicated. Give charts meaningful labels and provide an alternative representation of the data. WCAG 2.2, 2.1.1; 1.4.1; 1.1.1."
  },
  {
    "type": "paragraph",
    "text": "Consider a new notification that appears without moving focus. WCAG 2.2 calls for covered status messages to be programmatically available so assistive technology can present them without requiring focus. Test the actual alert and acknowledgment workflow, including confirmation of the action. WCAG 2.2, 4.1.3."
  },
  {
    "type": "paragraph",
    "text": "And consider the training. Captions for applicable prerecorded audio in synchronized media and meaningful document structure are among the accessibility requirements in WCAG. Check the procedures employees must follow, too. WCAG 2.2, 1.2.2; 1.3.1."
  },
  {
    "type": "heading",
    "text": "Government customers need evidence"
  },
  {
    "type": "paragraph",
    "text": "Section 508 requires federal agencies to address accessibility in the technology they develop, acquire, use and maintain. The duty is on the agency; applicable procurement requirements govern what a vendor must deliver. An ACR gives government buyers product-specific information to assess conformance. Section508.gov: compliance or conformance; ACR guidance."
  },
  {
    "type": "paragraph",
    "text": "For state and local governments, the Department of Justice’s Title II rule sets WCAG 2.1 AA as the technical standard for covered web content and mobile apps, with specified exceptions. Current guidance following the April 2026 extension sets deadlines of April 26, 2027 for entities with populations of 50,000 or more, and April 26, 2028 for smaller entities and special districts. The scope is important: not every cybersecurity interface is necessarily covered. DOJ fact sheet; DOJ’s current deadline guidance."
  },
  {
    "type": "heading",
    "text": "Why this matters to the software business"
  },
  {
    "type": "paragraph",
    "text": "Applicable accessibility requirements may shape the evaluation of government proposals. Current, version-specific evidence can help a provider address those requirements. GSA’s procurement evidence guidance."
  },
  {
    "type": "paragraph",
    "text": "Do not wait until delivery to discover barriers in key workflows. Some contracts require accessibility verification before acceptance and corrective work at the contractor’s expense. GSA’s sample acceptance and corrective-work language describes recommended language, not a requirement in every award."
  },
  {
    "type": "paragraph",
    "text": "Keep evidence aligned with the product as customers consider renewals or additional modules. DOJ’s guidance for state and local governments discusses reviewing vendor arrangements where accessibility barriers exist. No individual finding proves a contract will be lost. Awards, renewals and costs depend on the actual contract, evaluation and product."
  },
  {
    "type": "heading",
    "text": "Turn a report into a better product"
  },
  {
    "type": "paragraph",
    "text": "We recommend using the report as the beginning of the engineering conversation. Choose a current release and a set of essential tasks. Test them with relevant assistive technology. Agree on user participation and representative coverage. Put reproducible failures into the engineering backlog. Fix the underlying code, then independently repeat the same tasks. Update the ACR with the results of that evaluation, including what remains unresolved."
  },
  {
    "type": "paragraph",
    "text": "This is the approach we would take to a cybersecurity product. It does not substitute for a security audit and it does not guarantee a legal outcome. It gives engineering and procurement teams a clearer record of what was tested and what changed."
  },
  {
    "type": "heading",
    "text": "Build accessibility into the release cycle"
  },
  {
    "type": "paragraph",
    "text": "We recommend adding the priority workflows to release acceptance tests. When an authentication component, dashboard, notification or training flow changes, check its accessibility again. Keep the report aligned with the version buyers are evaluating. Perspective Tester helps teams assess the current release, fix barriers in code, verify the corrected workflows, update the ACR and monitor subsequent changes. The result is evidence that supports procurement and delivery decisions, not an assurance of award or renewal."
  },
  {
    "type": "paragraph",
    "text": "Track remediation hours, repeat defects, acceptance findings and buyer questions. Use those facts to decide where to invest engineering effort. Ask for evidence from the release the buyer will use. Can the analyst complete the task? Does the report identify the version, tested workflows and remaining exceptions?"
  },
  {
    "type": "paragraph",
    "text": "Read the executive report online."
  },
  {
    "type": "paragraph",
    "text": "Explore our testing-to-remediation process or talk to our team."
  },
  {
    "type": "heading",
    "text": "Related reading"
  },
  {
    "type": "paragraph",
    "text": "Read our guide to accessibility and government software sales"
  },
  {
    "type": "paragraph",
    "text": "Why Government Procurement Looks at Your Accessibility Practices, Not Just Your Product"
  },
  {
    "type": "paragraph",
    "text": "VA admits it knowingly bought software that fell short of federal accessibility law"
  },
  {
    "type": "paragraph",
    "text": "Accessibility for Cybersecurity Companies"
  },
  {
    "type": "paragraph",
    "text": "From Conformance Report to Fixed Product"
  }
] as BlogPost["content"],
};

/** Adds the campaign post to a date-sorted list of posts in review builds. */
export function withCampaignPosts<T extends { slug: string; date: string }>(
  posts: T[],
): (T | BlogPost)[] {
  if (!campaignReviewEnabled() || posts.some((p) => p.slug === campaignBlogPost.slug)) {
    return posts;
  }
  return [...posts, campaignBlogPost].sort((a, b) => b.date.localeCompare(a.date));
}
