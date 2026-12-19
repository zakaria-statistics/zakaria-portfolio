// All text on the site lives here. Every claim must be confirmed by Zakaria.

export const site = {
  name: "Zakaria El Moumnaoui",
  role: "DevSecOps and Cloud Engineer",
  url: "https://zak.infra-ia.com",
  location: "Casablanca, Morocco",
  email: "zakariaelmoumnaoui96@gmail.com",
  github: "https://github.com/zakaria-statistics",
  blog: "https://infra-ia.com",
  linkedin: "https://www.linkedin.com/in/zakariaelmoumnaoui/",
};

export const navLinks = [
  { label: "~/release", href: "/#release" },
  { label: "~/work", href: "/#work" },
  { label: "~/homelab", href: "/#homelab" },
  { label: "~/projects", href: "/#projects" },
  { label: "~/blog", href: "https://infra-ia.com" },
  { label: "~/learning", href: "/#learning" },
  { label: "~/contact", href: "/#contact" },
];

export const hero = {
  headline: "I help take applications from commit to production, with security checks along the way.",
  intro:
    "I’m Zakaria, a DevSecOps and cloud engineer in Casablanca. I’ve worked in DevOps since 2022, and at We Are Beebay since February 2024, delivering business applications for a large retail client.",
  facts: [
    { key: "location", value: "Casablanca, Morocco" },
    { key: "languages", value: "English, French" },
    { key: "status", value: "Open to new roles, in Casablanca or remote" },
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
    summary: "Every commit becomes a container image the same way, whoever pushed it.",
    work: ["Docker", "GitLab CI", "GitHub Actions", "Jenkins"],
    lab: [],
  },
  {
    id: "test",
    name: "Test",
    summary: "Automated tests run before anyone spends time checking a release by hand.",
    work: ["Automated tests in CI", "Test environment on VMs"],
    lab: [],
  },
  {
    id: "secure",
    name: "Secure",
    summary: "Scanners look at the code and its dependencies, then the findings get sorted so people fix the right ones first.",
    work: ["Security checks in CI", "SonarQube quality gates"],
    lab: ["SpotBugs", "Dependency-Check", "Gitleaks", "OWASP ZAP"],
  },
  {
    id: "accept",
    name: "Accept",
    summary: "The client tries the release in an acceptance environment and decides whether it goes out.",
    work: ["Docker Compose on VMs", "Release qualification"],
    lab: [],
  },
  {
    id: "deploy",
    name: "Deploy",
    summary: "At work I deploy application workloads to a Kubernetes cluster the client runs. At home I run the cluster too.",
    work: ["Kubernetes workloads", "NGINX", "Ansible"],
    lab: ["kubeadm", "Helm", "Argo CD", "Traefik", "Terraform"],
  },
  {
    id: "observe",
    name: "Observe",
    summary: "Metrics, logs and network traffic show whether the release is healthy. I practise this on my own cluster.",
    work: [],
    lab: ["Prometheus", "Grafana", "Loki", "Beyla (eBPF)"],
  },
];

export const work = {
  company: "We Are Beebay",
  role: "DevSecOps and Cloud Engineer",
  period: "February 2024 to today",
  intro:
    "One large retail client, three connected pieces of work: where the applications run, how they are modernised, and how they ship.",
  projects: [
    {
      title: "Azure hosting",
      problem: "The applications needed hosting with separate environments and controlled access.",
      part: "I assessed isolation, network flows and access needs, contributed to the Azure connectivity, and contributed to moving object storage from MinIO to Azure Blob Storage.",
      tools: ["Azure", "Azure Blob Storage", "MinIO"],
    },
    {
      title: "Application modernisation",
      problem: "A legacy .NET application was rebuilt with Spring Boot and Next.js, and two new applications were added.",
      part: "I worked on container delivery to the test and acceptance environments, the move from GitLab CI to GitHub Actions, release qualification, and workload deployment on the client’s Kubernetes cluster.",
      tools: ["Docker Compose", "GitHub Actions", "GitLab CI", "Kubernetes", "SQL Server"],
    },
    {
      title: "Delivery standards",
      problem: "Several applications and repositories need one consistent way to build, check and release.",
      part: "The goal is reusable workflows, the same quality and security controls everywhere, and a clear record of which version was approved.",
      tools: ["GitHub Actions"],
    },
  ],
};

export const earlierWork = {
  company: "MTS System",
  role: "DevOps Engineer",
  period: "2022 to 2024",
  points: [
    "Built Jenkins pipelines for Spring Boot and Next.js applications, with SonarQube quality gates that stopped builds below the standard.",
    "Kept test environments consistent with Ansible and Vagrant.",
    "Set up NGINX reverse proxies with Let’s Encrypt certificates that renew automatically.",
  ],
  tools: ["Jenkins", "SonarQube", "Ansible", "Vagrant", "NGINX"],
};

export const lab = {
  intro:
    "I run a small platform at home, so I deal with the parts a client normally keeps: the hypervisor, the cluster, certificates, secrets and backups.",
  cluster: [
    { name: "Entry", items: ["Traefik", "cert-manager", "MetalLB"] },
    { name: "Delivery", items: ["Argo CD", "Helm"] },
    { name: "Secrets", items: ["Vault", "Infisical"] },
    { name: "Observability", items: ["Prometheus", "Grafana", "Loki", "Beyla"] },
    { name: "Applications", items: ["Vikunja", "Kafka"] },
  ],
};

export const projects = [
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
  {
    name: "docai",
    text: "A command-line tool to search, summarise and chat with documents using local models.",
    tools: "Python, LangChain, Ollama, ChromaDB",
  },
];

export const learning = {
  intro: "I’m working through DevSecOps one topic at a time, and preparing for AZ-104 and CKA.",
  topics: [
    { name: "Code scanning (SAST)", state: "done" },
    { name: "Dependencies (SCA)", state: "done" },
    { name: "Secret detection", state: "done" },
    { name: "Running apps (DAST)", state: "done" },
    { name: "Container security", state: "now" },
  ],
};

export const education = [
  { title: "Master’s in Big Data and Cloud Computing", place: "ENSET Mohammedia", year: "2022–2024" },
  { title: "Bachelor’s in Mathematics and Statistics", place: "Faculty of Sciences Semlalia, Marrakech", year: "2014–2020" },
];

// "file" is the certificate in public/certificates, when there is one.
export const courses: { name: string; file?: string }[] = [
  { name: "Containers, Kubernetes and OpenShift (IBM, 2023)", file: "kube_cert.pdf" },
  { name: "Docker Essentials (IBM, 2023)", file: "docker_cert.pdf" },
  { name: "SQL and Relational Databases (IBM)", file: "sql_cert.pdf" },
  { name: "Networking Essentials (Cisco, 2022)", file: "networking_cert.pdf" },
  { name: "Linux Unhatched (Cisco, 2022)", file: "linux_cert.pdf" },
  { name: "Kubernetes (KodeKloud, 2023)" },
];
