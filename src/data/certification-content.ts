/**
 * Concise certification-specific narrative content.
 *
 * Facts such as fees, durations, question counts, lifecycle and domain weights
 * stay in src/data/exams.ts. Learning resources and their evidence live in
 * src/data/certification-resources.ts. This file only holds editorial copy shown
 * in the shared certification layout.
 */
export interface DomainDetail {
  explanation: string;
  topics: readonly string[];
}

export interface VersionChanges {
  items: readonly string[];
  evidenceIds: readonly string[];
}

export interface CertificationProfile {
  code: string;
  heroSummary: string;
  bestFor?: string;
  background?: string;
  prepSteps?: readonly string[];
  examTips?: readonly string[];
  domainDetails?: Readonly<Record<string, DomainDetail>>;
  versionChanges?: VersionChanges;
  /** Brief consequence text for beta, retiring, retired or unverified exams. */
  lifecycleNotice?: string;
  /** Anecdotal takeaway per registered Reddit thread id. */
  communityTakeaways?: Readonly<Record<string, string>>;
  optionalHandsOnNote?: string;
  /** Set false when the shared generic hands-on links are off-scope for this certification. */
  showSharedHandsOnLinks?: boolean;
  nextStep: string;
  /** Compact historical summary for archived exam versions. */
  historicalContext?: readonly string[];
}

export const CERTIFICATION_PROFILES: readonly CertificationProfile[] = [
  {
    code: 'AIB-C01',
    heroSummary:
      'Beta business certification for evaluating, governing and scaling AI initiatives with measurable value.',
    bestFor:
      'Business professionals who evaluate, champion or scale AI initiatives, including product, program, sales, consulting, analyst and marketing roles.',
    background:
      'No coding or AWS implementation experience is required; AWS recommends about six months working with or alongside AI initiatives.',
    prepSteps: [
      'Read the official exam guide and map its four domains to AI decisions you already make.',
      'Complete the official learning plan or one vetted course covering strategy, governance and adoption.',
      'Use official or established practice questions, then review explanations by domain instead of chasing a score.',
    ],
    examTips: [
      'Start from the business problem: define objectives, constraints, data readiness, cost and risk before choosing rules-based automation, traditional ML, generative AI or an agent.',
      'Build the value case explicitly with baselines, KPIs, ROI, total cost and build-versus-buy trade-offs.',
      'Separate governance, security, privacy and responsible AI obligations, and identify human oversight and escalation paths.',
      'Plan beyond the pilot: assess sponsorship, culture, workforce skills, phased rollout and pause-or-stop gates.',
      'Scenario qualifiers such as MOST, FIRST or BEST decide between plausible options; the guide also states there is no penalty for guessing.',
    ],
    domainDetails: {
      'AI Fundamentals and Literacy': {
        explanation:
          'Core AI, machine learning, generative AI and agent concepts, data basics, model costs and choosing an appropriate technique.',
        topics: [
          'Compare AI, machine learning, generative AI and agentic approaches for a business need.',
          'Distinguish structured and unstructured data and the business impact of data quality.',
          'Relate training and inference costs to model selection and usage decisions.',
          'Understand prompt engineering, retrieval-augmented generation, fine-tuning and guardrails at a business level.',
          'Recognise when rules-based automation or traditional ML fits better than generative AI.',
        ],
      },
      'AI Strategy and Business Value Creation': {
        explanation:
          'Selecting, justifying and scaling AI initiatives through business cases, value measures and build, buy or partner choices.',
        topics: [
          'Identify and prioritise AI use cases against business objectives and constraints.',
          'Compare build, buy and partner options across speed, cost, skills, control and vendor risk.',
          'Define baselines, KPIs, ROI, total cost and attribution for an initiative.',
          'Explain when an initiative should be scaled, paused or stopped.',
          'Connect AI investment to competitive advantage and measurable business outcomes.',
        ],
      },
      'AI Governance and Responsible AI Leadership': {
        explanation:
          'Responsible AI dimensions, risk controls, compliance, security, privacy and human accountability in AI adoption.',
        topics: [
          'Apply governance-by-design and risk classification to AI initiatives.',
          'Identify compliance, access control and data-security obligations.',
          'Evaluate bias, harmful content, intellectual-property and hallucination risks.',
          'Define human oversight, accountability and escalation paths.',
          'Recognise trade-offs between business objectives and responsible AI controls.',
        ],
      },
      'Business Readiness, Leadership, and AI Transformation': {
        explanation:
          'Organizational readiness, sponsorship, workforce change and moving AI initiatives from pilots into enterprise adoption.',
        topics: [
          'Assess organizational readiness and maturity across people, processes, data and infrastructure.',
          'Identify sponsorship, champion networks, culture and communication needs.',
          'Plan for workforce skills, role changes and change management.',
          'Design phased rollout, adoption metrics and Centers of Excellence practices.',
          'Define pause or stop conditions and measurable exit criteria for scaling.',
        ],
      },
    },
    lifecycleNotice:
      'Beta candidates may take the exam once; results arrive within five business days and a pass earns a three-year certification. AWS does not publish a beta passing score; the standard-format guide states 700 for the standard exam only. Candidates who earn the certification by 15 February 2027 receive an Early Adopter badge. No general-availability date is announced.',
    communityTakeaways: {
      '1wtz7gu':
        'Self-reported little exam-specific preparation; stressed logic, scenario interpretation and business judgement over memorising services.',
      '1wu3e1w':
        'About a month using free Skill Builder material, mock exams and personal notes; shifted focus from implementation to business value and readiness.',
      '1wwsvrp':
        'Several days with free Skill Builder material and notes; described dense wording, business reasoning and some AI/ML service context.',
      '1x6d3n9':
        'Three days with a Maarek course and mock exams; said actual scenarios differed and demanded reasoning from objectives, constraints and risk.',
      '1x6fin2':
        'About 5–7 days with Whizlabs; described business use cases, value, adoption and few service-specific questions.',
      '1xhqc2i':
        'About ten hours over three days using the paid Exam Prep Plan, official question set and pretest, CAF and Well-Architected lenses. Candidate timing wording conflicts with official beta timing and is not repeated as an exam fact.',
      '1y5dg8s':
        'About three weeks using the Maarek course, Maarek/Singh practice tests and the free official question set; found the exam slightly trickier than practice and kept an error log.',
      '1yb1e1i':
        'About two days of real preparation after a cold official question set; used Skill Builder reviews and independent questions, and noted ambiguity and 85-question fatigue.',
    },
    nextStep:
      'There is no formal prerequisite chain: AIF-C01 covers foundational AI literacy, AIP-C01 covers production generative AI development, and AIB-C01 focuses on business value, governance and adoption.',
  },
  {
    code: 'CLF-C02',
    heroSummary:
      'Entry-level certification for understanding AWS Cloud concepts, core services, security, billing and support.',
    bestFor:
      'Beginners, students, career changers and non-technical professionals who need a high-level understanding of AWS Cloud services and terminology.',
    background:
      'No prior AWS certification or technical prerequisite is recorded; practical cloud exposure helps, but the exam is conceptual.',
    prepSteps: [
      'Read the official guide and map the four domains to Well-Architected basics.',
      'Complete one beginner course and take short notes on core AWS services and categories.',
      'Use the official question set and practice exam or one reputable bank, then review every wrong or guessed answer.',
    ],
    examTips: [
      'Focus on recognising services and their purpose; questions describe business or technical needs rather than console workflows.',
      'Learn the shared responsibility model and basic IAM, security-group and compliance concepts.',
      'Compare pricing models, support plans and cost-management tools; billing and support carry 12% of the blueprint.',
      'Use Well-Architected pillars and principles to frame scenario answers at a high level.',
      'Expect multiple-choice and multiple-response questions only; CLF-C02 does not test coding or implementation.',
    ],
    communityTakeaways: {
      '1d1xg1p':
        'Author recommends one video course, CAF and WAF reading, and one reputable practice set; warns that exact-question claims signal dump risk and that 2025 voucher links are historical.',
    },
    optionalHandsOnNote:
      'Hands-on activities are optional reinforcement, not required exam preparation; Cloud Quest and the AWS Escape Room can make core services more concrete.',
    showSharedHandsOnLinks: false,
    versionChanges: {
      items: [
        'AWS published version 1.3 of the CLF-C02 exam guide on 29 October 2026.',
        'Version 1.3 removes eight services from the out-of-scope list: Amazon Elastic Transcoder, AWS Elemental MediaStore, Amazon Lookout for Metrics, Amazon Lumberyard, Amazon Monitron, AWS Panorama, AWS RoboMaker and Amazon WorkDocs.',
        'The revision history lists only those out-of-scope service removals; the four domains and weights are unchanged.',
      ],
      evidenceIds: ['clf-c02-exam-guide-revisions', 'clf-c02-exam-guide'],
    },
    nextStep:
      'Many candidates move to AIF-C01 for AI literacy or SAA-C03 for architecture; neither requires CLF-C02 as a formal prerequisite.',
  },
  {
    code: 'AIF-C01',
    heroSummary:
      'Foundational certification for AI, machine learning and generative AI literacy, responsible AI and AWS AI use cases.',
    bestFor:
      'Product, business and technical professionals who need AI, machine learning and generative AI literacy without building models in depth.',
    background:
      'No formal AI prerequisite is recorded; the exam is conceptual and suits candidates starting with AI concepts or adding business context.',
    prepSteps: [
      'Read the official guide and compare AIF-C01 scope with the Business and Professional AI certifications.',
      'Use the official AIF-C01 exam-prep plan or one structured course covering all five domains.',
      'Take the official question set and practice exam or a reputable bank, and make notes on missed concepts.',
    ],
    examTips: [
      'Distinguish AI, machine learning, deep learning and generative AI use cases, and recognise when traditional ML fits better.',
      'Know foundation-model concepts such as tokens, embeddings, inference parameters, prompt engineering, fine-tuning and RAG at a literacy level.',
      'Connect Amazon Bedrock, Amazon SageMaker and managed AI services to representative use cases rather than configuration detail.',
      'Apply responsible AI principles, bias, toxicity, privacy, security and governance controls to business scenarios.',
      'The community guide warns that some questions go beyond standard multiple choice; use the official guide for current question formats.',
    ],
    communityTakeaways: {
      '1eazhs2':
        'Author recommends the official guide, one video course and one reputable practice set, with Skill Builder and Cloud Quest as supplements. Older beta prices, codes and links are historical.',
    },
    optionalHandsOnNote:
      'Hands-on practice is optional; use Cloud Quest, AWS SimuLearn or the AWS Escape Room with the access each activity requires.',
    showSharedHandsOnLinks: false,
    versionChanges: {
      items: [
        'AWS published version 1.2 of the AIF-C01 exam guide on 29 October 2026.',
        'Version 1.2 removes six services from the out-of-scope list: Amazon Elastic Transcoder, AWS Elemental MediaStore, AWS IoT 1-Click, AWS IoT Analytics, AWS IoT Events and Amazon Nimble Studio.',
        'The revision history records only those out-of-scope service removals for version 1.2, not a new set of objectives.',
      ],
      evidenceIds: ['aif-c01-exam-guide-revisions', 'aif-c01-exam-guide'],
    },
    nextStep:
      'AIB-C01 covers AI business strategy and governance, while AIP-C01 covers production generative AI development; neither formally requires AIF-C01 first.',
  },
  {
    code: 'SAA-C03',
    heroSummary:
      'Current associate certification for designing secure, resilient, high-performing and cost-optimized architectures on AWS.',
    bestFor:
      'Cloud engineers, systems administrators, developers and IT professionals who want to design secure, resilient, high-performing and cost-optimized AWS architectures.',
    background:
      'At least one year of hands-on AWS solution-design experience is recommended. Familiarity with networking, IAM, compute, storage, databases, resilience, scaling and cost optimisation is helpful. These are recommendations, not formal eligibility requirements.',
    prepSteps: [
      'Read the current SAA-C03 version 1.1 exam guide and understand the four domains and their weights.',
      'Complete the four-step AWS Exam Prep Plan.',
      'Take the 20-question Official Practice Question Set.',
      'Refresh gaps with the 66h 45m AWS Solutions Architect Learning Plan where needed.',
      'Study one comprehensive SAA-C03 video course.',
      'Reinforce design decisions through Cloud Quest, Escape Room and selected SimuLearn domain activities.',
      'Complete the 65-question Official Practice Exam.',
      'Use one or two independent third-party practice banks to identify remaining gaps.',
      'Review mistakes against the current official exam guide, especially security, resilience, performance and cost trade-offs.',
    ],
    examTips: [
      'Expect scenario questions requiring trade-offs across security, resilience, performance and cost, not isolated service definitions.',
      'Know how to choose managed, serverless, container and storage options for availability, scaling, durability and cost.',
      'Apply IAM, encryption, network isolation and monitoring controls to architecture designs.',
      'Check course outlines against the current SAA-C03 version 1.1 service scope, including its in-scope and out-of-scope lists.',
      'Read AWS Well-Architected guidance and review each missed practice question against the current guide and AWS documentation.',
    ],
    optionalHandsOnNote:
      'Reinforce design decisions with AWS Cloud Quest: Solutions Architect, the SAA-C03 Escape Room and selected SimuLearn domain activities; Skill Builder subscription access applies.',
    versionChanges: {
      items: [
        'AWS published SAA-C03 exam guide version 1.1 on 29 October 2026; SAA-C03 remains the current exam and the four domains and weights did not change.',
        'Version 1.1 changes the in-scope and out-of-scope service lists: Amazon Elastic Transcoder was removed from the in-scope list.',
        'The same revision removed AWS DeepComposer, Amazon DevOps Guru, Amazon Elastic Inference, Amazon Managed Blockchain and Amazon Sumerian from the out-of-scope list.',
      ],
      evidenceIds: ['saa-c03-exam-guide-revisions', 'saa-c03-exam-guide'],
    },
    showSharedHandsOnLinks: false,
    nextStep:
      'SAP-C03 extends architecture practice into complex multi-account scenarios; DVA-C03 and SOA-C03 are common associate peers.',
  },
  {
    code: 'DVA-C03',
    heroSummary:
      'Current associate exam for developing, testing, deploying and debugging cloud applications on AWS.',
    bestFor:
      'Developers who build, test, deploy and debug AWS-hosted applications, including serverless, event-driven and AI-enabled applications.',
    background:
      'At least one year of experience developing and maintaining AWS applications is recommended. Familiarity with programming, AWS SDKs, serverless services, APIs, data stores, IAM, testing and CI/CD is helpful. These are recommendations, not formal eligibility requirements.',
    prepSteps: [
      'Read the current DVA-C03 exam guide and understand its four domains and weights.',
      'Review the official DVA-C02 to DVA-C03 comparison to identify the new AI-assisted development and AI security skills.',
      'Take the Official Practice Question Set.',
      'Follow the AWS DVA-C03 Exam Prep Plan and its domain review materials.',
      'Study one comprehensive video course, prioritising current DVA-C03 content.',
      'Complete relevant SimuLearn and Cloud Quest activities where available.',
      'Take the Official Practice Exam.',
      'Use one or two third-party practice banks to identify remaining knowledge gaps.',
      'Review every incorrect answer against current AWS documentation and the official exam guide.',
    ],
    examTips: [
      'Expect scenario questions on developing, securing, testing, deploying and troubleshooting AWS-hosted applications, including AI-assisted workflows.',
      'Use the DVA-C03 Exam Prep Plan as a current scope map; some trainings require a paid Skill Builder subscription.',
      'Check outlines rather than titles: DVA-C02-era material may be renamed without covering the new scope.',
      'Practise IAM permissions, presigned URLs, pipelines, infrastructure as code, containers and debugging across Lambda, API Gateway, DynamoDB, ECS and EKS.',
      'Know how AI tools support code, tests, CI/CD and troubleshooting, and how to secure AI service access, data, inputs, outputs, agents and logs; prompt engineering and RAG design are out of scope.',
    ],
    domainDetails: {
      'Development with AWS Services': {
        explanation:
          'Developing, integrating and securing hosted and serverless applications, including AI-assisted coding and managed AWS AI services.',
        topics: [
          'Decouple components and choose synchronous or asynchronous patterns with API Gateway, SQS, EventBridge, S3 event notifications and SNS.',
          'Use AWS SDKs and service APIs to integrate applications, serialize and deserialize data and manage streaming data.',
          'Configure Lambda networking, environment variables, layers, concurrency, error handling, event source mappings and destinations.',
          'Select data stores and caching; configure DynamoDB keys, indexes, consistency, queries and lifecycle settings.',
          'Use AI-assisted development tools to generate, review, refactor and security-scan code, and integrate managed AWS AI services.',
        ],
      },
      Security: {
        explanation:
          'Authentication, authorization, encryption and sensitive-data protection, including a dedicated AI service security task.',
        topics: [
          'Implement identity federation, fine-grained access control, MFA, programmatic access, IAM roles and presigned URLs.',
          'Apply encryption at rest and in transit, certificate management, client-side or server-side encryption and key operations.',
          'Identify, mask and limit access to PII and PHI, and use secret management services.',
          'Manage AI service access and use VPC endpoints and privacy controls when transmitting data to AI services.',
          'Filter model inputs and outputs, redact sensitive data, protect against prompt injection, secure agent interactions and protect sensitive log content.',
        ],
      },
      'Testing and Deployment': {
        explanation:
          'Packaging, testing, automating and deploying application artifacts with AWS developer tools and AI-assisted workflows.',
        topics: [
          'Manage dependencies, environment-specific configuration, API Gateway features and container images across ECR lifecycles.',
          'Develop and validate tests with AWS SAM, CDK or CloudFormation, use mock APIs and create Lambda or API Gateway test events.',
          'Configure applications and environments with Lambda aliases, container tags, Amplify branches, Copilot environments and API Gateway APIs.',
          'Package and deploy Lambda functions and containerized workloads with CodeDeploy, CodePipeline, IaC, ECS, EKS and Fargate.',
          'Implement blue/green, canary and rolling releases with rollbacks, source-control release management and AWS AI tools for testing and CI/CD.',
        ],
      },
      'Troubleshooting and Optimization': {
        explanation:
          'Diagnosing application and deployment issues, observing workloads and optimizing performance, concurrency and resource use.',
        topics: [
          'Debug application code and service integrations, interpret metrics, logs and traces, query logs and troubleshoot deployment failures.',
          'Implement structured logging, custom metrics, notification alerts, tracing and workload health checks.',
          'Use AWS AI tools to analyze errors, generate troubleshooting suggestions and identify optimization opportunities.',
          'Apply concurrency, memory and compute optimization across Lambda, EC2 Auto Scaling, thread pools and connection pools.',
          'Optimize messaging with SQS and SNS, implement caching with ElastiCache, DAX or CloudFront and detect bottlenecks with CloudWatch.',
        ],
      },
    },
    optionalHandsOnNote:
      'Reinforce developer skills with the domain-aligned AWS SimuLearn activities and AWS Cloud Quest: Serverless Developer; each requires a Skill Builder subscription where listed.',
    showSharedHandsOnLinks: false,
    versionChanges: {
      items: [
        'DVA-C03 replaced DVA-C02 on 1 December 2026; the domains are now Development with AWS Services 30%, Security 26%, Testing and Deployment 22% and Troubleshooting and Optimization 22%.',
        'Task 2.3 adds five AI service security skills: managing access, private and privacy-controlled data transmission, input and output filtering with PII and prompt-injection protection, secure agent interactions and protecting sensitive content in logs.',
        'AI-assisted development spans code generation, review and security scanning in Domain 1, test generation and CI/CD support in Domain 3, and error analysis and optimization in Domain 4; container image and orchestration skills are also added.',
      ],
      evidenceIds: ['dva-c03-comparison', 'dva-c03-exam-guide'],
    },
    nextStep:
      'DOP-C02 is the natural professional progression for DevOps practice; SAA-C03 and SOA-C03 strengthen architecture and operations foundations.',
  },
  {
    code: 'SOA-C03',
    heroSummary:
      'Current CloudOps Engineer associate exam covering deployment, operations, monitoring, reliability, security and networking on AWS.',
    bestFor:
      'Cloud operations engineers, systems administrators, cloud support engineers and DevOps professionals responsible for deploying, monitoring, maintaining, securing and troubleshooting AWS workloads.',
    background:
      'Approximately one year of AWS workload operations experience is recommended, including deployment, monitoring, networking, security and troubleshooting. Familiarity with Linux or Windows administration, scripting, AWS CLI, containers, Git/CI/CD and infrastructure automation is helpful; these are recommendations, not formal eligibility prerequisites.',
    prepSteps: [
      'Read the current SOA-C03 exam guide and understand the five domains and weights.',
      'Review the Official Practice Question Set to become familiar with AWS question style.',
      'Take the Official Pretest to identify knowledge gaps.',
      'Study the SOA-C03 Exam Prep Plan and use one comprehensive current video course.',
      'Reinforce operational understanding with selected Builder Labs, SimuLearn and CloudOps Learning Plan activities.',
      'Complete the Official Practice Exam.',
      'Use one or two independent third-party question banks to identify remaining gaps.',
      'Revisit incorrect answers against the current official exam guide.',
    ],
    examTips: [
      'Prioritise CloudWatch metrics, alarms, dashboards and log analysis, plus the CloudWatch Agent for operational observability.',
      'Know how CloudTrail, AWS Config and EventBridge support auditing, compliance and automated remediation.',
      'Cover Auto Scaling, load balancing, high availability, backup, recovery and business continuity scenarios.',
      'Practise CloudFormation, AWS CDK, infrastructure automation and resource lifecycle management, plus container operations where the guide covers them.',
      'Apply IAM, KMS and security controls to VPC, DNS, routing and content delivery scenarios, and optimise cost and performance.',
    ],
    communityTakeaways: {
      '1ncudf1':
        'Thread written after the 2025 rename warns that some providers relabelled SysOps material without refreshing it; still a useful caution to check current SOA-C03 outlines.',
    },
    optionalHandsOnNote:
      'Operations skills need console and CLI time. Reinforce them with targeted Builder Labs, SOA-C03 SimuLearn scenarios and CloudOps Learning Plan activities.',
    showSharedHandsOnLinks: false,
    nextStep:
      'DOP-C02 is the professional path for operations and automation; SAA-C03 and DVA-C03 broaden architecture and development practice.',
  },
  {
    code: 'DEA-C01',
    heroSummary:
      'Associate certification for building and operating data pipelines, data stores, ingestion, transformation and governance on AWS.',
    bestFor:
      'Data engineers and data professionals responsible for building, operating, securing and maintaining AWS data pipelines, data stores and analytics workflows.',
    background:
      'Approximately 2 to 3 years of data-engineering experience (the official guide adds 1 to 2 years of hands-on AWS service experience) and practical AWS familiarity are recommended. Candidates should understand SQL, data ingestion, transformation, storage, data modelling, security and data-pipeline operations. These are recommendations, not formal eligibility requirements.',
    prepSteps: [
      'Read the current DEA-C01 v1.2 exam guide and understand all four domains.',
      'Take the official 20-question practice set to understand AWS question style.',
      'Use the Official Pretest to identify knowledge gaps.',
      'Follow the four-step AWS Exam Prep Plan and complete relevant domain learning.',
      'Study one comprehensive course and use targeted AWS analytics fundamentals where necessary.',
      'Reinforce concepts using the Data Engineering on AWS Learning Plan and selected hands-on workshops.',
      'Complete the Official Practice Exam.',
      'Use one or two third-party practice banks and review incorrect answers against the current official exam guide.',
    ],
    examTips: [
      'Understand ingestion and transformation across batch and streaming pipelines, including where LLM integration fits in data-processing workflows.',
      'Know Apache Iceberg and open table formats, plus vector indexes such as HNSW and IVF, and how vectorization supports data-store designs.',
      'Connect data catalog governance, AWS Glue Data Catalog, SageMaker Catalog, SageMaker Unified Studio, schema evolution and lineage to scenario questions.',
      'Tie data quality, monitoring, logging and troubleshooting to Glue, Athena, CloudWatch, CloudTrail and EventBridge scenarios where the current guide includes them.',
      'Apply least privilege, Lake Formation permissions, encryption, masking and governance controls to data-access and audit scenarios.',
    ],
    communityTakeaways: {
      '195sbcj':
        'Author recommends the official guide, Skill Builder analytics material, one paid course and one practice set, and warned the post may not reflect every exam-guide change. Old free-retake and trial references are historical.',
    },
    optionalHandsOnNote:
      'Reinforce pipeline skills with the Data Engineering on AWS Learning Plan labs, AWS Cloud Quest: Data Analytics and the Data Engineering Immersion Day workshop. The workshop provisions resources in your own AWS account, may incur service charges, and requires cleanup.',
    showSharedHandsOnLinks: false,
    versionChanges: {
      items: [
        'AWS published exam guide version 1.2 on 26 November 2026. It revised the in-scope and out-of-scope AWS service lists; the four domains and weights did not change.',
        'Version 1.2 removed Amazon Chime, Amazon WorkMail, AWS IoT 1-Click, AWS IoT Events, Amazon Elastic Transcoder and Amazon Nimble Studio from the out-of-scope services list.',
        'Version 1.1, published 12 December 2025, added LLM integration for data processing, Apache Iceberg and open table formats, HNSW and IVF vector indexes, SageMaker Catalog, SageMaker Unified Studio and expanded governance topics.',
      ],
      evidenceIds: [
        'dea-c01-exam-guide-revisions',
        'dea-c01-exam-guide',
        'dea-c01-in-scope-services',
        'dea-c01-out-of-scope-services',
      ],
    },
    nextStep:
      'MLA-C02 builds on data preparation for machine learning; SAA-C03 strengthens broader architecture foundations.',
  },
  {
    code: 'MLA-C02',
    heroSummary:
      'Beta associate exam for preparing data and building, deploying, monitoring and securing ML and generative AI solutions on AWS.',
    bestFor:
      'ML engineers, MLOps engineers, LLMOps engineers, data engineers, backend developers and data scientists responsible for implementing, deploying and operating ML and AI workloads on AWS.',
    background:
      'At least one year of hands-on experience with SageMaker AI and AWS ML engineering services is recommended, together with related experience in software development, data engineering, DevOps or data science. These are recommendations, not formal eligibility requirements.',
    prepSteps: [
      'Read the current MLA-C02 exam guide and understand all four domains.',
      'Review the AWS MLA-C01 to MLA-C02 changes, focusing on generative AI, foundation models, RAG, agentic AI and responsible AI.',
      'Take the Official Practice Question Set to understand AWS question style.',
      'Use the Official Pretest as a diagnostic, remembering that its 65-question, 130-minute format differs from the 85-question, 170-minute beta.',
      'Follow the four-step MLA-C02 Exam Prep Plan and watch the domain-specific review material.',
      'Refresh traditional ML and MLOps fundamentals using the broader AWS ML Engineer Associate Learning Plan.',
      'Study one comprehensive current course covering traditional ML and generative AI.',
      'Reinforce concepts through the SageMaker MLOps workshop, AWS Builder Labs, SimuLearn and relevant Cloud Quest activities.',
      'Use current MLA-C02-specific third-party practice tests.',
      'Review mistakes against the official MLA-C02 exam guide.',
    ],
    examTips: [
      'The beta exam is 85 questions in 170 minutes, English only, USD 75, multiple choice and multiple response. The standard exam scaled passing score of 720 does not apply to the beta.',
      'Expect 28% of scored content on data preparation, with 24% each on model and foundation-model development, deployment and orchestration, and operations, monitoring and security.',
      'Connect Amazon Bedrock concepts such as model selection, fine-tuning, knowledge bases, Guardrails, evaluations and Prompt Management to scenario questions.',
      'Prepare for traditional ML and MLOps too: SageMaker AI training, tuning, pipelines, endpoints, Model Registry, CI/CD, drift detection, IAM, VPC and cost controls.',
      'Use current MLA-C02 resources and review missed questions against the official guide; do not rely on MLA-C01 question banks or pass reports as current preparation.',
    ],
    domainDetails: {
      'Data Preparation for ML and AI': {
        explanation:
          'Collect, transform and validate data for ML and AI, including feature engineering, embeddings, vector data, RAG document preparation, foundation-model training data and appropriate access to data.',
        topics: [
          'Collect and store data.',
          'Perform data transformation, feature engineering, and pre-processing.',
          'Validate data quality and manage bias.',
        ],
      },
      'ML Model and Foundation Model (FM) Development': {
        explanation:
          'Choose modeling approaches, train and fine-tune traditional ML and foundation models, and evaluate performance. Covers Amazon Bedrock capabilities, customisation, inference trade-offs, explainability and responsible AI evaluation.',
        topics: [
          'Choose appropriate modeling approaches for ML and AI solutions.',
          'Train, fine-tune, and customize models for ML and AI solutions.',
          'Analyze and evaluate the performance of ML and AI systems.',
        ],
      },
      'Deployment and Orchestration of ML and AI Workflows': {
        explanation:
          'Manage deployment infrastructure, provision and configure resources, and automate orchestration and CI/CD for MLOps and AI workloads. Includes SageMaker AI deployment, pipelines, inference endpoints, RAG and knowledge bases, agentic workflows and Bedrock prompt management.',
        topics: [
          'Manage deployment infrastructure for ML and AI model types.',
          'Provision and configure resources for ML and AI workloads based on existing architecture and requirements.',
          'Implement automated orchestration and continuous integration and continuous delivery (CI/CD) pipelines for MLOps and AI workloads.',
        ],
      },
      'Operating, Monitoring, and Securing ML and AI Solutions': {
        explanation:
          'Monitor inference and performance, optimise cost and capacity, and secure ML and AI workloads. Includes drift detection, logging and observability, IAM least privilege, VPC and encryption controls, responsible AI safeguards, Bedrock Guardrails and agentic operations.',
        topics: [
          'Monitor ML and AI model inference and performance.',
          'Optimize and manage ML and AI infrastructure costs and performance.',
          'Secure ML and AI workloads and model endpoints.',
        ],
      },
    },
    versionChanges: {
      items: [
        'MLA-C02 keeps four domains but shifts weights from 28/26/22/24 to 28/24/24/24.',
        'New and revised skills cover vector databases, embeddings, RAG data preparation, foundation-model selection, customisation and evaluation, Amazon Bedrock knowledge bases, prompt management, agents and agentic workflow deployment.',
        'Monitoring, cost and security additions include agent performance and resource monitoring, foundation-model inference cost controls, Bedrock API keys and Amazon Bedrock Guardrails.',
      ],
      evidenceIds: ['mla-c02-comparison', 'mla-c02-exam-guide', 'mla-c02-update-blog'],
    },
    lifecycleNotice:
      'MLA-C02 beta (booking code ME1-C02) is English only, costs USD 75 and is delivered at a Pearson VUE test center or online proctored; it does not use the standard 720 passing score. Beta registration opened 1 September 2026; MLA-C01 English delivery ended 28 September 2026. General availability begins 14 January 2027 according to the AWS blog of 1 September 2026 (the certification page lists the date as TBD), when MLA-C01 retires in all languages; the last day to take MLA-C01 is 13 January 2027.',
    communityTakeaways: {
      '1fn0hrw':
        'Thread covers MLA-C01 and predates MLA-C02 added foundation-model and agentic scope. Durable advice: read the official guide, combine sources, make your own notes and treat older course and practice recommendations as outdated.',
    },
    optionalHandsOnNote:
      'Reinforce deployment, RAG, guardrails and pipeline skills with the SageMaker MLOps workshop, Cloud Quest: Generative AI Practitioner and SageMaker and Bedrock Builder Labs. The workshop runs in your AWS account, may incur charges and requires cleanup.',
    showSharedHandsOnLinks: false,
    nextStep:
      'AIP-C01 covers production generative AI development at professional level; DEA-C01 and AIF-C01 support data and AI fundamentals without formal prerequisites.',
  },
  {
    code: 'SAP-C03',
    heroSummary:
      'Professional certification for designing complex, secure, resilient, cost-optimized and automated multi-account AWS architectures.',
    bestFor:
      'Experienced solutions architects and senior engineers who design complex, multi-account AWS environments and want to validate professional-level architecture judgement.',
    background:
      'There are no formal certification prerequisites. AWS recommends at least two years of experience designing and implementing AWS solutions. Candidates should be comfortable advising on architecture across multiple applications and projects in complex organizations, including cloud-native, serverless, multi-account and AI-integrated environments. These are recommendations, not formal eligibility requirements.',
    prepSteps: [
      'Study the official SAP-C03 exam guide and five domains.',
      'Complete the free AWS Official Practice Question Set (20 questions).',
      'Follow the official SAP-C03 Exam Prep Plan and its domain reviews, exercises and labs.',
      'Supplement knowledge through the AWS Solutions Architect Advanced Learning Plan where appropriate.',
      'Compare SAP-C02 and SAP-C03 requirements, focusing on the new objectives.',
      'Use verified current courses and scenario-based practice exams.',
      'Maintain an error log organized by domain and review explanations against AWS documentation.',
    ],
    examTips: [
      'Compare Amazon Bedrock and Amazon SageMaker AI architecture choices, and connect generative AI integration, AgentCore, RAG and responsible AI to business constraints.',
      'Apply model invocation logging, traceability, observability, Amazon Bedrock Evaluations and AI-output validation to production designs.',
      'Design security across IAM, resource-based policies, SCPs and RCPs, KMS encryption including post-quantum ML-DSA and ML-KEM concepts, and data residency.',
      'Evaluate cost, performance, latency, resilience and security together, including Savings Plans, Graviton, caching, inference cost and RTO/RPO trade-offs.',
      'Compare architectural alternatives against business requirements and explicit constraints, and do not assume every in-scope AWS service will appear on the exam.',
    ],
    domainDetails: {
      'Architecture Design and Implementation Built for the Cloud': {
        explanation:
          'Designing cloud-native, hybrid, multi-tenant and AI-integrated architectures, and selecting services that satisfy business and technical constraints.',
        topics: [
          'Event-driven and serverless architectures; stateful and stateless application patterns.',
          'Containers, ECS, EKS, ECR, service mesh and enterprise application integration.',
          'Multi-tenant isolation; hybrid networking, IPv6 and multi-Region connectivity.',
          'Amazon Bedrock, AgentCore, retrieval-augmented generation (RAG) and foundation-model integration.',
          'Lakehouse architecture, data sharing and Step Functions workflow orchestration.',
        ],
      },
      'Security, Compliance, and Governance': {
        explanation:
          'Designing identity, network, data protection, governance and responsible AI controls across accounts and generative AI workloads.',
        topics: [
          'IAM federation, OIDC, SAML, IAM Identity Center, IAM Roles Anywhere and workload identity.',
          'AWS Organizations, SCPs, RCPs, data perimeters and cross-account governance.',
          'KMS, CloudHSM, encryption and post-quantum cryptography including ML-DSA and ML-KEM.',
          'Centralized logging and security monitoring; regulatory compliance and data residency.',
          'Responsible AI, Amazon Bedrock Guardrails and AgentCore Identity.',
        ],
      },
      'Cost-Optimized Architecture Design': {
        explanation:
          'Balancing cost with performance and resilience through pricing models, efficient resource use, data movement and AI inference economics.',
        topics: [
          'Savings Plans, Reserved Instances, Spot, Graviton, rightsizing and Compute Optimizer.',
          'Amazon Bedrock and SageMaker AI inference-cost optimization; caching, batching and request efficiency.',
          'Cross-Region data transfer, S3 lifecycle policies and database cost optimization.',
          'Cost allocation, chargeback and showback.',
          'Monitoring and logging costs.',
        ],
      },
      'Resilience, Migration, and Business Continuity': {
        explanation:
          'Planning migration and recovery strategies that meet explicit recovery objectives, testing, ransomware protection and multi-Region resilience needs.',
        topics: [
          'Migration discovery, AWS Transform, DMS, DataSync, rehosting, replatforming and refactoring.',
          'RTO and RPO design; backup and restore, pilot light, warm standby and active-active architectures.',
          'Multi-Region recovery and replication.',
          'AWS Backup, Resilience Hub and Fault Injection Service.',
          'Ransomware protection with Vault Lock; business continuity and disaster recovery testing.',
        ],
      },
      'Operational Excellence and Automation': {
        explanation:
          'Automating infrastructure, delivery, governance, observability and AI operations so workloads can be operated and improved reliably.',
        topics: [
          'CloudFormation, CDK, infrastructure as code, StackSets and multi-account deployments.',
          'CI/CD, DevSecOps, policy as code and governance automation.',
          'Artifact signing and vulnerability scanning.',
          'Amazon Bedrock Evaluations, AI-output validation and model invocation logging.',
          'Centralized observability with X-Ray and OpenTelemetry; AI workload monitoring, SLOs, automated remediation and runbooks.',
        ],
      },
    },
    optionalHandsOnNote:
      'Professional scenarios need more than a single sandbox account. Practise Organizations controls, hybrid networking, migration and disaster recovery, and note where shared sandboxes limit cross-account patterns.',
    nextStep:
      'SAA-C03 builds the associate architecture foundation; SCS-C03 and DOP-C02 deepen security and delivery specialization.',
  },
  {
    code: 'DOP-C02',
    heroSummary:
      'Professional certification for provisioning, operating and managing distributed AWS systems with secure, automated delivery and reliability practices.',
    bestFor:
      'DevOps engineers and operations professionals who automate delivery, configuration management, monitoring, incident response and compliance on AWS.',
    background:
      'At least two years of hands-on experience provisioning and operating AWS environments, plus scripting and automation familiarity, is recommended. These are recommendations, not formal eligibility requirements.',
    prepSteps: [
      'Read the current DOP-C02 exam guide and map the six domains and their weights.',
      'Complete the four-step AWS Exam Prep Plan and use its 140+ exam-style questions and 50 flashcards.',
      'Take the 20-question Official Practice Question Set.',
      'Study one comprehensive current DOP-C02 video course.',
      'Reinforce delivery and operations skills with the AWS SAM and Microservice Observability workshops and the DOP-C02 SimuLearn Domain 1 and Domain 4 activities.',
      'Complete the 75-question, 180-minute Official Practice Exam.',
      'Use one or two independent third-party practice banks for additional gap checks; treat shorter 65-question sets as supplementary only.',
      'Review every missed answer against the current official exam guide and AWS documentation.',
    ],
    examTips: [
      'Cover SDLC automation, configuration management and IaC, resilient solutions, monitoring and logging, incident and event response, and security and compliance together.',
      'Know how CodePipeline, CodeBuild, CodeDeploy, CloudFormation, Systems Manager, CloudWatch, CloudTrail, Config, IAM and KMS support delivery controls.',
      'Practise diagnosing deployment failure, rollback, monitoring and automated remediation paths in multi-environment scenarios.',
      'Check practice-test format against the real exam: 75 questions in 180 minutes; a 65-question, 130-minute bank is shorter and supplementary only.',
      'Apply the AWS Well-Architected Framework and Operational Excellence Pillar to CI/CD, operations as code and continuous improvement scenarios.',
    ],
    optionalHandsOnNote:
      'Use the AWS SAM and Microservice Observability workshops and the DOP-C02 SimuLearn Domain 1 and Domain 4 activities; workshops run in your AWS account, may incur charges and require cleanup.',
    showSharedHandsOnLinks: false,
    nextStep:
      'SAP-C03 extends architecture leadership; DVA-C03 and SOA-C03 build the associate development and operations foundations.',
  },
  {
    code: 'AIP-C01',
    heroSummary:
      'Professional certification for building, integrating, securing, testing and operating production generative AI solutions on AWS.',
    bestFor:
      'Generative AI developers and engineers who build production RAG, agent, foundation-model and integrated AI applications on AWS.',
    background:
      'AWS describes the target candidate as having at least two years of experience building production-grade applications on AWS or open-source technologies, general AI/ML or data-engineering experience, and at least one year of hands-on generative AI implementation experience. Recommended knowledge includes compute, storage, networking, IAM and security best practices, deployment and infrastructure as code, monitoring and observability, and cost optimization. These are recommendations, not formal eligibility requirements.',
    prepSteps: [
      'Study the official AIP-C01 exam guide and its five domains and task statements.',
      'Complete the free official practice question set to confirm question format and baseline gaps.',
      'Take the official pretest to identify weak domains.',
      'Complete the four-step official AIP-C01 Exam Prep Plan, including its domain reviews, assessments and labs.',
      'Strengthen practical knowledge of Bedrock, RAG, agents, security, optimization and evaluation.',
      'Use independently verified third-party courses and practice exams for additional coverage.',
      'Take the full official practice exam and review every mistake against the official guide and AWS documentation.',
    ],
    examTips: [
      'Connect foundation-model selection and evaluation to model quality, cost, latency, safety and provider trade-offs.',
      'Know embeddings, chunking, vector databases, RAG grounding, Amazon Bedrock Knowledge Bases and Prompt Management.',
      'Design agent workflows with Amazon Bedrock AgentCore, orchestration, tool integration and appropriate runtime permissions.',
      'Apply prompt-injection defenses, sensitive-data protection, Guardrails, IAM, KMS, private connectivity and responsible AI practices.',
      'Address inference cost, latency, throughput, caching, hallucination measurement, tracing, monitoring, CI/CD, event-driven integration, serverless, containers and IaC; official task statements and scope lists are references, not a guarantee that every in-scope service appears.',
    ],
    communityTakeaways: {
      '1ovzn53':
        'One commenter recommended the official guide, a paid video course, practice exams and optionally a Skill Builder plan with labs; they described generative AI content as fast-moving and practice realism as more important than volume. One thread is not consensus.',
    },
    optionalHandsOnNote:
      'Hands-on practice includes the free AWS microcredentials, the advanced learning plan labs and AIP-C01 SimuLearn Domain 1 and Domain 2 activities; some Skill Builder content requires a subscription.',
    showSharedHandsOnLinks: false,
    nextStep:
      'MLA-C02 and AIF-C01 cover associate and foundational AI skills; AIB-C01 covers AI business strategy and governance rather than implementation.',
  },
  {
    code: 'SCS-C03',
    heroSummary:
      'Specialty certification for designing and implementing security solutions across detection, incident response, identity, infrastructure, data protection and governance on AWS.',
    bestFor:
      'Security engineers and architects with associate-level AWS knowledge or deep hands-on experience who implement and operate AWS security controls.',
    background:
      'No formal prerequisite is recorded; the community guide recommends associate-level familiarity such as SAA or deep hands-on security experience before attempting this specialty exam.',
    prepSteps: [
      'Read the SCS-C03 guide and compare its domains with older SCS-C02 material, especially detection, incident response and generative AI security topics.',
      'Use official SCS-C03 exam-prep material or a verified current course, checking outlines because some providers renamed courses without re-recording.',
      'Build a security lab covering identity boundaries, encryption, detection and remediation, then practise scenario questions against AWS documentation.',
    ],
    examTips: [
      'Cover detection, incident response, infrastructure security, identity and access management, data protection, and security foundations and governance.',
      'Know how IAM policies, permission boundaries, KMS, GuardDuty, Security Hub, Inspector, Config, WAF and CloudTrail support layered controls.',
      'Treat generative AI security topics such as guardrails as current scope where the official guide includes them.',
      'Check whether a provider actually refreshed its course for SCS-C03; a changed title does not prove new domain coverage.',
      'Use recent AWS security announcements and documentation to fill gaps that older courses and notes miss.',
    ],
    communityTakeaways: {
      '1pahzk0':
        'Small thread with four comments at retrieval. One passing commenter said the change restructured domains and added generative AI security topics, so older material is partly reusable but study focus should shift; the author warns renamed courses may not be re-recorded.',
    },
    optionalHandsOnNote:
      'Use a hosted sandbox rather than an unprotected personal account. Practise IAM boundaries, KMS encryption, GuardDuty and Security Hub findings, Config remediation, WAF rules and CloudTrail detective controls.',
    nextStep:
      'SAP-C03 and ANS-C01 extend professional and networking depth; SAA-C03 provides the associate architecture foundation.',
  },
  {
    code: 'ANS-C01',
    heroSummary:
      'Retiring specialty certification for advanced AWS networking design, implementation, management, security and governance.',
    bestFor:
      'Network engineers and cloud architects with IP addressing, routing and BGP depth who design, implement and operate advanced AWS networks.',
    background:
      'No formal prerequisite is recorded; the community guide expects existing networking depth and AWS experience and advises against taking it as a first AWS certification.',
    prepSteps: [
      'Check that you can still book ANS-C01 before committing to a long plan, and read the current exam guide including its 2026 revisions.',
      'Use official ANS-C01 learning material or a verified current course, and read the core AWS networking whitepapers.',
      'Practise multi-VPC, Transit Gateway, Route 53, Direct Connect and Network Firewall scenarios, then review missed answers against AWS documentation.',
    ],
    examTips: [
      'Cover network design, implementation, management and operation, and security, compliance and governance.',
      'Know hybrid connectivity, Transit Gateway routing, VPC endpoints, Route 53 policies, Direct Connect and Network Firewall trade-offs.',
      'Read the guide in-scope service list and current revision notes; removed out-of-scope services are not automatically guaranteed exam topics.',
      'Verify appointment language and availability before planning, since the exam retires after 31 December 2026.',
      'Use the official guide to catch topics popular courses under-cover, such as hybrid connectivity and Transit Gateway integrations named in the guide.',
    ],
    lifecycleNotice:
      'Certifications earned before retirement remain active for the standard three-year period; AWS names no replacement certification.',
    versionChanges: {
      items: [
        'AWS published exam guide version 1.1 on 26 November 2026.',
        'The revision removed Amazon CloudSearch, AWS Data Pipeline, Amazon QLDB, AWS RoboMaker and Amazon Sumerian from the out-of-scope services list.',
        'No replacement domain weights were published; the in-scope services list and task statements still control.',
      ],
      evidenceIds: [
        'ans-c01-guide-revisions',
        'ans-c01-in-scope-services',
        'ans-c01-out-of-scope-services',
      ],
    },
    communityTakeaways: {
      '1iqaqck':
        'Author recommends one video course, AWS whitepapers and one practice provider; the thread header retirement date does not match AWS, and the verified lifecycle record on this page is authoritative.',
    },
    optionalHandsOnNote:
      'Use a hosted sandbox and watch billing. Practise multi-tier VPCs, NAT and endpoints, Transit Gateway route tables, Route 53 private zones, Direct Connect failover and Network Firewall policies; advanced hybrid scenarios may be hard to reproduce.',
    nextStep:
      'AWS names no replacement certification for ANS-C01. SCS-C03 and SAP-C03 are related security and architecture specialties, and SAA-C03 builds the associate foundation.',
  },
  {
    code: 'DVA-C02',
    heroSummary:
      'Retired DVA-C02 version of AWS Certified Developer - Associate, replaced by DVA-C03 after 30 November 2026.',
    lifecycleNotice:
      'Last day to take DVA-C02 was 30 November 2026; DVA-C03 is the current replacement for new candidates.',
    historicalContext: [
      'Last day to take DVA-C02 was 30 November 2026; DVA-C03 general availability began 1 December 2026.',
      'The historical DVA-C02 exam guide remains published by AWS Documentation and records the previous scope.',
      'DVA-C02-era courses and practice banks are outdated for DVA-C03 unless a provider confirms a current outline.',
      'The community guide was written for DVA-C02 and last edited in July 2025; it did not cover newer AI and CI/CD scope.',
    ],
    nextStep:
      'Use the current DVA-C03 page for booking and preparation; the historical DVA-C02 guide is linked above for scope comparison.',
  },
  {
    code: 'SAP-C02',
    heroSummary:
      'Retired SAP-C02 version of AWS Certified Solutions Architect - Professional, replaced by SAP-C03 after 16 November 2026.',
    lifecycleNotice:
      'Last day to take SAP-C02 was 16 November 2026; SAP-C03 is the current replacement for new candidates.',
    historicalContext: [
      'Last day to take SAP-C02 was 16 November 2026; SAP-C03 general availability began 17 November 2026.',
      'The historical SAP-C02 exam guide remains published and records the previous professional scope.',
      'SAP-C02-era courses and practice banks are outdated for SAP-C03 exam-specific preparation; architecture fundamentals may still help.',
      'The community guide was written for SAP-C02 and last edited April 2026; some course and link descriptions were inaccurate.',
    ],
    nextStep:
      'Use the current SAP-C03 page for booking and preparation; compare its domains with the historical guide above before reusing older material.',
  },
  {
    code: 'SOA-C02',
    heroSummary:
      'Retired SysOps Administrator - Associate version, renamed and replaced by CloudOps Engineer - Associate (SOA-C03) after 29 September 2025.',
    lifecycleNotice:
      'Last day to take SOA-C02 was 29 September 2025; the certification was renamed CloudOps Engineer - Associate with SOA-C03.',
    historicalContext: [
      'Last day to take SOA-C02 was 29 September 2025; SOA-C03 began on 30 September 2025 as the renamed CloudOps Engineer - Associate certification.',
      'The former SOA-C02 exam guide URL is no longer published, so no verified historical guide link is recorded.',
      'Successor-oriented courses and practice banks are outdated for this retired version even where they keep SysOps branding.',
      'The community thread covers the successor transition and warns that some providers renamed SysOps courses without refreshing content.',
    ],
    nextStep:
      'Use the current SOA-C03 CloudOps Engineer page for booking and preparation; confirm any older course outline against the current guide.',
  },
  {
    code: 'SCS-C02',
    heroSummary:
      'Retired SCS-C02 version of AWS Certified Security - Specialty, replaced by SCS-C03 after 1 December 2025.',
    lifecycleNotice:
      'Last day to take SCS-C02 was 1 December 2025; SCS-C03 is the current replacement for new candidates.',
    historicalContext: [
      'Last day to take SCS-C02 was 1 December 2025; SCS-C03 is current from 2 December 2025.',
      'The former SCS-C02 guide URL is no longer published, so no verified historical guide link is recorded.',
      'One commenter described the successor change as a domain restructuring with added generative AI and ML security topics, not a simple rename; that is community analysis.',
      'Security fundamentals carry over, but older exam-specific courses and question banks are outdated.',
    ],
    nextStep:
      'Use the current SCS-C03 page for booking and preparation, and check the current guide for generative AI and ML security scope.',
  },
  {
    code: 'MLA-C01',
    heroSummary:
      'Transitioning MLA-C01 version; English delivery ended 28 September 2026; final test day 13 January 2027.',
    lifecycleNotice:
      'English delivery ended 28 September 2026; Japanese, Korean and Simplified Chinese remain available through 13 January 2027, the last test day; MLA-C01 retires in all languages on 14 January 2027.',
    historicalContext: [
      'English delivery ended on 28 September 2026; Japanese, Korean and Simplified Chinese versions remain available through 13 January 2027, the last test day. MLA-C01 retires in all languages on 14 January 2027, the day the AWS blog of 1 September 2026 gives for MLA-C02 general availability; the certification page lists that date as TBD.',
      'The former MLA-C01 guide URL is no longer published, so no verified historical guide link is recorded.',
      'The MLA-C01 community guide was edited through October 2025 and predates MLA-C02 added foundation-model and generative AI scope.',
      'MLA-C01 courses and practice banks are outdated for MLA-C02 unless the provider confirms current coverage.',
    ],
    nextStep:
      'Use the current MLA-C02 page for the beta and general-availability path; MLA-C01 is a transitioning historical version.',
  },
  {
    code: 'MLS-C01',
    heroSummary:
      'Retired Machine Learning - Specialty certification; AWS points candidates to its AI/ML certification portfolio rather than a single replacement.',
    lifecycleNotice:
      'Last day to take MLS-C01 was 31 March 2026; AWS did not name a single replacement certification.',
    historicalContext: [
      'Last day to take MLS-C01 was 31 March 2026.',
      'The historical MLS-C01 exam guide remains published and records the previous specialty scope.',
      'AWS did not name one replacement certification and points candidates to its AI/ML portfolio.',
      'No r/AWSCertifications resource thread is recorded for MLS-C01, so no community experiences are shown.',
    ],
    nextStep:
      'Compare current AI/ML certifications such as AIF-C01, MLA-C02 and AIP-C01, or use the related certification cards below.',
  },
];

const profileIndex = new Map(CERTIFICATION_PROFILES.map((profile) => [profile.code, profile]));

export const getCertificationProfile = (code: string): CertificationProfile => {
  const profile = profileIndex.get(code.trim().toUpperCase());
  if (!profile) {
    throw new Error(
      `certification-content: no profile found for code "${code}". Add the record to src/data/certification-content.ts first.`
    );
  }
  return profile;
};

export const validateCertificationProfiles = (
  currentCodes: readonly string[],
  retiredCodes: readonly string[],
  domainNamesByCode: ReadonlyMap<string, readonly string[]>,
  errors: string[]
): void => {
  const seen = new Set<string>();
  const allCodes = new Set([...currentCodes, ...retiredCodes]);
  const currentSet = new Set(currentCodes);
  const retiredSet = new Set(retiredCodes);

  for (const profile of CERTIFICATION_PROFILES) {
    const label = `certification profile ${profile.code || '(empty code)'}`;
    if (seen.has(profile.code)) errors.push(`${label}: duplicate profile code`);
    seen.add(profile.code);
    if (!allCodes.has(profile.code)) errors.push(`${label}: unknown exam code`);
    if (!profile.heroSummary.trim()) errors.push(`${label}: empty heroSummary`);
    const words = profile.heroSummary.trim().split(/\s+/).filter(Boolean);
    if (words.length > 20) {
      errors.push(`${label}: heroSummary is ${words.length} words (max 20)`);
    }
    if (!profile.nextStep.trim()) errors.push(`${label}: empty nextStep`);

    if (currentSet.has(profile.code)) {
      if (!profile.bestFor?.trim()) errors.push(`${label}: missing bestFor`);
      if (!profile.background?.trim()) errors.push(`${label}: missing background`);
      if ((profile.prepSteps?.length ?? 0) < 3 || (profile.prepSteps?.length ?? 0) > 10) {
        errors.push(`${label}: prepSteps must have 3-10 items`);
      }
      if ((profile.examTips?.length ?? 0) < 3 || (profile.examTips?.length ?? 0) > 5) {
        errors.push(`${label}: examTips must have 3-5 items`);
      }
      for (const detailName of Object.keys(profile.domainDetails ?? {})) {
        if (!(domainNamesByCode.get(profile.code) ?? []).includes(detailName)) {
          errors.push(`${label}: domainDetails key "${detailName}" does not match exam domains`);
        }
      }
      for (const [domainName, detail] of Object.entries(profile.domainDetails ?? {})) {
        if (!detail.explanation.trim()) errors.push(`${label}: empty explanation for ${domainName}`);
        if (detail.topics.length < 3 || detail.topics.length > 5) {
          errors.push(`${label}: domain "${domainName}" must have 3-5 topics`);
        }
      }
      if (profile.versionChanges) {
        if (profile.versionChanges.items.length === 0 || profile.versionChanges.items.length > 3) {
          errors.push(`${label}: versionChanges must have 1-3 items`);
        }
        if (profile.versionChanges.evidenceIds.length === 0) {
          errors.push(`${label}: versionChanges needs evidenceIds`);
        }
      }
    }

    if (retiredSet.has(profile.code)) {
      if (!profile.historicalContext || profile.historicalContext.length === 0) {
        errors.push(`${label}: missing historicalContext`);
      }
      if (!profile.lifecycleNotice?.trim()) errors.push(`${label}: missing lifecycleNotice`);
    }
  }

  for (const code of allCodes) {
    if (!seen.has(code)) errors.push(`certification profile coverage: missing profile for ${code}`);
  }
};
