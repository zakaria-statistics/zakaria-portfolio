// Professional case studies. Rules: the client stays anonymous, a design is never
// presented as deployed, and no figures without Zakaria's approval.

export interface CaseStudy {
  slug: string;
  title: string;
  summary: string;
  status: string;
  problem: string[];
  contribution: string[];
  diagram: { caption: string; text: string };
  decisions: { title: string; text: string }[];
  limits: string[];
  tools: string[];
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "azure-foundation",
    title: "Private Azure access for business applications",
    summary: "Applications need databases and storage without exposing them to the internet. I contributed to the network design and to moving file storage to Azure.",
    status: "Storage move: contributed. Network: target design, not a description of what is deployed.",
    problem: [
      "Several applications needed predictable access to databases, file storage and shared services, with production kept apart from everything else.",
      "Engineers and pipelines also needed access, without opening services to everyone.",
    ],
    contribution: [
      "Assessed isolation, network flow and access needs for the applications.",
      "Contributed to a hub and spoke network design: separate networks, security rules, routing, private endpoints and private DNS.",
      "Contributed to moving file storage from MinIO to Azure Blob Storage.",
      "Designed an approach for Terraform network modules with remote state, and studied AKS as an option.",
    ],
    diagram: {
      caption: "The target design, simplified.",
      text: ` engineers ──────► VPN ──► shared hub ──┬──► non-production
                           firewall     │    apps, database, storage
 private runner ─────────► private DNS  │
                                        └──► production
                                             apps, database, storage`,
    },
    decisions: [
      { title: "Private endpoints with private DNS", text: "The normal storage name has to resolve to the private address from inside the network. If private DNS is wrong, the name may resolve to the public address or not at all." },
      { title: "A working name is not working storage", text: "DNS, route, network rule and permission can each fail alone. The plan checks each one, then confirms that the application can read a file." },
      { title: "Managing is not reading", text: "The right to manage a storage account in Azure does not by itself give the right to read its data." },
    ],
    limits: [
      "The client provided the VPN and managed its own infrastructure.",
      "Terraform and AKS were design work here. I practise both in my own labs.",
    ],
    tools: ["Azure Blob Storage", "MinIO", "Azure networking (design)", "Private Endpoint and DNS (design)", "Terraform (design)"],
  },
  {
    slug: "application-modernisation",
    title: "Modernising business applications, with tests that guard behaviour",
    summary: "A legacy .NET application rebuilt alongside new ones. I worked on how they are built, tested, released and deployed.",
    status: "Delivered as a team, still evolving.",
    problem: [
      "A major retail group was replacing a legacy .NET application with Spring Boot and Next.js, and adding new business applications.",
      "The old behaviour had to survive the move, and every release had to be checked the same way before the business accepted it.",
    ],
    contribution: [
      "Automated builds and deployments with GitLab CI, then moved the pipelines to GitHub Actions.",
      "Ran the test and acceptance environments: Docker Compose, Linux, SQL Server connections, and SSH and HTTPS hardening.",
      "Designed the test framework with Cucumber, REST Assured and Selenium, and wrote test scenarios.",
      "Built the temporary test environments, and connected the tests to GitHub Actions.",
      "Took part in deploying application workloads to the client’s Kubernetes cluster.",
    ],
    diagram: {
      caption: "The path to production. The API tests must pass, and the interface tests advise. The final approval step was still being formalised.",
      text: ` pull request ──► temporary stack ──► API tests (must pass)
                                           │
                                           ▼
                     release candidate ──► staging
                                           │
                                           ├── API tests (must pass)
                                           ├── interface tests (advise)
                                           ▼
                       business acceptance and technical approval
                                           │
                                           ▼
                             production, run by the client`,
    },
    decisions: [
      { title: "Test the code, then test what was deployed", text: "A pull request gets its own temporary environment with fresh data. After deployment the tests run again on staging, where configuration problems show up." },
      { title: "API tests block, interface tests advise", text: "Interface tests are slower and break more easily. They inform the decision until they prove stable enough to block." },
      { title: "Describe behaviour, not code", text: "The tests check what a user can do, not how the code is written. So a large refactor did not break them: the suite passed without rewriting a scenario. That covers the tested behaviour, not everything." },
    ],
    limits: [
      "The final approval step was still being formalised when I wrote this.",
      "The client runs the production cluster. I worked on the application workloads, not on the cluster.",
      "The development team owns the application code and its unit tests.",
    ],
    tools: ["GitHub Actions", "GitLab CI", "Docker Compose", "Kubernetes", "Cucumber", "REST Assured", "Selenium", "SQL Server", "Linux"],
  },
  {
    slug: "security-pilot",
    title: "Security checks inside the delivery pipeline",
    summary: "Tests can pass while a container runs as root. I implemented a DevSecOps initiative on a pilot application: security checks in the pipeline, and a clear way to decide what each finding means.",
    status: "Running on a pilot application. A shared platform for other applications has started.",
    problem: [
      "A release can pass every functional test and still carry a vulnerable library, a leaked key or a container with too many rights.",
      "We met this on the pilot: a configuration scan showed a container set to start as root. The image now uses a dedicated account without those rights.",
      "New vulnerabilities are also published between releases, so a version that was clean on Monday may not be clean on Thursday.",
    ],
    contribution: [
      "Set up the scanners on the pilot: CodeQL and SonarQube for code, Dependabot and Trivy for dependencies, Trivy again for configuration and built images, Gitleaks for secrets, and OWASP ZAP for the running API.",
      "Wrote the GitHub Actions workflows that run them, and set up DefectDojo to collect the results.",
      "Sorted findings in DefectDojo with the team, and checked the fixes by running the same scan again.",
      "Wrote a proposal for sending only approved source files to a client repository, with the write access isolated in one protected job.",
    ],
    diagram: {
      caption: "When each check runs. All results go to one place, and people decide.",
      text: ` pull request     secrets, dependencies, code quality ──┐
 release branch   full code scan, config, SBOM ─────────┤
 regularly        same scans on unchanged code ─────────┤
 staging          image scan, ZAP on the running app ───┤
                                                        ▼
                                                   DefectDojo
                                                        │
                                                        ▼
                  fix it, dismiss it, or accept it for a limited time`,
    },
    decisions: [
      { title: "Fast checks first", text: "A pull request only runs the quick scans, so developers get an answer before they move on. The full set runs later, on the release branch." },
      { title: "Keep scanning unchanged code", text: "The code may be the same, but the list of known vulnerabilities is not." },
      { title: "Two passes on the running application", text: "A short ZAP scan gives a quick result after deployment. A deeper one runs in the background and reaches more URLs, without holding up the release. More URLs does not mean the same gain in security." },
      { title: "Exceptions expire", text: "An accepted risk needs a written reason, an owner and an end date." },
    ],
    limits: [
      "A scanner cannot tell whether a user should be allowed to see a record. That still needs human review.",
      "The controlled source delivery is a proposal, not something in use.",
    ],
    tools: ["CodeQL", "SonarQube", "Trivy", "Dependabot", "Gitleaks", "OWASP ZAP", "CycloneDX", "DefectDojo", "GitHub Actions"],
  },
];
