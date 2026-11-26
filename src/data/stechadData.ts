export interface ServiceItem {
  slug: string;
  legacyPath: string;
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  leadParagraph: string;
  closingStatement: string;
  capabilities: { title: string; description: string }[];
  deliveryModels: string[];
  slaHighlight: string;
  featuredOnHome?: boolean;
  iconName: string;
}

export interface SectorItem {
  slug: string;
  legacyPath: string;
  title: string;
  headline: string;
  summary: string;
  paragraphs: string[];
  focusAreas: string[];
  linkedCaseSlug: string;
  iconName: string;
}

export interface CaseStudyMetric {
  value: string;
  label: string;
}

export interface CaseStudyItem {
  slug: string;
  legacyPath: string;
  sectorTitle: string;
  headline: string;
  clientBackground: string;
  location: string;
  challenge: string;
  solution: string;
  metrics: CaseStudyMetric[];
  quote: string;
  quoteAuthor: string;
  quoteRole: string;
}

export interface AwardItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  backdropImage?: string;
}

export interface TestimonialItem {
  name: string;
  role: string;
  company: string;
  quote: string;
}

export interface JobPosition {
  id: string;
  title: string;
  department: string;
  employmentType: string;
  location: string;
  salary: string;
  startDate: string;
  descriptionPoints: string[];
  profilePoints: string[];
}

export interface ManagementProfile {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
}

export interface ProjectHighlight {
  id: string;
  date: string;
  client: string;
  summary: string;
  category: 'Enterprise Delivery' | 'CSR & Events';
  image?: string;
}

export const COMPANY_INFO = {
  name: 'STECHAD',
  legalName: 'Stechad Ltd',
  founded: 'May 2020',
  founder: 'Dr. Adaora Precious Dagogo',
  tagline: 'Empowering global businesses with advanced I.T. services',
  aboutShort:
    'We specialize in providing businesses with innovative and efficient I.T. solutions to help them stay ahead of the competition.',
  emails: {
    sales: 'sales@stechad.com',
    info: 'info@stechad.com',
    hr: 'hr@stechad.com',
    csr: 'csr@stechad.com',
  },
  phones: {
    uk: '+44-(203) 4049376',
    ukRaw: '+442034049376',
    ngPrimary: '+234 80 8272 1797',
    ngSecondary: '+234 91 5109 7176',
    ngCsr: '+2349061832808',
  },
  hours: 'Monday – Friday, 9:00 AM – 5:00 PM',
  offices: [
    {
      id: 'london',
      city: 'London',
      label: 'UK Office (Headquarters)',
      branchLabel: 'LONDON BRANCH',
      address: '71-75 Shelton Street, Covent Garden, WC2H 9JQ, London, United Kingdom',
      phone: '+44-(203) 4049376',
      email: 'sales@stechad.com',
      // coords: '51.5149° N, 0.1236° W',
    },
    {
      id: 'abuja',
      city: 'Abuja',
      label: 'Nigeria Office',
      branchLabel: 'ABUJA BRANCH',
      address: '135, 6th Avenue, Gwarinpa 900108, Abuja, Nigeria',
      phone: '+234 80 8272 1797',
      secondaryPhone: '+234 91 5109 7176',
      email: 'sales@stechad.com',
      // coords: '9.1099° N, 7.4042° E',
    },
  ],
  socials: [
    { name: 'Facebook', href: 'https://www.facebook.com/stechad20' },
    { name: 'Instagram', href: 'https://www.instagram.com/stechad20?igshid=YzVkODRmOTdmMw==' },
    { name: 'LinkedIn', href: 'https://www.linkedin.com/company/stechad' },
  ],
};

export const HOME_STATS = [
  { value: 500, suffix: '+', label: 'Projects in Europe' },
  { value: 500, suffix: '+', label: 'Engineers in Africa' },
  { value: 50, suffix: '+', label: 'Projects in Africa' },
  { value: 65, suffix: '+', label: 'Clients Worldwide' },
  { value: 2000, suffix: '+', label: 'Engineers in Europe' },
];

export const HERO_SLIDES = [
  {
    id: 'transforming',
    title: 'Transforming Businesses with Innovative I.T Solutions',
    subtitle:
      'Delivering specialized IT staffing, infrastructure management, cybersecurity, cloud computing, and 24/7 engineering support across Europe and Africa.',
    image: '/assets/stechad/Img-Slide-1-NB-364x439.png',
    imageAlt: 'Stechad systems engineer managing enterprise infrastructure',
    ctaLabel: 'Explore Our Services',
    ctaTo: '/services',
  },
  {
    id: 'ahead',
    title: 'Stay Ahead of the Curve with Our Expert I.T Solutions',
    subtitle:
      'Certified remote and onsite L1–L3 engineers mobilized rapidly for one-off dispatches, multi-country rollouts, and long-term managed operations.',
    image: '/assets/stechad/Img-Slide-2-NB-528x332.png',
    imageAlt: 'Stechad field engineers configuring network racks',
    ctaLabel: 'Book a Free Consultation',
    ctaTo: '/consultation',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    slug: 'infrastructure-management',
    legacyPath: '/services-infrastructure-management',
    title: 'Infrastructure Management',
    shortTitle: 'Infrastructure Mgmt',
    tagline: 'Keep your systems fast, secure, and always on.',
    summary:
      'Our seasoned experts handle every facet, from the intricate nuances of server management to network administration and multi-cloud operations.',
    leadParagraph:
      "Keep your systems fast, secure, and always on. Stechad's Infrastructure Management takes the complexity out of running your IT environment so your team can focus on building, not firefighting.",
    closingStatement:
      "Trust Stechad to run the backbone of your digital operations. We don't just maintain infrastructure — we make it a competitive advantage.",
    capabilities: [
      {
        title: 'Server Management',
        description:
          'Proactive monitoring, patching, scaling, and hardening across Linux, Windows, and virtualized environments. No surprises, no downtime.',
      },
      {
        title: 'Network Administration',
        description:
          'Design, configuration, and optimization of LAN/WAN, VPNs, firewalls, and load balancers for low latency and high availability.',
      },
      {
        title: 'Cloud Services',
        description:
          'Architecture and management across AWS, Azure, and Google Cloud. We handle migration, cost optimization, auto-scaling, and disaster recovery so you only pay for what you use.',
      },
    ],
    deliveryModels: ['24/7 NOC Monitoring', 'Hybrid Onsite & Remote', 'Linux, Windows & Virtualization'],
    slaHighlight: 'Proactive patching & 99.9% availability posture',
    iconName: 'Server',
  },
  {
    slug: 'technical-support',
    legacyPath: '/services-technical-support',
    title: 'Technical Support',
    shortTitle: 'Technical Support',
    tagline: "IT issues don't wait for business hours. Neither do we.",
    summary:
      'Experience a support paradigm like never before with Stechad. Our comprehensive Technical Support handles every user ticket, alert, and outage.',
    leadParagraph:
      "IT issues don't wait for business hours. Neither do we. Stechad's Technical Support gives you a single, reliable team to handle every user ticket, system alert, and unexpected outage. We fix fast, explain clearly, and prevent repeats.",
    closingStatement: 'Stop chasing IT problems. Let Stechad own them.',
    capabilities: [
      {
        title: 'Responsive Help Desk',
        description:
          'Level 1 to Level 3 support via phone, chat, email, and WhatsApp. Average first response under 15 minutes during business hours.',
      },
      {
        title: 'Remote Assistance',
        description:
          'Secure, same-day remote troubleshooting for desktops, servers, SaaS apps, and network devices. Most issues resolved in one session.',
      },
      {
        title: 'On-Site Escalation',
        description:
          "When remote isn't enough, our engineers deploy directly to your site across Europe and Africa.",
      },
      {
        title: 'Proactive Monitoring & Root-Cause Fixing',
        description:
          "We watch endpoints and critical services 24/7, document, patch, and train so recurring issues don't return.",
      },
    ],
    deliveryModels: ['L1–L3 Multi-Channel Desk', 'Under 15-Min First Response', 'On-Site Escalation'],
    slaHighlight: '< 15 min average first response',
    iconName: 'Headphones',
  },
  {
    slug: 'cybersecurity-services',
    legacyPath: '/services-cybersecurity-services',
    title: 'Cybersecurity Services',
    shortTitle: 'Cybersecurity',
    tagline: "We don't sell fear. We sell resilience.",
    summary:
      'Rest easy knowing that your business is shielded from potential threats with proactive detection, penetration testing, and compliance readiness.',
    leadParagraph:
      "You can't grow a digital business if you're always worried about the next breach. Stechad builds security that works quietly in the background and hits hard when threats appear. We don't sell fear. We sell resilience.",
    closingStatement:
      'Protect critical corporate and operational environments with continuous monitoring, hardened perimeters, and audit-ready governance.',
    capabilities: [
      {
        title: 'Network Security',
        description:
          'Next-gen firewalls, segmentation, VPN hardening, and Wi-Fi security designed for your real traffic patterns, not a template.',
      },
      {
        title: 'Proactive Threat Detection',
        description:
          '24/7 monitoring with SIEM, endpoint detection and response, and real-time alerting to catch anomalies before they become incidents.',
      },
      {
        title: 'Vulnerability & Penetration Testing',
        description:
          'Scheduled scans plus manual pen tests that find the holes scanners miss, then we remediate them alongside your team.',
      },
      {
        title: 'Security Audits & Compliance',
        description:
          'ISO 27001, NDPR, PCI-DSS, and IEC 62443 readiness assessments with clear reports and prioritized fix roadmaps.',
      },
    ],
    deliveryModels: ['24/7 SIEM & EDR', 'Penetration Testing', 'ISO 27001 / NDPR / PCI-DSS'],
    slaHighlight: 'Zero audit surprises & 24/7 threat response',
    featuredOnHome: true,
    iconName: 'ShieldCheck',
  },
  {
    slug: 'it-staffing-out-staffing',
    legacyPath: '/services-it-staffing-out-staffing',
    title: 'IT Staffing & Out-Staffing',
    shortTitle: 'I.T Out Staffing',
    tagline: 'Empower your projects with the right people, right when you need them.',
    summary:
      'Unlock the power of talent with Stechad’s IT Staffing and Out-staffing services across Europe and Africa, from Level 1 to Level 3 Engineers.',
    leadParagraph:
      "Unlock the power of talent with Stechad's IT Staffing and Out-staffing services. Whether you need dedicated professionals or entire teams for specific projects, or prefer to outsource tasks with external hires, we provide the expertise and flexibility your workforce demands, from Level 1 to Level 3 Engineers.",
    closingStatement: 'Empower your projects with the right people, right when you need them.',
    capabilities: [
      {
        title: 'Level 1 to Level 3 Field & Remote Engineers',
        description:
          'Vetted specialists ready for dispatch across UK, Germany, France, Netherlands, Belgium, Switzerland, Spain, Nigeria, and wider EMEA.',
      },
      {
        title: 'One-Off Dispatches & Multi-Site Rollouts',
        description:
          'Scale rapidly for branch upgrades, smart-hands rack-and-stack, hardware swaps, and scheduled maintenance windows.',
      },
      {
        title: 'Dedicated Full-Time & Contract Augmentation',
        description:
          'Embed Stechad engineers directly inside your project workflows and ticketing queues with zero permanent recruitment overhead.',
      },
    ],
    deliveryModels: ['Remote, Hybrid & Onsite', '2h / 4h / NBD Dispatch', '1,000+ Europe & 100+ Africa Engineers'],
    slaHighlight: 'Rapid mobilization in under 10 days for project teams',
    featuredOnHome: true,
    iconName: 'Users',
  },
  {
    slug: 'it-consulting',
    legacyPath: '/services-it-consulting',
    title: 'IT Consulting',
    shortTitle: 'IT Consulting',
    tagline: 'Your navigators in the dynamic IT landscape.',
    summary:
      'Chart a course for unparalleled success with Stechad’s IT Consulting services — strategic planning, technology assessments, and process optimization.',
    leadParagraph:
      "Chart a course for unparalleled success with Stechad's IT Consulting services. Our seasoned experts offer more than just advice; they provide strategic planning, in-depth technology assessments, and meticulous process optimization.",
    closingStatement:
      'Think of us as your navigators in the dynamic IT landscape, tailoring insights to align with your unique business goals.',
    capabilities: [
      {
        title: 'Infrastructure & Readiness Assessments',
        description:
          'Comprehensive audits uncovering single points of failure, technical debt, licensing waste, and security gaps.',
      },
      {
        title: 'Actionable Digital Roadmaps',
        description:
          'Phased modernization blueprints aligned to budget constraints, regulatory milestones, and operational uptime.',
      },
      {
        title: 'Process & ITSM Optimization',
        description:
          'Streamlining incident escalation, asset lifecycle governance, and vendor consolidation across international branches.',
      },
    ],
    deliveryModels: ['Executive Advisory', 'Technical Due Diligence', 'IT Financial Optimization'],
    slaHighlight: 'Clear multi-quarter transformation roadmaps',
    iconName: 'Compass',
  },
  {
    slug: 'project-management',
    legacyPath: '/services-project-management',
    title: 'Project Management',
    shortTitle: 'Project Management',
    tagline: 'Dedicated oversight that turns complex rollouts into triumphs.',
    summary:
      'Beyond meticulous planning and coordination, we bring agility through Scrum methodologies and ensure resilience through robust risk management.',
    leadParagraph:
      "Beyond meticulous planning and coordination, we bring agility through Scrum methodologies and ensure resilience through robust risk management. Embark on a journey of project success with Stechad's Project Management expertise.",
    closingStatement: 'Trust us with the dedicated oversight that turns projects into triumphs.',
    capabilities: [
      {
        title: 'End-to-End Rollout Coordination',
        description:
          'Managing multi-country schedules, field engineer dispatch, hardware logistics, and stakeholder reporting.',
      },
      {
        title: 'Agile & Scrum Execution',
        description:
          'Structured sprint planning, cross-discipline communication, and change-request control to keep deadlines intact.',
      },
      {
        title: 'Risk Mitigation & Handover Governance',
        description:
          'Runbooks, training documentation, customer acceptance sign-offs, and post-project evaluations.',
      },
    ],
    deliveryModels: ['Multi-Site Rollouts', 'Scrum & Waterfall Hybrid', 'Executive Status Reporting'],
    slaHighlight: 'On-schedule delivery across European & African sites',
    iconName: 'ClipboardCheck',
  },
  {
    slug: 'cloud-computing',
    legacyPath: '/services-cloud-computing',
    title: 'Cloud Computing and Management',
    shortTitle: 'Cloud Computing',
    tagline: 'Flexible, secure cloud architecture built for scale and cost efficiency.',
    summary:
      'Scale your resources effortlessly with our flexible and secure cloud solutions, ensuring cost efficiency, data security, and 24/7 support.',
    leadParagraph:
      "Scale your resources effortlessly with our flexible and secure cloud solutions, ensuring cost efficiency and business agility. Trust in our commitment to data security and 24/7 support, providing peace of mind as you navigate your cloud journey.",
    closingStatement:
      "Whether you're a startup or an established enterprise, STECHAD empowers you to unlock the full potential of cloud computing, enhancing scalability, innovation, and operational efficiency.",
    capabilities: [
      {
        title: 'Cloud Migration & Hybrid Architecture',
        description:
          'Zero-disruption workloads transitioned to AWS, Microsoft Azure, Google Cloud, or sovereign hybrid environments.',
      },
      {
        title: 'FinOps & Cost Optimization',
        description:
          'Right-sizing compute, eliminating idle resource sprawl, and aligning storage tiers with actual usage.',
      },
      {
        title: 'Microsoft 365 & Cloud Security',
        description:
          'Tenant hardening, conditional access, MFA enforcement, DLP rules, and automated cloud backup policies.',
      },
    ],
    deliveryModels: ['AWS · Azure · GCP', 'Microsoft 365 Management', '24/7 Cloud Operations'],
    slaHighlight: 'Zero-disruption migrations & encrypted cloud backups',
    featuredOnHome: true,
    iconName: 'Cloud',
  },
  {
    slug: 'euc',
    legacyPath: '/services-euc',
    title: 'EUC (End-User Computing)',
    shortTitle: 'EUC',
    tagline: 'Empowering every employee with a fast, seamless digital workspace.',
    summary:
      'Stechad specializes in creating intuitive interfaces, optimizing application performance, and ensuring a seamless digital workspace.',
    leadParagraph:
      'Stechad specializes in creating intuitive interfaces, optimizing application performance, and ensuring a seamless digital workspace. We understand that empowered end-users are key to productivity, and our EUC services are tailored to enhance efficiency and user satisfaction.',
    closingStatement:
      'Deliver consistent, secure workplace devices and virtual applications across hybrid and onsite teams.',
    capabilities: [
      {
        title: 'Unified Endpoint & MDM Management',
        description:
          'Automated OS imaging, zero-touch provisioning, policy enforcement, and software deployment across laptops and mobile fleets.',
      },
      {
        title: 'Virtual Desktop & Citrix Optimization',
        description:
          'VDI tuning, profile management (AppSense / Citrix / VMware), and rapid login performance.',
      },
      {
        title: 'Workplace Application Support',
        description:
          'Microsoft 365, collaboration suites, peripheral standardization, and lifecycle hardware refresh.',
      },
    ],
    deliveryModels: ['MDM & Zero-Touch Provisioning', 'VDI & Citrix Tuning', 'Global Fleet Management'],
    slaHighlight: 'Centralized visibility across 100s–1,000s of endpoints',
    iconName: 'Monitor',
  },
  {
    slug: 'network-engineering',
    legacyPath: '/services-network-engineering',
    title: 'Network Engineering',
    shortTitle: 'Network Engineering',
    tagline: 'Architecting high-speed, resilient networks for global operations.',
    summary:
      'Our network engineering solutions ensure high-speed, secure, and reliable connectivity, enabling your business to operate at the speed of innovation.',
    leadParagraph:
      'Our network engineering solutions ensure high-speed, secure, and reliable connectivity, enabling your business to operate at the speed of innovation.',
    closingStatement: 'Trust us to architect networks that lay the foundation for your success.',
    capabilities: [
      {
        title: 'Enterprise LAN / WAN & SD-WAN Design',
        description:
          'Redundant routing, VLAN segmentation, QoS traffic prioritization, and multi-branch VPN architectures.',
      },
      {
        title: 'Ekahau Wireless Surveys & Wi-Fi Rollouts',
        description:
          'Predictive and onsite RF heatmapping, access point placement, and high-density wireless optimization.',
      },
      {
        title: 'Switch, Router & Firewall Deployment',
        description:
          'Multi-vendor configuration across Cisco, Juniper, Fortinet, Check Point, and Meraki hardware.',
      },
    ],
    deliveryModels: ['Ekahau Wi-Fi Surveys', 'Cisco · Juniper · Fortinet', '24/7 NOC Escalation'],
    slaHighlight: 'Up to 94% reduction in branch network downtime',
    featuredOnHome: true,
    iconName: 'Network',
  },
  {
    slug: 'it-procurement',
    legacyPath: '/services-it-procurement',
    title: 'IT Procurement',
    shortTitle: 'IT Procurement',
    tagline: 'Seamless acquisition of enterprise hardware, licensing, and tooling.',
    summary:
      'Effortlessly acquire the tools for success with Stechad’s IT Procurement services — from vendor selection to contract and pricing negotiation.',
    leadParagraph:
      "Effortlessly acquire the tools for success with Stechad's IT Procurement services. Our meticulous approach covers every aspect, from expert vendor selection and management to skilled negotiation of contracts and pricing.",
    closingStatement:
      'Experience the seamless acquisition of hardware and IT-related goods and services, empowering your business with the resources needed to thrive.',
    capabilities: [
      {
        title: 'Vendor Selection & Contract Negotiation',
        description:
          'Leveraging OEM relationships across Dell, HP, Lenovo, Cisco, Apple, IBM, and Hitachi for transparent pricing.',
      },
      {
        title: 'Cross-Border Logistics & Fulfillment',
        description:
          'Coordinating hardware staging, customs-compliant delivery, and pre-deployment asset tagging across Europe and Africa.',
      },
      {
        title: 'License & Renewal Governance',
        description:
          'Consolidating software subscriptions, warranty renewals, and hardware lifecycle schedules.',
      },
    ],
    deliveryModels: ['OEM Sourcing', 'Cross-Border Logistics', 'Warranty & License Audits'],
    slaHighlight: 'Pre-staged hardware delivered ready for plug-and-play',
    iconName: 'PackageCheck',
  },
  {
    slug: 'desktop-support',
    legacyPath: '/services-desktop-support',
    title: 'Desktop Support',
    shortTitle: 'Desktop Support',
    tagline: 'Peak workstation performance for every onsite and hybrid user.',
    summary:
      'Our skilled technicians are adept at resolving hardware and software issues, ensuring that your desktop environment operates at peak efficiency.',
    leadParagraph:
      'Our skilled technicians are adept at resolving hardware and software issues, ensuring that your desktop environment operates at peak efficiency.',
    closingStatement:
      'Trust Stechad to keep your systems running smoothly, empowering your workforce to focus on what matters most — driving your business forward.',
    capabilities: [
      {
        title: 'Hardware & Peripheral Diagnostics',
        description:
          'Workstation repairs, motherboard/SSD replacements, docking stations, printers, and POS terminal maintenance.',
      },
      {
        title: 'OS Troubleshooting & Software Patching',
        description:
          'Windows, macOS, and Linux workstation support, driver updates, and security compliance enforcement.',
      },
      {
        title: 'IMACD & Desk-Side Moves',
        description:
          'Install, Move, Add, Change, and Dispose (IMACD) workflows executed cleanly during office expansions or relocations.',
      },
    ],
    deliveryModels: ['Dedicated Onsite Floor Support', 'Remote Desk-Side Resolution', 'IMACD Workflows'],
    slaHighlight: 'Trusted by enterprise sites across Germany, Switzerland & UK',
    iconName: 'Laptop',
  },
  {
    slug: 'emerging-technologies',
    legacyPath: '/services-emerging-technologies',
    title: 'Emerging Technologies',
    shortTitle: 'Emerging Tech',
    tagline: 'Practical adoption of AI, machine learning, automation, and IoT.',
    summary:
      'Stay at the forefront of innovation with Stechad’s proficiency in Emerging Technologies — AI, machine learning, blockchain, and IoT integration.',
    leadParagraph:
      "Stay at the forefront of innovation with Stechad's proficiency in Emerging Technologies. Whether it's unlocking the potential of AI and machine learning, exploring the uncharted realms of blockchain development, or seamlessly integrating IoT solutions, we pave the way for your business to not just adapt but thrive in the digital age.",
    closingStatement:
      'Turn emerging technology concepts into secure, measurable enterprise infrastructure.',
    capabilities: [
      {
        title: 'AI & Workflow Automation Integration',
        description:
          'Deploying intelligent operational tooling, predictive monitoring, and automated ticket triage into existing IT estates.',
      },
      {
        title: 'IoT & Connected Edge Infrastructure',
        description:
          'Securing and networking telemetry sensors, industrial gateways, and smart-facility devices.',
      },
      {
        title: 'Modern Distributed Ledger & Prototyping',
        description:
          'Evaluating and architecting verifiable audit trails and next-generation enterprise applications.',
      },
    ],
    deliveryModels: ['Architecture Pilots', 'Edge & IoT Networking', 'Automation Engineering'],
    slaHighlight: 'Pragmatic, security-first adoption frameworks',
    iconName: 'Cpu',
  },
  {
    slug: 'data-center-experienced-engineers',
    legacyPath: '/services-data-center-experienced-engineers',
    title: 'Data Center Experienced Engineers',
    shortTitle: 'Data Center Eng.',
    tagline: 'Certified smart-hands and critical facility specialists.',
    summary:
      'Entrust your critical data to the experts. Stechad boasts a team of experienced engineers dedicated to managing and safeguarding your data center.',
    leadParagraph:
      'Entrust your critical data to the experts. Stechad boasts a team of experienced engineers dedicated to managing and safeguarding your data center.',
    closingStatement:
      'With a focus on reliability, security, and scalability, our engineers ensure that your data remains the lifeblood of your business, ready to support your growth and innovation.',
    capabilities: [
      {
        title: 'Rack & Stack & Server Commissioning',
        description:
          'Physical installation, PDU/UPS power balancing, KVM setup, and burn-in verification inside colocation and enterprise data centers.',
      },
      {
        title: 'Smart-Hands & Break-Fix Operations',
        description:
          'Rapid component swaps (RAID controllers, DIMMs, PSUs, optics), fiber patching, and out-of-band console recovery.',
      },
      {
        title: 'Data Center Decommissioning & Audits',
        description:
          'Asset inventory verification, secure media destruction, and structured cable hygiene.',
      },
    ],
    deliveryModels: ['2h / 4h / NBD Smart-Hands', 'Colocation & On-Premises', '24/7 Dispatch Coverage'],
    slaHighlight: 'Strict SLA dispatch across major European & African hubs',
    iconName: 'Database',
  },
  {
    slug: 'backup-and-recovery',
    legacyPath: '/services-backup-and-recovery',
    title: 'Backup and Recovery',
    shortTitle: 'Backup & Recovery',
    tagline: 'Business resilience and rapid break-fix recovery when it matters most.',
    summary:
      'From meticulous implementation and management of data backup solutions to disaster recovery execution and responsive break-fix maintenance.',
    leadParagraph:
      'From meticulous implementation and management of data backup solutions to regular backups preventing data loss and the strategic development and execution of recovery plans, we ensure your business remains resilient in the face of unexpected challenges.',
    closingStatement:
      'We offer responsive break and fix maintenance services tailored to swiftly address technology issues, minimizing downtime and ensuring uninterrupted business operations. With rapid response times and on-demand support, our expert technicians diagnose and resolve hardware, software, and network problems.',
    capabilities: [
      {
        title: 'Immutable Cloud & Off-Site Backups',
        description:
          'Automated 3-2-1 backup architectures protecting servers, endpoints, and SaaS data against ransomware and hardware failure.',
      },
      {
        title: 'Disaster Recovery Planning & Drills',
        description:
          'Defined RPO/RTO targets, failover runbooks, and regular restoration testing so recovery works under pressure.',
      },
      {
        title: 'Break & Fix Hardware Maintenance',
        description:
          'On-demand technicians resolving urgent server, workstation, and network faults with minimal operational downtime.',
      },
    ],
    deliveryModels: ['3-2-1 Immutable Backups', 'Tested DR Runbooks', 'Break-Fix Field Dispatch'],
    slaHighlight: 'Zero ransomware data loss post-deployment',
    iconName: 'HardDriveDownload',
  },
  {
    slug: 'cable-and-configuration-of-network-devices',
    legacyPath: '/services-cable-and-configuration-of-network-devices',
    title: 'Cable and Configuration of Network Devices',
    shortTitle: 'C&C of Net. Devices',
    tagline: 'Precision structured cabling and clean device commissioning.',
    summary:
      'Count on us to create a network that aligns seamlessly with your business objectives through expert structured cabling and device configuration.',
    leadParagraph:
      'Count on us to create a network that aligns seamlessly with your business objectives. Stechad’s specialists excel in the intricate art of cable and network device configuration, minimizing downtime and maximizing performance.',
    closingStatement:
      'Clean physical-layer cabling paired with verified Layer 2/3 configuration for long-term maintainability.',
    capabilities: [
      {
        title: 'Structured Cat6/Cat6A & Fiber Cabling',
        description:
          'Neat patch panel termination, cable tracing, labeling, certification testing, and MDF/IDF cabinet cleanups.',
      },
      {
        title: 'Pre-Staging & Zero-Touch Device Configuration',
        description:
          'Loading verified golden configs onto switches, routers, firewalls, and wireless controllers prior to cutover.',
      },
      {
        title: 'Branch Cutovers & Cabinet Re-Patching',
        description:
          'Out-of-hours migrations executed cleanly with rollback plans and post-cutover link validation.',
      },
    ],
    deliveryModels: ['MDF/IDF Cabinet Audits', 'Fiber & Cat6A Termination', 'Weekend & Out-of-Hours Cutovers'],
    slaHighlight: 'Cleanly labeled, documented physical & logical topology',
    iconName: 'Cable',
  },
];

export const SECTORS: SectorItem[] = [
  {
    slug: 'financial-sector',
    legacyPath: '/financial-services',
    title: 'Financial Sector',
    headline: "Your Transactions Don't Stop. Neither Do We.",
    summary:
      "Your IT infrastructure isn't just a back-office concern — it's the backbone of every service you deliver to your customers.",
    paragraphs: [
      "Banks, fintechs, and financial institutions operate in an environment where a few minutes of downtime can mean millions in lost transactions, damaged trust, and regulatory exposure. Your IT infrastructure isn't just a back-office concern — it's the backbone of every service you deliver to your customers.",
      "At Stechad, we understand what's at stake. We provide certified on-site and remote engineers who keep your branch networks running, your systems secure, and your operations compliant — without the overhead of building and managing an in-house team.",
      'Whether you need a field engineer on the ground at short notice, 24/7 remote monitoring, or a complete managed IT service across your locations, we deploy the right people fast and support PCI-DSS, DORA, and European Central Bank operational resilience standards.',
    ],
    focusAreas: ['24/7 Branch Network Monitoring', 'Under-2-Hour Critical Incident SLA', 'Standardized Endpoint Security', 'Regulatory Resilience'],
    linkedCaseSlug: 'financial-services',
    iconName: 'Landmark',
  },
  {
    slug: 'telecoms-isp',
    legacyPath: '/telecoms',
    title: 'Telecoms & Internet Service Providers',
    headline: 'The Infrastructure Behind Connectivity Deserves Engineers Who Get It Right.',
    summary:
      'Unlock the power of talent with Stechad’s IT Staffing and Out-staffing services tailored for rapid fibre rollouts and NOC operations.',
    paragraphs: [
      'Telecoms companies and ISPs are the backbone of modern connectivity. When your network has a problem, your customers feel it immediately — and so does your reputation. You need IT and field engineering support that matches the pace and scale of what you operate.',
      'Stechad provides experienced field engineers for network installations, fault resolution, rack-and-stack deployments, and infrastructure upgrades across multiple sites. When expansion phases demand more engineering capacity than your internal team can provide, we step in — fast, qualified, and ready to work to your standards.',
      'Our remote NOC engineers monitor your network infrastructure around the clock, detect anomalies early, and escalate cleanly before customer impact occurs.',
    ],
    focusAreas: ['Multi-City Fibre Rollout Teams', 'Remote 24/7 NOC Monitoring', 'Rack-and-Stack Deployments', 'Rapid 10-Day Mobilization'],
    linkedCaseSlug: 'telecoms-isp',
    iconName: 'RadioTower',
  },
  {
    slug: 'oil-and-gas',
    legacyPath: '/oil_gas',
    title: 'IT Support for Oil & Gas',
    headline: 'In High-Stakes Environments, IT Failure Is Not an Option.',
    summary:
      'Stechad deploys engineers who understand the specific security requirements, communication protocols, and uptime demands of the energy sector.',
    paragraphs: [
      "The oil and gas sector operates under conditions where IT downtime isn't just a business problem — it can directly impact safety, compliance, and operational continuity. As operational technology environments become increasingly connected to corporate IT networks, the risks grow more complex and the need for specialist engineering support becomes more critical.",
      'Stechad deploys engineers with experience across both IT and operational technology (OT) environments — people who understand the specific security requirements, communication protocols, and uptime demands of the energy sector.',
      "Whether it's cybersecurity for industrial control systems aligned to IEC 62443, remote monitoring of field infrastructure, or on-site IT support at your facilities, we bring the expertise your energy operations demand.",
    ],
    focusAreas: ['OT–IT Boundary Segmentation', 'IEC 62443 Security Governance', 'Onshore & Offshore Support', 'Pre-Audit Vulnerability Remediation'],
    linkedCaseSlug: 'oil-and-gas',
    iconName: 'Flame',
  },
  {
    slug: 'government-public-sector',
    legacyPath: '/government_public',
    title: 'Government & Public Sector',
    headline: 'Modernising Public Sector IT — Reliably, Securely, and Accountably.',
    summary:
      'We conduct thorough infrastructure assessments and deliver clear, actionable roadmaps for ministries, agencies, and municipalities.',
    paragraphs: [
      'Government agencies and public sector organisations carry a unique responsibility — to serve the public effectively while managing taxpayer resources with rigour and transparency. Yet many face the same challenge: IT infrastructure that hasn’t kept pace with operational demands, growing cybersecurity threats, and difficulty retaining qualified technical staff.',
      'Stechad works with ministries, agencies, and parastatals to provide the engineering capacity and managed services expertise that public sector IT teams need but often can’t access at scale.',
      'We conduct thorough infrastructure assessments and deliver clear, actionable roadmaps — executing zero-disruption hybrid cloud migrations, role-based access controls, and full encryption of citizen data.',
    ],
    focusAreas: ['Legacy-to-Hybrid Cloud Migration', 'Citizen Data Encryption', 'Role-Based Access Control', 'Accountable Project Delivery'],
    linkedCaseSlug: 'government-public-sector',
    iconName: 'Building2',
  },
  {
    slug: 'healthcare',
    legacyPath: '/healthcare',
    title: 'Healthcare',
    headline: 'When Systems Must Never Fail, You Need Engineers Who Never Let Them.',
    summary:
      'Stechad provides the engineering depth and managed services expertise to keep healthcare IT performing at the level patient care demands.',
    paragraphs: [
      "In healthcare, IT isn't a support function — it's a clinical one. When patient management systems go down, diagnostic equipment loses connectivity, or a data breach compromises sensitive health records, the consequences go far beyond operational disruption. Healthcare IT demands a level of reliability, security, and specialist knowledge that standard IT support simply doesn't provide.",
      'Stechad provides managed IT support specifically for healthcare environments — hospitals, clinics, diagnostic centres, and healthcare networks. Our engineers are experienced in the infrastructure that clinical settings depend on, from electronic health record (EHR) systems to medical device networking.',
      'We keep your systems online, your patient data protected, and your clinical staff supported throughout every shift.',
    ],
    focusAreas: ['EHR Traffic Prioritization', 'Clinical Wi-Fi Optimization', 'Dedicated Clinical Helpdesk', 'Monthly Infrastructure Health Reports'],
    linkedCaseSlug: 'healthcare',
    iconName: 'HeartPulse',
  },
  {
    slug: 'professional-services',
    legacyPath: '/professional',
    title: 'Professional Services',
    headline: 'Your Clients Expect Precision. So Should Your IT.',
    summary:
      'Stechad provides fully managed remote IT support and Microsoft 365 governance for law firms, consultancies, and advisory practices.',
    paragraphs: [
      "Law firms, consulting businesses, and professional services organisations run on two things — time and trust. Slow systems, email failures, security incidents, or data loss don't just cost billable hours; they can damage client relationships that took years to build.",
      'Stechad provides fully managed remote IT support for professional services firms — giving your team a responsive, knowledgeable engineer to call whenever something needs fixing, without the cost or complexity of a full-time IT hire.',
      'We manage your Microsoft 365 environment end to end — MFA, email encryption, DLP policies, Teams, and SharePoint practice-group permissions — so your firm operates securely anywhere.',
    ],
    focusAreas: ['Microsoft 365 Security & DLP', 'Firm-Wide MFA Enforcement', '4-Hour Support Response SLA', 'Confidential Document Governance'],
    linkedCaseSlug: 'professional-services',
    iconName: 'Briefcase',
  },
  {
    slug: 'education',
    legacyPath: '/education',
    title: 'Education',
    headline: 'Better Connected Campuses. Better Supported Students. Better Outcomes.',
    summary:
      'Stechad provides network infrastructure support, device management, and outsourced helpdesk services tailored to educational institutions.',
    paragraphs: [
      'Schools and universities face a growing IT challenge — more devices, more users, more data, and more dependency on digital infrastructure than ever before, often managed by teams that are under-resourced relative to the scale of what they support.',
      'Stechad provides network infrastructure support, device management, and outsourced helpdesk services tailored to educational institutions. We design, install, and maintain reliable campus networks — ensuring fast, stable connectivity for students, academic staff, and administrative systems across every building and facility.',
      'By taking over reactive helpdesk queues and centralizing MDM updates across hundreds of student and faculty devices, we free internal IT leads to drive digital learning initiatives.',
    ],
    focusAreas: ['Campus-Wide Wi-Fi Coverage', 'Centralized Student MDM', 'Outsourced Education Helpdesk', 'Predictable Term-Time Uptime'],
    linkedCaseSlug: 'education',
    iconName: 'GraduationCap',
  },
  {
    slug: 'charities-non-profits',
    legacyPath: '/charities_non_profit',
    title: 'Charities & Non-Profits',
    headline: 'Your Mission Is Too Important to Be Slowed Down by IT Problems.',
    summary:
      'Stechad offers flexible, budget-conscious managed IT services designed for organisations where every pound or naira has to count.',
    paragraphs: [
      "Charities and non-profit organisations are often held to the same operational and data protection standards as commercial businesses — but with a fraction of the budget and none of the dedicated IT infrastructure. When your systems aren't working, your programme staff can't serve your beneficiaries.",
      "Stechad offers flexible, budget-conscious managed IT services designed for organisations where every pound or naira has to count. We don't oversell — we work with you to identify what you actually need and provide exactly that, at a cost structure that works for the third sector.",
      'From multi-office cloud backups and endpoint protection to donor-audit security policies and remote helpdesk support, we keep your mission protected.',
    ],
    focusAreas: ['Field-Office Standardization', 'Ransomware Prevention & Backups', 'Donor-Audit Compliance', 'Third-Sector Pricing'],
    linkedCaseSlug: 'charities-non-profits',
    iconName: 'HandHeart',
  },
  {
    slug: 'retail-e-commerce',
    legacyPath: '/retail_e-commerce',
    title: 'Retail & E-Commerce',
    headline: "Every Minute Your Systems Are Down Is Revenue You Don't Get Back.",
    summary:
      'Stechad provides IT support and managed services for retail and e-commerce businesses, covering POS and multi-store trading infrastructure.',
    paragraphs: [
      "Retail businesses — whether physical, online, or both — depend on IT infrastructure that works without fail during trading hours. A POS system that crashes at peak time, a payment gateway that goes down, or an e-commerce platform that's slow to load are not just technical problems. They're lost sales, frustrated customers, and a direct hit to your bottom line.",
      'Stechad provides IT support and managed services for retail and e-commerce businesses, covering the infrastructure that keeps your trading systems running.',
      'We install, maintain, and support standardized POS infrastructure, centralized store monitoring, and cloud inventory synchronization across single and multi-location retail estates.',
    ],
    focusAreas: ['Multi-Store POS Standardization', 'Centralized Store Health Monitoring', '1-Hour In-Store Incident SLA', 'Cloud Inventory Sync'],
    linkedCaseSlug: 'retail-e-commerce',
    iconName: 'ShoppingBag',
  },
];

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    slug: 'financial-services',
    legacyPath: '/case-financial-service',
    sectorTitle: 'Financial Services',
    headline: 'IT Support for Financial Services',
    clientBackground: 'Mid-sized regional bank | 450+ employees | Zurich, Switzerland',
    location: 'Zurich, Switzerland',
    challenge:
      'The bank was managing IT support across eleven branches using a fragmented mix of in-house staff and rotating third-party contractors. Network outages at branch level were occurring on average twice a month, and each incident was taking between four and six hours to resolve. With regulatory pressure increasing around operational resilience, leadership needed unified accountability.',
    solution:
      'Stechad deployed a dedicated managed IT service covering all eleven branches — including 24/7 remote network monitoring, a defined incident response SLA of under two hours, and on-site engineer deployment for critical faults. A full cybersecurity review was also conducted, and endpoint protection was standardised across all branch devices.',
    metrics: [
      { value: '94%', label: 'Reduction in network downtime' },
      { value: '< 90 min', label: 'Average incident resolution' },
      { value: '€180K', label: 'Annual contractor cost savings' },
    ],
    quote:
      "We spent years managing IT reactively across our branches. Stechad gave us structure, speed and the kind of accountability we'd been missing.",
    quoteAuthor: 'Head of IT Operations',
    quoteRole: 'Regional Bank — Frankfurt / Zurich',
  },
  {
    slug: 'telecoms-isp',
    legacyPath: '/case-telecoms',
    sectorTitle: 'Telecoms & ISPs',
    headline: 'IT Support for Telecoms & Internet Service Providers',
    clientBackground: 'Regional ISP | ~300 employees | Amsterdam, Netherlands',
    location: 'Amsterdam, Netherlands',
    challenge:
      'A fast-growing internet service provider was rolling out fibre infrastructure across three new cities simultaneously. Their internal field engineering team was stretched beyond capacity — installations were running two to three weeks behind schedule, and customer complaints about delayed activations were increasing. They needed qualified field engineers urgently but could not recruit and onboard permanent staff fast enough.',
    solution:
      "Stechad mobilised a team of eight certified field engineers within ten days of engagement. The engineers were integrated into the client's existing project workflows and worked directly under their project management structure across all three rollout cities. Stechad also provided a remote NOC engineer to monitor live network segments during the rollout phase, flagging performance issues in real time so they could be addressed before customer impact.",
    metrics: [
      { value: '3 weeks', label: 'Schedule delay recovered' },
      { value: '8', label: 'Engineers deployed in 10 days' },
      { value: '62%', label: 'Drop in customer complaints' },
    ],
    quote:
      "Stechad got engineers on the ground faster than we thought possible. They fitted into our team from day one and helped us hit targets we'd already missed.",
    quoteAuthor: 'Director of Network Rollout',
    quoteRole: 'ISP — Amsterdam',
  },
  {
    slug: 'oil-and-gas',
    legacyPath: '/case-oil_gas',
    sectorTitle: 'Oil & Gas',
    headline: 'IT Support for Oil & Gas',
    clientBackground: 'Upstream oil and gas operator | ~1,200 employees | Aberdeen, United Kingdom',
    location: 'Aberdeen, United Kingdom',
    challenge:
      'The operator had recently expanded its onshore support infrastructure and was running a hybrid environment that connected operational technology (OT) systems at extraction sites to its corporate IT network. A routine security assessment had identified twelve critical vulnerabilities across the OT-IT boundary — none of which the existing IT team had the specialist skills to address. The business had six weeks before a scheduled regulatory audit.',
    solution:
      'Stechad deployed two senior cybersecurity engineers with OT environment experience. Working alongside the internal IT team, they conducted a full OT-IT security assessment, segmented the network to isolate critical operational systems, implemented monitoring at the OT boundary, and patched or mitigated all twelve identified vulnerabilities. A security policy framework aligned to IEC 62443 was also documented and handed over ahead of the audit.',
    metrics: [
      { value: '12/12', label: 'Vulnerabilities resolved pre-audit' },
      { value: '6 weeks', label: 'Delivered within tight deadline' },
      { value: '0', label: 'Audit findings raised' },
    ],
    quote:
      "The audit came and went without a single major finding. Stechad's engineers knew exactly what regulators were looking for and made sure we were ready.",
    quoteAuthor: 'IT Security Manager',
    quoteRole: 'Oil & Gas Operator — Aberdeen',
  },
  {
    slug: 'government-public-sector',
    legacyPath: '/case-government_public',
    sectorTitle: 'Government & Public Sector',
    headline: 'IT Support for Government & Public Sector',
    clientBackground: 'Municipal government agency | ~500 staff | Brussels, Belgium',
    location: 'Brussels, Belgium',
    challenge:
      'The agency was running critical citizen-facing services on legacy infrastructure that was over eight years old. Frequent system slowdowns were affecting service delivery, and an internal audit had flagged significant data security gaps including unencrypted storage of citizen data and no formal access control policy.',
    solution:
      'Stechad provided a three-person managed IT team — a project lead, a network engineer, and a cybersecurity specialist — over a six-month engagement. The team designed and executed a phased infrastructure migration to a hybrid cloud model, implemented role-based access controls, encrypted all citizen data at rest and in transit, and delivered staff training.',
    metrics: [
      { value: '0', label: 'Service disruptions during migration' },
      { value: '100%', label: 'Citizen data encrypted and secured' },
      { value: '6 Months', label: 'Full delivery on schedule' },
    ],
    quote:
      'What stood out was how little disruption there was. Our staff barely noticed the transition — and that was entirely down to how carefully Stechad planned the work.',
    quoteAuthor: 'Director of Digital Services',
    quoteRole: 'Municipal Agency — Brussels',
  },
  {
    slug: 'healthcare',
    legacyPath: '/case-healthcare',
    sectorTitle: 'Healthcare',
    headline: 'IT Support for Healthcare',
    clientBackground: 'Private hospital group | 3 sites, ~900 staff | Stockholm, Sweden',
    location: 'Stockholm, Sweden',
    challenge:
      'The group had recently implemented an electronic health record (EHR) system across all three hospitals, but the rollout had been poorly executed by the original vendor. Clinicians were experiencing frequent login failures, slow data retrieval, and connectivity drops that were interrupting patient consultations. The internal IT team of two people was overwhelmed managing day-to-day helpdesk requests.',
    solution:
      "Stechad conducted a full infrastructure review across all three sites, identifying root causes in the network configuration that were creating bottlenecks at peak clinical hours. Network segmentation was redesigned to prioritise EHR traffic, Wi-Fi access points were repositioned and upgraded in clinical areas, and Stechad took over the helpdesk function with a dedicated remote support engineer available during all clinical hours. A monthly infrastructure health report was introduced for the group's leadership.",
    metrics: [
      { value: '98%', label: 'EHR system uptime achieved' },
      { value: '4 mins', label: 'Average helpdesk response time' },
      { value: '3 Sites', label: 'Fully stabilised in 8 weeks' },
    ],
    quote:
      'Before Stechad, our clinicians were losing time every single day to IT problems. Now the system just works — and that makes a real difference to patient care.',
    quoteAuthor: 'Chief Operating Officer',
    quoteRole: 'Private Hospital Group — Stockholm',
  },
  {
    slug: 'professional-services',
    legacyPath: '/case-professional',
    sectorTitle: 'Professional Services',
    headline: 'IT Support for Professional Services',
    clientBackground: 'Boutique law firm | ~80 staff | Paris, France',
    location: 'Paris, France',
    challenge:
      'The firm had migrated to Microsoft 365 eighteen months earlier but had never properly configured the environment. Email security policies were not enforced, Teams was barely used, SharePoint had been set up inconsistently across practice groups, and sensitive client documents were still being shared via personal email. A near-miss data incident involving a misdirected email prompted urgent remediation.',
    solution:
      'Stechad conducted a full Microsoft 365 environment audit and delivered a structured remediation plan. Multi-factor authentication was enforced firm-wide, SharePoint was restructured around practice group access controls, email encryption and data loss prevention policies were configured, and staff received a focused training session on secure document handling alongside a 4-hour response SLA managed remote desk.',
    metrics: [
      { value: '100%', label: 'MFA enforced across all accounts' },
      { value: '4 hours', label: 'Maximum support response time' },
      { value: '0', label: 'Data incidents in 12 months post-engagement' },
    ],
    quote:
      "We'd been sitting on a risk we didn't fully understand. Stechad fixed it quickly and without disruption — and the ongoing support has been genuinely excellent.",
    quoteAuthor: 'Managing Partner',
    quoteRole: 'Boutique Law Firm — Paris',
  },
  {
    slug: 'education',
    legacyPath: '/case-education',
    sectorTitle: 'Education',
    headline: 'IT Support for Education',
    clientBackground: 'Independent secondary school | ~1,400 students and staff | Manchester, United Kingdom',
    location: 'Manchester, United Kingdom',
    challenge:
      "The school's IT infrastructure had not been updated in over five years. Campus Wi-Fi was unreliable in classroom blocks, the device management system was outdated and unable to push updates to student laptops consistently, and the two-person IT team was trapped in reactive helpdesk tickets.",
    solution:
      'Stechad carried out a campus network survey, replaced and repositioned access points across all teaching buildings, and configured a centralised device management system allowing remote updates and monitoring across all 600 student and staff devices, while taking over the reactive helpdesk function.',
    metrics: [
      { value: '600+', label: 'Devices centrally managed' },
      { value: '87%', label: 'Drop in helpdesk ticket volume' },
      { value: '100%', label: 'Campus Wi-Fi coverage achieved' },
    ],
    quote:
      'Our teachers went from fighting the technology to actually using it. That shift happened quickly once the infrastructure was sorted.',
    quoteAuthor: 'Deputy Headteacher, Digital Learning',
    quoteRole: 'Independent Secondary School — Manchester',
  },
  {
    slug: 'charities-non-profits',
    legacyPath: '/case-charities_non_profit',
    sectorTitle: 'Charities & Non-Profits',
    headline: 'IT Support for Charities & Non-Profits',
    clientBackground: 'International development NGO | ~120 staff | Abuja, Nigeria',
    location: 'Abuja, Nigeria',
    challenge:
      'The organisation was operating across four field offices in Nigeria with no standardised IT setup between locations. Staff were using a mix of personal and organisational devices without security controls, beneficiary data was stored on local hard drives with no backup, and the Abuja headquarters had experienced two ransomware incidents.',
    solution:
      'Stechad carried out an emergency IT assessment across all four offices and produced a prioritised remediation plan within two weeks. Cloud-based backups were implemented for all beneficiary data, antivirus and endpoint protection were deployed across all organisational devices, and a clear data protection policy was documented.',
    metrics: [
      { value: '4 Offices', label: 'Standardised and secured' },
      { value: '0', label: 'Ransomware incidents post-engagement' },
      { value: '1 Grant', label: 'Renewed following donor audit' },
    ],
    quote:
      'Stechad understood our constraints immediately — budget, timeline, and the pressure we were under with our donor. They delivered exactly what we needed.',
    quoteAuthor: 'Country Director',
    quoteRole: 'International Development NGO — Abuja',
  },
  {
    slug: 'retail-e-commerce',
    legacyPath: '/case-retail_e-commerce',
    sectorTitle: 'Retail & E-Commerce',
    headline: 'IT Support for Retail & E-Commerce',
    clientBackground: 'Mid-sized fashion retailer | 24 stores, ~600 staff | Milan, Italy',
    location: 'Milan, Italy',
    challenge:
      'The retailer had expanded from eight to twenty-four stores over three years but had not updated its IT infrastructure to match the growth. Point of sale systems were running on different software versions across stores, creating reporting inconsistencies and occasional payment processing failures. Two stores had experienced complete POS outages during peak trading days, resulting in significant lost revenue.',
    solution:
      'Stechad standardised the POS environment across all twenty-four stores, migrating every location to the same software version and configuring centralised monitoring so head office IT had real-time visibility. Engineers visited the six highest-risk stores for on-site remediation, implemented cloud inventory and sales synchronisation, and established a dedicated retail IT support line with a one-hour response SLA.',
    metrics: [
      { value: '24 Stores', label: 'Fully standardised and monitored' },
      { value: '1 hour', label: 'In-store incident response SLA' },
      { value: '0', label: 'POS outages in first 6 months' },
    ],
    quote:
      'We were flying blind across our store network. Stechad gave us full visibility and the peace of mind that if something does go wrong, it gets fixed before it costs us.',
    quoteAuthor: 'Head of Retail Operations',
    quoteRole: 'Fashion Retailer — Milan',
  },
];

export const PROJECTS_HIGHLIGHTS: ProjectHighlight[] = [
  {
    id: 'megatech',
    date: 'Multi-Year Partner',
    client: 'Megatech',
    summary:
      'Handled multi-scope IT dispatch, short-term project deployments, and full-time engineering coverage across France, Germany, Belgium, and the United Kingdom.',
    category: 'Enterprise Delivery',
  },
  {
    id: 'nouryon',
    date: 'Multi-Year Deal',
    client: 'Nouryon',
    summary:
      'Delivered onsite desktop support, Ekahau Wi-Fi surveys, and infrastructure operations across multiple European chemical and industrial sites.',
    category: 'Enterprise Delivery',
  },
  {
    id: 'dow',
    date: 'Multi-Country SLA',
    client: 'DOW',
    summary:
      'Deployed dedicated onsite break-and-fix engineers, hardware installations, and site migrations under strict 2-hour, 4-hour, and Next Business Day SLAs in the UK, Spain, and Germany.',
    category: 'Enterprise Delivery',
  },
  {
    id: 'mercedes',
    date: 'January 2023',
    client: 'Mercedes',
    summary:
      'Offered full-time onsite desktop support and executive floor engineering to enterprise users in Germany and Switzerland.',
    category: 'Enterprise Delivery',
  },
  {
    id: 'cyber-resilience',
    date: 'March 2024',
    client: 'Cybersecurity and Cyber Resilience',
    summary:
      'Secrets of the 32% — executive briefing on how leading teams strategically allocate security resources to ensure maximum protection without draining the budget.',
    category: 'CSR & Events',
  },
  {
    id: 'empowerher',
    date: 'May 2024',
    client: 'EmpowerHer Tech: Stechad High School Girls IT Initiative',
    summary:
      'Dedicated to bridging the gender gap in technology across Abuja, Nigeria through Basic, Intermediate, and Advanced IT workshops, mentorship by accomplished professionals, and health sensitisation sessions.',
    category: 'CSR & Events',
    image: '/assets/stechad/EmpowerHer-Tech-Website-1-1024x576.png',
  },
];

export const AWARDS: AwardItem[] = [
  {
    id: 'crn-women-diversity',
    title: 'CRN Women and Diversity in Channel Awards',
    subtitle: 'Equitable Place to Work Awards.',
    image: '/assets/stechad/7.jpg',
    backdropImage: '/assets/stechad/3.jpg',
  },
  {
    id: 'crn-2025-global',
    title: '2025 CRN Global Awards and Recognition',
    subtitle: 'Best Diversity Recruitment Initiative of the Year — Women and Diversity in Channel Awards, 2025.',
    image: '/assets/stechad/award1.jpeg',
    backdropImage: '/assets/stechad/3.jpg',
  },
  {
    id: 'corporatelivewire-2024',
    title: '2024 Global Awards and Recognitions',
    subtitle: 'IT Outsourcing Specialist of the Year — CorporateLiveWire Innovation & Excellence Awards, 2024.',
    image: '/assets/stechad/5.jpeg',
    backdropImage: '/assets/stechad/3.jpg',
  },
  {
    id: 'forbesblk',
    title: 'Dr. Adaora Dagogo',
    subtitle: 'Member, ForbesBLK Community — The Black Excellence Society.',
    image: '/assets/stechad/4.jpeg',
  },
  {
    id: 'crn-msp-innovation',
    title: 'Best Diversity and Inclusion Initiative of the Year',
    subtitle: 'Awarded to STECHAD by The Channel Company at the MSP Innovation Awards.',
    image: '/assets/stechad/1.jpeg',
    backdropImage: '/assets/stechad/3.jpg',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    name: 'Zeeshan Khattak',
    role: 'Global Project Coordinator',
    company: 'MegaTech Live IT Services',
    quote: 'I can only use one word EXCELLENT',
  },
  {
    name: 'Shadab Sharif',
    role: 'Service Delivery Coordinator',
    company: 'Orion 247',
    quote: 'STECHAD has always provided engineers for us promptly',
  },
  {
    name: 'Santhosh Kumar',
    role: 'Deputy Manager, Global Sales Operations',
    company: 'Solid System Global',
    quote: 'I like the service and customer support that STECHAD offers',
  },
  {
    name: 'Hamza Tanveer',
    role: 'Team Lead',
    company: 'SV International Ltd',
    quote: 'STECHAD has coverage in all major locations. They respond swiftly and are very accommodating',
  },
  {
    name: 'Patricia Lazarus',
    role: 'Vendor Coordinator',
    company: 'CIS World Wide',
    quote: "STECHAD engineers provide excellent services and they're swift in their responses",
  },
];

export const MANAGEMENT_TEAM: ManagementProfile[] = [
  {
    id: 'adaora',
    name: 'Dr. Adaora Precious Dagogo',
    role: 'Founder & Managing Director',
    bio: 'Medical doctor with a Master’s in Public Health who founded Stechad in May 2020 to bridge global IT talent across Europe and Africa; ForbesBLK member and advocate for women in technology.',
    image: '/assets/stechad/1-1.png',
  },
  {
    id: 'exec-2',
    name: 'Zohaib Javed',
    role: 'Operations & Service Delivery Leadership',
    bio: 'Oversees cross-border SLA governance, multi-site European field engineering dispatches, and client service delivery operations.',
    image: '/assets/stechad/2.png',
  },
  {
    id: 'exec-3',
    name: 'Executive Leadership',
    role: 'Client Partnerships & Growth',
    bio: 'Stechad management profile featured on stechad.com/about/. Note: exact textual title embedded within original portrait graphic.',
    image: '/assets/stechad/3-1.png',
  },
  {
    id: 'exec-4',
    name: 'Executive Leadership',
    role: 'Technical Operations & Infrastructure',
    bio: 'Stechad management profile featured on stechad.com/about/. Note: exact textual title embedded within original portrait graphic.',
    image: '/assets/stechad/4.png',
  },
  {
    id: 'exec-5',
    name: 'Lydia Okuonghae',
    role: 'Human Resources & Talent Acquisition',
    bio: 'Leads global engineer vetting, talent pool readiness, and people operations across Abuja and European delivery hubs.',
    image: '/assets/stechad/5.png',
  },
  {
    id: 'exec-6',
    name: 'Executive Leadership',
    role: 'Finance & Corporate Administration',
    bio: 'Stechad management profile featured on stechad.com/about/. Note: exact textual title embedded within original portrait graphic.',
    image: '/assets/stechad/6.png',
  },
  {
    id: 'exec-7',
    name: 'Executive Leadership',
    role: 'Project Delivery & Engineering Coordination',
    bio: 'Stechad management profile featured on stechad.com/about/. Note: exact textual title embedded within original portrait graphic.',
    image: '/assets/stechad/7.png',
  },
];

export const OPEN_POSITIONS: JobPosition[] = [
  {
    id: 'project-manager',
    title: 'Project Manager',
    department: 'Operations & Delivery',
    employmentType: 'Full-Time · Onsite',
    location: 'Abuja, Nigeria',
    salary: '₦120,000 + ₦10,000 Transport + Commission + Other benefits',
    startDate: 'Immediate',
    descriptionPoints: [
      'Coordinating with cross-discipline team members to make sure that all parties are on track with project requirements, deadlines, and schedules.',
      'Meeting with project team members to identify and resolve issues and submitting project deliverables adhering to quality standards.',
      'Managing emails with clients and engineers, leading onsite and remote jobs through to completion.',
      'Preparing status reports, facilitating change requests, and coordinating user manuals and training materials.',
      'Identifying new opportunities with clients, obtaining deliverable acceptance, and conducting post-project evaluations.',
    ],
    profilePoints: [
      'BSc Graduate in any related field (IT knowledge and sales/project management experience are added advantages).',
      'Good negotiation skills, excellent written and spoken English, and strong MS Excel analytical proficiency.',
      'Proactive, careful with details, dependable, and effective at multitasking under pressure.',
    ],
  },
  {
    id: 'sales-manager',
    title: 'Sales Manager',
    department: 'Commercial & Growth',
    employmentType: 'Full-Time · Onsite',
    location: 'Abuja, Nigeria',
    salary: '₦120,000 + ₦10,000 Transport + Commission',
    startDate: 'Immediate',
    descriptionPoints: [
      'Prepare compelling sales pitches tailored to enterprise IT outsourcing prospects.',
      'Generate qualified leads and schedule discovery meetings with prospective clients across Europe and Africa.',
      'Onboard clients in alignment with departmental goals and build long-term client relationships.',
      'Create and implement innovative sales goals and prepare accurate weekly and monthly reports.',
    ],
    profilePoints: [
      'BSc Graduate in any related field; IT proficiency and B2B sales/PM experience are advantages.',
      'Excellent written, verbal, and interpersonal communication skills with strong negotiation capability.',
      'Resilient, detail-oriented, highly organized, and analytical.',
    ],
  },
  {
    id: 'hr-manager',
    title: 'Human Resource Manager',
    department: 'People & Talent',
    employmentType: 'Full-Time · Onsite',
    location: 'Abuja, Nigeria',
    salary: '₦120,000 + ₦10,000 Transport + Commission + Other benefits',
    startDate: 'Immediate',
    descriptionPoints: [
      'Coordinating recruitment pipelines, onboarding workflows, and cross-discipline workforce readiness.',
      'Supporting engineer communication, scheduling, and compliance across onsite and remote assignments.',
      'Preparing operational people reports, policy documentation, and performance transition reviews.',
    ],
    profilePoints: [
      'BSc Graduate in HR, Business Administration, or related field.',
      'Excellent English communication, stakeholder empathy, and MS Office proficiency.',
      'Structured thinker capable of managing parallel recruitment tracks.',
    ],
  },
  {
    id: 'virtual-assistant',
    title: 'Virtual Assistant',
    department: 'Executive Support',
    employmentType: 'Part-Time · Remote',
    location: 'Remote',
    salary: '₦40,000 / month',
    startDate: 'Immediate',
    descriptionPoints: [
      'Manage calendars, schedule appointments, and coordinate virtual and in-person meetings.',
      'Handle email correspondence, filter and prioritize communications, and maintain organized digital files.',
      'Prepare and format reports, proposals, presentations, and spreadsheets.',
      'Liaise with team members and external partners to ensure tasks stay on schedule.',
    ],
    profilePoints: [
      'Proficient in Microsoft Office Suite and Google Workspace.',
      'Strong written and verbal communication with meticulous attention to detail.',
      'Independent self-starter able to manage multiple concurrent tasks.',
    ],
  },
  {
    id: 'content-creator',
    title: 'Content Creator',
    department: 'Brand & Marketing',
    employmentType: 'Part-Time · Remote / Hybrid',
    location: 'Abuja / Remote',
    salary: '₦40,000 / month',
    startDate: 'Immediate',
    descriptionPoints: [
      'Draft, proofread, and publish technical articles, newsletters, case study spotlights, and social media campaigns.',
      'Coordinate communications assets and visual storytelling around Stechad IT solutions and CSR events.',
      'Conduct industry research and compile analytical content briefs.',
    ],
    profilePoints: [
      'Proficient in modern productivity suites and digital content tooling.',
      'Strong editorial voice, organization, and deadline discipline.',
    ],
  },
];

export const WHAT_MAKES_US_DIFFERENT = [
  {
    title: 'CLIENT-CENTRIC APPROACH',
    description: 'We understand your unique needs and tailor our solutions to match your business goals.',
  },
  {
    title: 'INDUSTRY EXPERTISE',
    description:
      'Our team of seasoned IT professionals stays ahead of the curve, guaranteeing innovative and future-proof solutions.',
  },
  {
    title: 'RELIABILITY ACROSS BORDERS',
    description:
      'With a global reach, we remain steadfast in delivering consistent and dependable services wherever you operate.',
  },
];

export const TECHNOLOGIES_LIST = [
  'Cisco',
  'Lenovo',
  'Dell',
  'Apple',
  'HP',
  'IBM',
  'Hitachi',
  'Microsoft',
  'Symantec',
  'Avaya',
  'EMC²',
  'Linux',
  'Citrix',
  'VMware',
  'Ekahau',
  'Check Point',
  'AppSense',
  'Juniper',
  'Fortinet',
];

export const CLIENTS_LIST = ['Adidas', 'Nike', 'Amazon', 'FedEx', 'Shell'];

export const SALES_ROLES = [
  'Construction (CEO / President / GM)',
  'Technical Executive (CTO, VP Tech, Director of Security)',
  'Technical Manager (IT Engineering, etc)',
  'HR Executive (Chief of Staff, VP People, etc)',
  'HR function (Assistant Office Manager, Admin, etc)',
  'Technical Vendor (Technician, Consultant)',
  'Real Estate (Property, Facility manager, Security Manager)',
  'Reseller',
  'Other (Student, Intern, Researcher)',
];

export const SALES_INDUSTRIES = [
  'MSP or Reseller',
  'High Tech (Software / hardware)',
  'Education',
  'Non Profit Organisation',
  'Media & Entertainment',
  'Healthcare',
  'Place of Worship',
  'Real Estate',
  'Consultancy',
  'Finance',
  'Research',
  'Other',
];

export const ROUTE_INVENTORY = [
  { path: '/', label: 'Home', category: 'Core' },
  { path: '/about', label: 'About Us', category: 'Core' },
  { path: '/services', label: 'Services Overview', category: 'Core' },
  { path: '/it-sectors', label: 'IT Sectors Overview', category: 'Core' },
  { path: '/case-studies', label: 'Case Studies Overview (All 9)', category: 'Core' },
  { path: '/projects', label: 'Projects & EmpowerHer Tech', category: 'Core' },
  { path: '/careers', label: 'Careers & Open Positions', category: 'Core' },
  { path: '/sales', label: 'Sales & Financial Pitfalls Guide', category: 'Core' },
  { path: '/consultation', label: 'Book a Free IT Consultation', category: 'Core' },
  { path: '/contact', label: 'Contact (London & Abuja)', category: 'Core' },
  { path: '/customer-cabinet', label: 'Customer Cabinet Portal', category: 'Core' },
  { path: '/privacy-policy', label: 'Privacy Policy & Cookie Settings', category: 'Legal' },
  ...SERVICES.map((s) => ({ path: `/services/${s.slug}`, label: s.title, category: 'Services' })),
  ...SECTORS.map((sec) => ({ path: `/it-sectors/${sec.slug}`, label: sec.title, category: 'IT Sectors' })),
  ...CASE_STUDIES.map((cs) => ({ path: `/case-studies/${cs.slug}`, label: `${cs.sectorTitle} Case Study`, category: 'Case Study (9)' })),
];
