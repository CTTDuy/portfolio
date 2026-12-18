export const siteConfig = {
  name: "Duy Cao",
  title: "QA / Automation Engineer",
  description:
    "Duy Cao, QA and automation engineer in Ho Chi Minh City. Playwright, API, RBAC and multi-language testing.",
  accentColor: "#0f6b4f",
  social: {
    email: "",
    linkedin: "",
    twitter: "",
    github: "https://github.com/CTTDuy",
  },
  aboutMe:
    "I build test automation for products where a wrong permission or a wrong number is expensive: multi-cloud infrastructure and corporate finance. Four years across manual and automated testing, mostly Playwright in TypeScript and Python, with API, database, RBAC and multi-language checks behind the UI tests. Based in Ho Chi Minh City, working in Vietnamese and English.",
  skills: [
    "Playwright",
    "TypeScript",
    "Python / pytest",
    "REST API testing",
    "Postman",
    "PostgreSQL",
    "RBAC testing",
    "i18n testing",
    "Selenium",
    "Katalon Studio",
    "Jenkins",
    "Allure",
    "Jira",
    "Git",
  ],
  projects: [
    {
      name: "OrangeHRM test suite",
      description:
        "662 manual test cases across 14 modules and a Page Object framework with 72 critical-path tests in 11 spec files. Logs in once and reuses the session; every test cleans up the records it creates. GitHub Actions type-checks every push and runs the full suite weekly.",
      link: "https://github.com/CTTDuy/orangehrm-playwright-ts-automation",
      skills: ["Playwright", "TypeScript", "Allure", "GitHub Actions"],
    },
    {
      name: "Giá vàng",
      description:
        "A gold-price tracker for seven Vietnamese shops. A scheduled Python job collects prices into a sheet, and a static page reads it live and charts the last 7 and 90 days.",
      link: "https://cttduy.github.io/gia-vang/",
      skills: ["Python", "Google Sheets", "GitHub Pages"],
    },
    {
      name: "QA room",
      description:
        "A local page that shows a small team of AI coding sessions at work: who is busy or blocked, which questions wait for a decision, and the messages between them. Two designs over one data source, a scripted demo mode, standard-library Python only.",
      link: "https://github.com/CTTDuy/qa-room",
      skills: ["Python", "JavaScript", "AI agents"],
    },
    {
      name: "ISTQB có gì mới",
      description:
        "What changed in the ISTQB syllabi up to late 2026 and how CTFL v4.0 differs from the 2018 version, with flash cards and a self-test. In Vietnamese.",
      link: "https://cttduy.github.io/istqb-on-tap/",
      skills: ["ISTQB", "Study notes"],
    },
  ],
  experience: [
    {
      company: "Skylab Innogram Vietnam",
      title: "QA Engineer",
      dateRange: "Mar 2025 - Present",
      bullets: [
        "Corporate finance SaaS: designed and own a Playwright framework in TypeScript and Python (pytest) with 180+ domain test files across 15 business domains, plus UI screening, security, TLS and performance suites",
        "Built an RBAC consistency auditor that cross-checks persona, role, permission and RACI matrix across four data layers, so permission mismatches surface before release",
        "Automated Telegram bot end-to-end tests with Telethon; test three locales (Korean, English, Vietnamese) and verify backend state with direct PostgreSQL queries",
        "Multi-cloud management platform: built and documented 245 automated API test cases across about 30 resource areas, from VM lifecycle to Kubernetes clusters",
        "Wrote a 307-check permission matrix over about 195 REST endpoints, validating admin and user access for every resource action",
        "Owned onboarding of new environments, wrote the team's four-phase runbook series, and ran tenant-creation performance tests",
      ],
    },
    {
      company: "TMA Solutions",
      title: "Automation Tester",
      dateRange: "Jan 2023 - Mar 2025",
      bullets: [
        "Railway SCADA system: manual testing of safety-critical functions such as fire alarm, automatic gates, HVAC and station device telemetry",
        "Clinical trial management system: automation for regulated workflows with electronic records and audit trail",
        "Built a Katalon Studio (Groovy) suite with 70%+ automation coverage and reusable custom keywords; ran regression in Jenkins",
        "Validated REST APIs against Swagger schemas and kept a requirement-to-test traceability matrix for audits",
      ],
    },
    {
      company: "NashTech",
      title: "Automation Tester, intern",
      dateRange: "Sep 2022 - Dec 2022",
      bullets: [
        "Wrote Selenium and C# automation scripts and assessed which acceptance criteria were worth automating",
      ],
    },
  ],
  education: [
    {
      school: "Ton Duc Thang University",
      degree: "Bachelor of Science in Computer Science",
      dateRange: "2017 - 2022",
      achievements: [],
    },
    {
      school: "Certificates",
      degree: "ISTQB Certified Tester, Foundation Level",
      dateRange: "Dec 2024",
      achievements: ["TOEIC 870 (Mar 2025)"],
    },
  ],
};
