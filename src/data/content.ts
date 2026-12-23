// All text on the site lives here. Every claim must be confirmed by Zakaria.

export const site = {
  name: "Zakaria El Moumnaoui",
  role: "Cloud and DevSecOps Engineer",
  url: "https://zak.infra-ia.com",
  location: "Casablanca, Morocco",
  email: "zakariaelmoumnaoui96@gmail.com",
  github: "https://github.com/zakaria-statistics",
  blog: "https://infra-ia.com",
  linkedin: "https://www.linkedin.com/in/zakariaelmoumnaoui/",
};

export const navLinks = [
  { label: "~/work", href: "/#work" },
  { label: "~/release", href: "/#release" },
  { label: "~/homelab", href: "/#homelab" },
  { label: "~/projects", href: "/#projects" },
  { label: "~/learning", href: "/#learning" },
  { label: "~/contact", href: "/#contact" },
];

export const hero = {
  headline: "I build delivery pipelines with testing and security checks built in.",
  intro:
    "I started in software development in 2022 and moved into DevOps at MTS System. Today at We Are Beebay, I help a major retail group design private Azure infrastructure, modernise business applications and build security checks into CI/CD pipelines.",
  facts: [
    { key: "experience", value: "5 years (software development, then DevOps and DevSecOps, since January 2022)" },
    { key: "location", value: "Casablanca, Morocco" },
    { key: "languages", value: "English, French" },
    { key: "status", value: "Open to new roles: permanent, freelance or consulting. Casablanca, remote, or relocation anywhere" },
  ],
};

export interface Stage {
  id: string;
  name: string;
  summary: string;
  work: string[];
  lab: string[];
}

export const stages: Stage[] = [
  {
    id: "build",
    name: "Build",
    summary: "Pipelines build the application and package it as a container image.",
    work: ["GitHub Actions", "GitLab CI", "Docker"],
    lab: [],
  },
  {
    id: "test",
    name: "Test",
    summary: "API tests run in a temporary environment with fresh data. After deployment, the tests run again on staging.",
    work: ["Cucumber", "REST Assured", "Selenium"],
    lab: [],
  },
  {
    id: "secure",
    name: "Secure",
    summary: "On a pilot application, scanners check the code, its dependencies, secrets, configuration and the running application. The team decides what each finding means.",
    work: ["CodeQL, SonarQube", "Trivy, Dependabot", "Gitleaks", "OWASP ZAP", "DefectDojo"],
    lab: [],
  },
  {
    id: "accept",
    name: "Accept",
    summary: "The business checks the release in an acceptance environment before it moves on.",
    work: ["Docker Compose on VMs", "Release qualification"],
    lab: [],
  },
  {
    id: "deploy",
    name: "Deploy",
    summary: "At work I have helped deploy application workloads to a Kubernetes cluster the client runs. At home I run the cluster too.",
    work: ["Kubernetes workloads", "Docker Compose", "Ansible", "NGINX"],
    lab: ["kubeadm", "Helm", "Argo CD", "Traefik", "Terraform"],
  },
  {
    id: "observe",
    name: "Observe",
    summary: "Metrics, logs and network traffic show whether the release is healthy. I practise this on my own cluster.",
    work: ["Linux, network and SQL Server diagnosis"],
    lab: ["Prometheus", "Grafana", "Loki", "Beyla (eBPF)"],
  },
];

export const work = {
  company: "We Are Beebay",
  role: "Cloud and DevSecOps Engineer",
  period: "February 2024 to today",
  intro: "One major retail group, three connected pieces of work. Each one has its own page: the problem, my part, the decisions and the limits.",
};

export const earlierWork = {
  company: "MTS System",
  role: "Software and DevOps Engineer",
  period: "January 2022 to January 2024",
  points: [
    "2022: built a school management application with Spring Boot, Angular and SQL, and packaged it with Docker.",
    "2022 to 2023: automated builds, tests, code analysis and image publishing. Configured and secured Linux VMs with Ansible, and looked after NGINX, DNS and HTTPS.",
    "2023 to 2024: extended the pipelines to Kubernetes, with Argo CD keeping deployments in sync. Standardised pipeline templates and image versions.",
  ],
  tools: ["Spring Boot", "Angular", "GitHub Actions", "Maven", "SonarQube", "Ansible", "Docker Compose", "NGINX", "Kubernetes", "Argo CD"],
};

export const lab = {
  intro:
    "I run a small platform at home, so I deal with the parts a client normally keeps: the hypervisor, the cluster, certificates, secrets and backups.",
  cluster: [
    { name: "Entry", items: ["Traefik", "cert-manager", "MetalLB"] },
    { name: "Delivery", items: ["Argo CD", "Helm"] },
    { name: "Secrets", items: ["Infisical", "Vault (learning)"] },
    { name: "Observability", items: ["Prometheus", "Grafana", "Loki", "Beyla"] },
    { name: "Applications", items: ["Vikunja", "Kafka"] },
  ],
};

export const projects = [
  {
    name: "azure-homelab-hybrid",
    text: "Terraform for an Azure Kubernetes cluster that sends its metrics to my homelab over a private network.",
    tools: "Terraform, AKS, Azure VNet, Tailscale, Grafana Alloy",
  },
  {
    name: "vault-dynamic-credentials",
    text: "Vault issues each Kubernetes workload a PostgreSQL password that expires after a few hours.",
    tools: "Vault, Kubernetes, PostgreSQL",
  },
  {
    name: "python-reports",
    text: "Turns the output of several security scanners into one prioritised list of fixes, using a language model.",
    tools: "Python, GitLab CI, SonarQube, SpotBugs, Gitleaks",
  },
  {
    name: "azure-policies",
    text: "Terraform modules for Azure with separate dev and prod, remote state, Key Vault secrets and custom policies.",
    tools: "Terraform, Azure Policy, Key Vault",
  },
  {
    name: "rag-architecture",
    text: "RAG broken down from first principles as small runnable modules: chunking, hybrid retrieval and evaluation.",
    tools: "Python, BM25, BGE-M3, Local LLMs",
  },
  {
    name: "docai",
    text: "A command-line tool to search, summarise and chat with documents using local models.",
    tools: "Python, LangChain, Ollama, ChromaDB",
  },
  {
    name: "ansible-config-project",
    text: "Builds a Kubernetes cluster from bare machines: system setup, containerd, control plane, then workers.",
    tools: "Ansible, kubeadm, containerd",
  },
  {
    name: "gitops-vault",
    text: "Argo CD watches this repository and keeps Vault and Kafka in the cluster matching it. A lab, with Vault in dev mode.",
    tools: "Argo CD, Helm, Vault, Kafka",
  },
  {
    name: "security-networking",
    text: "Labs and notes on how packets move through iptables and Kubernetes, with scripts that compare a machine before and after a change.",
    tools: "Linux, iptables, Kubernetes, Bash",
  },
];

export const learning = {
  intro: "I’m working through DevSecOps one topic at a time, and preparing for the Microsoft AZ-104 exam (with CKA next).",
  topics: [
    { name: "Code scanning (SAST)", state: "done" },
    { name: "Dependencies (SCA)", state: "done" },
    { name: "Secret detection", state: "done" },
    { name: "Running apps (DAST)", state: "done" },
    { name: "Container and runtime security hardening", state: "now" },
  ],
};

export const education = [
  { title: "Master’s in Big Data and Cloud Computing", place: "ENSET Mohammedia", year: "2022–2024" },
  { title: "Bachelor’s in Mathematics and Statistics", place: "Faculty of Sciences Semlalia, Marrakech", year: "2014–2020" },
];

// "file" is the certificate in public/certificates, when there is one.
export const courses: { name: string; file?: string }[] = [
  { name: "Terraform Basics (KodeKloud, 2025)" },
  { name: "GitLab CI/CD Pipelines (KodeKloud, 2025)" },
  { name: "Containers, Kubernetes and OpenShift (IBM, 2024)", file: "kube_cert.pdf" },
  { name: "Docker Essentials (IBM, 2023)", file: "docker_cert.pdf" },
  { name: "SQL and Relational Databases (IBM, 2023)", file: "sql_cert.pdf" },
  { name: "Networking Essentials (Cisco, 2023)", file: "networking_cert.pdf" },
  { name: "Linux Unhatched (Cisco, 2023)", file: "linux_cert.pdf" },
];
