export const github = "https://github.com/gauravchauhan13";
export const email = "gauravchauhan2318@gmail.com";
export const profiles = {
  GitHub: github,
  LinkedIn: "https://www.linkedin.com/in/grv-chauhan/",
  LeetCode: "https://leetcode.com/u/gauravchauhan13/",
};
const host =
  process.env.VERCEL_ENV === "production"
    ? process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL
    : process.env.VERCEL_URL;
export const origin = new URL(
  process.env.SITE_URL || (host ? `https://${host}` : "http://localhost:3000"),
).origin;
export const demo = "https://roadguard-dashboard.onrender.com";
export const demoCopy = {
  heading: "Demo & results",
  report: "Read the test results",
  choose: "Choose a screenshot",
  expand: "Full size",
  dashboard: "Live dashboard",
  app: "Live app",
};
// Keep artwork and toolkit references stable when the résumé order changes.
const catalog = [
  {
    slug: "roadguard",
    demoUrl: demo,
    walkthrough: {
      result: "6 frames, 1 work order",
      context:
        "The first pothole appears in six frames. RoadGuard groups them into one repair request. The 450 defects and 18 critical work orders shown here are demo records. Model evaluation is covered separately below.",
      screens: [
        {
          label: "Overview",
          src: "/dashboard.webp",
          alt: "RoadGuard dashboard showing 450 unique defects, 309 potholes and 18 critical work orders.",
          caption:
            "The dashboard ranks repairs by priority across inspection sessions.",
        },
        {
          label: "Work orders",
          src: "/roadguard-orders.webp",
          alt: "Work order RG-EVENT-000028 with six observations, a severity score of 90 and pending status.",
          caption:
            "The first row keeps the six observations together. Its location is marked as ungeotagged.",
        },
      ],
    },
    priority: 1,
    name: "RoadGuard AI",
    repo: "RoadGuard-Project23",
    color: "#92b2fe",
    field: "Computer vision",
    stack: "C++20 · Python · YOLO · ONNX Runtime · FastAPI · SQLite",
    summary:
      "Turns repeated dashcam detections of a pothole into a single work order on a map.",
    intro:
      "A driver passes one pothole. A camera sees it in frame after frame. How do you turn all those detections into one useful maintenance record?",
    flow: [
      "Video + GPS",
      "E08 routing",
      "Crop analysis",
      "Tracking",
      "Work orders",
    ],
    notes: [
      [
        "Two views of the road",
        "The E08 router compares confidence in the pothole class from two detectors. YOLOv8n works at 640 pixels and YOLO11n examines a 960-pixel view. The margin between scores determines which set of detections continues through the pipeline.",
      ],
      [
        "What counts as damage?",
        "A shadow can look like a crack. GoogLeNet reviews cropped regions, then a U-Net with a ResNet-18 encoder estimates how much of a crack region is affected. The C++ engine runs exported models through ONNX Runtime.",
      ],
      [
        "Keeping related images together",
        "The RDD2022 India audit found 7,706 annotated images and 8,203 raw boxes across ten label strings. The four-class conversion kept 7,145 images and excluded 561 containing only other labels. For classifier training, crops sharing a source image stay in one partition to prevent leakage.",
      ],
      [
        "One defect, one location",
        "Overlap and containment checks consolidate boxes within a frame. Tracking associates detections over time. The project README reports up to 70% fewer redundant secondary inferences with tracking. This is an upper bound for repeated work, not a measured speedup for the whole system.",
      ],
      [
        "From coordinates to repairs",
        "GPS readings are interpolated at frame timestamps. Without coordinates, inspection can continue visually. The local dashboard pairs FastAPI with SQLite so a reviewer can move between map locations, severity rankings and work orders.",
      ],
      [
        "Where the evidence stops",
        "The release check recorded no false alarms on seven clean-road samples. Seven scenes leave plenty of room for surprises in rain, glare or unfamiliar pavement. I’d expand that set and report results separately by lighting and road surface.",
      ],
    ],
    evidence: "docs/PHASE8A_DATA_QUALITY_REPORT.md",
  },
  {
    slug: "fraudpulse",
    priority: 5,
    name: "FraudPulse",
    repo: "FraudPulse",
    color: "#ff805c",
    field: "Event processing",
    stack: "Python · Redpanda · ClickHouse · FastAPI · Docker",
    summary:
      "Compares fraud rules and Isolation Forest on the same stream of synthetic payments.",
    intro:
      "A sudden burst of payments is easy to describe as a rule. A change in one customer’s routine is harder. I wanted to see where those signals disagree.",
    flow: ["Generator", "FastAPI", "Rules + ML", "Evaluator", "Streamlit"],
    notes: [
      [
        "A fair comparison",
        "Synthetic customer profiles produce labeled transactions with injected scenarios such as account takeovers and rapid transfers. Both detectors receive the same object, so event ordering and labels are comparable.",
      ],
      [
        "Two paths through the system",
        "An Isolation Forest scores behavioral outliers. A deterministic evaluator maintains recent activity windows and mirrors the analytical SQL rules. ClickHouse stores events and rule alerts.",
      ],
      [
        "What happens if the broker stalls?",
        "The API publishes events to Redpanda through a Kafka-compatible interface and dispatches directly to both evaluators. The demo can keep running in process during broker outages. That fallback limits what the benchmark says about distributed delivery.",
      ],
      [
        "Reading the benchmark",
        "F1 summarizes the balance of precision and recall. The 95th and 99th latency percentiles expose slow decisions that a mean can hide. All comparisons use generated events, so real banking traffic would need a separate evaluation.",
      ],
    ],
    evidence: "benchmark/metrics.py",
  },
  {
    slug: "kavach",
    priority: 7,
    name: "K.A.V.A.C.H AI",
    repo: "SIH",
    color: "#d3cbab",
    field: "Industrial safety",
    stack: "Python · FAISS · FastAPI · React",
    summary:
      "Our hackathon team built a search tool that links safety incidents to similar OSHA reports. This repository is my fork.",
    intro:
      "Has this happened before? Our Smart India Hackathon team built a way to trace a new incident narrative back to similar OSHA reports.",
    flow: ["OSHA text", "Risk score", "FAISS search", "Citations", "Review"],
    notes: [
      [
        "Team context",
        "The Last Commit developed this safety intelligence prototype for Smart India Hackathon 2026. The linked repository is my fork. This walkthrough describes the team’s system.",
      ],
      [
        "Estimating risk",
        "The offline build combines logistic regression on text features with XGBoost on structured fields. It calibrates the combined score for serious injury or fatality risk and shows contributing factors for review.",
      ],
      [
        "Retrieving the evidence",
        "TF-IDF and truncated SVD encode the narratives into 384 dimensions. FAISS searches normalized vectors for similar reports. The FastAPI service exposes the results to a React dashboard.",
      ],
      [
        "When the Copilot has no source",
        "The Safety Copilot checks for a supporting report ID and marks unsupported answers as ungrounded. Similar wording alone cannot establish causation. Organization fields and the demonstration timeline are synthetic.",
      ],
    ],
    evidence: "docs/DEVIATIONS.md",
  },
  {
    slug: "motor",
    walkthrough: {
      result: "16 taps in 8 seconds",
      context:
        "In this synthetic example, the average time between openings was 500 ms. The spiral stayed an average of 4.59 pixels from the guide on a 500-pixel canvas. These are simulated movement measurements, separate from the offline study below.",
      screens: [
        {
          label: "Tapping",
          src: "/neurotrace-tapping.webp",
          alt: "Simulated hand landmarks beside the thumb–index distance trace during an eight-second recording.",
          caption:
            "The camera-free demo plots finger openings as the simulated hand moves.",
        },
        {
          label: "Review",
          src: "/neurotrace-review.webp",
          alt: "Completed tapping signal and spiral tracing shown side by side for review.",
          caption:
            "Both recordings can be replayed before generating the report.",
        },
        {
          label: "Report",
          src: "/neurotrace-report.webp",
          alt: "Synthetic NeuroTrace report showing tap timing and spiral deviation with a notice about the limits of the assessment.",
          caption:
            "The report describes movement. It cannot confirm or rule out Parkinson’s disease.",
        },
      ],
    },
    priority: 3,
    name: "NeuroTrace",
    repo: "PD-detector",
    color: "#b4ce89",
    field: "Applied research",
    stack: "MediaPipe · PyTorch · scikit-learn · FastAPI",
    summary:
      "Testing what finger taps and spirals can tell us about Parkinson’s.",
    intro:
      "A spiral classifier ranked cases more accurately when the guide blinked, yet it missed twice as many controls. I built NeuroTrace to examine what changes when a recording protocol changes.",
    flow: ["Tap", "Draw", "Analyze", "Report"],
    notes: [
      [
        "Two tasks, one movement report",
        "The browser tracks thumb–index distance relative to palm length, then records a spiral or wave. It checks visibility and drawing coverage before reporting rhythm, pauses and tracing error. It never returns a diagnosis.",
      ],
      [
        "Testing the shared model",
        "I compared 27 configurations on separate cohorts of 230 bilateral tapping groups and 75 spiral files. Shuffling the other task’s training labels matched or beat the shared model in 20 of 39 tapping runs and all 39 spiral runs. I couldn’t attribute the gains to disease-specific transfer.",
      ],
      [
        "What the baseline revealed",
        "Age and recorded gender achieved 0.756 AUROC for self-reported status. Adding motor features yielded 0.720. The paired interval included zero, so the data didn’t establish added predictive value.",
      ],
      [
        "A guide change exposed a weakness",
        "On 68 matched spiral files, the pressure-free model correctly rejected 10 of 15 controls with a steady guide and 5 with a blinking guide. The threshold stayed fixed. My IEEE-format manuscript reports these results and the limits of using separate cohorts.",
      ],
    ],
    demoUrl: "https://neurotrace-jet.vercel.app/",
    evidence: "research/NeuroTrace-IEEE-Paper.pdf",
  },
  {
    slug: "image-detector",
    priority: 8,
    name: "AI Image Detector",
    repo: "AI-image-detector",
    color: "#ffbdcd",
    field: "Image classification",
    stack: "PyTorch · EfficientNet-B0 · Gradio",
    summary: "Taking an image classifier from notebook to browser.",
    intro:
      "What happens between uploading a photo and seeing two scores? This experiment follows a binary image classifier all the way to a small web interface.",
    flow: ["Upload", "RGB", "EfficientNet", "Sigmoid", "Gradio"],
    notes: [
      [
        "Training and serving",
        "The repository separates a training notebook from a Gradio application. The application reconstructs the EfficientNet-B0 classifier and loads the saved model weights before accepting an upload.",
      ],
      [
        "One output, two labels",
        "The inference path converts inputs to RGB, applies the evaluation transform and runs the model with gradients disabled. A sigmoid maps the output to a score. The second label gets its complement.",
      ],
      [
        "Testing the boundary",
        "A confident prediction cannot establish provenance. A useful next experiment would compare the same images before and after compression and hold out entire generator families to measure generalization.",
      ],
    ],
    evidence: "ai_image_detector_deploy/app.py",
  },
  {
    slug: "calix",
    priority: 6,
    name: "Calix",
    repo: "calix",
    color: "#bcb0ed",
    field: "Android engineering",
    stack: "Kotlin · Jetpack Compose · Android",
    summary:
      "During my research internship, I built an offline Android app and tested it on emulators and physical devices.",
    intro:
      "What should still work when a phone loses its connection? During my research internship, I worked on Calix, an Android project that put offline use and privacy at the center of that question.",
    flow: [
      "Offline use",
      "Interface design",
      "Emulator checks",
      "Device testing",
    ],
    notes: [
      [
        "Start with the device",
        "I treated a phone without a connection as an ordinary use case. That meant thinking through which actions someone could finish locally and where the interface needed to make the limits of offline use clear.",
      ],
      [
        "Keep the screen understandable",
        "I used Kotlin and Jetpack Compose for the Android interface. A useful design question was whether someone could tell what had happened after an action, even if the phone stayed offline.",
      ],
      [
        "Check the installed app",
        "I built an installable APK and ran functional and regression checks on emulators and physical devices. The emulator made it easier to repeat a sequence. On a phone, I could try the same sequence with the actual keyboard, screen and touch controls.",
      ],
      [
        "What I took away",
        "The most useful test case starts with a change in circumstances. I’d ask what someone expects to see if they complete an action offline, leave the app and return later. That question connects interface design, privacy and reliability.",
      ],
    ],
    evidence: null,
  },
  {
    slug: "spendly",
    priority: 9,
    name: "Spendly",
    repo: "Spendly-Finance-tracking-app",
    color: "#f6c45b",
    field: "Personal finance",
    stack: "React · JavaScript · Chart.js · date-fns",
    summary: "Tracing everyday expenses through budgets and monthly reports.",
    intro:
      "A spending total tells you how much left your account. To understand where it went, you need a category, a time window and a way to compare the two. I built Spendly around those questions.",
    flow: ["Record", "Categorize", "Filter by date", "Compare", "Visualize"],
    notes: [
      [
        "Capturing an expense",
        "The expense form requires an amount, category and description. It converts the amount to a number before passing the entry to the shared React context. The category is what makes a later comparison possible.",
      ],
      [
        "Defining a month",
        "The reporting component offers the current month and three- or six-month windows. It uses date-fns to start at the first day of the earliest month and end at the close of the current month. A three-month view in March begins on January 1, even in a leap year.",
      ],
      [
        "Following the money",
        "After filtering by date, the report groups expense entries by category and sums their amounts. Chart.js turns those totals into a breakdown. The budget overview answers a different question by comparing the sum for one category with its assigned limit.",
      ],
      [
        "A boundary worth testing",
        "The budget overview sums the transactions it receives, while the report applies its own date range. If the two views receive different time windows, both can calculate correctly and still disagree. My next step would be to share one date filter and test it with entries on either side of midnight at month-end.",
      ],
    ],
    evidence: "src/components/Reports.js",
  },
  {
    slug: "researchforge",
    walkthrough: {
      result: "10 of 10 assignments preserved",
      context:
        "The published test verified that six training images, two validation images and two test images kept their assignments. A separate file check caught a deliberate mismatch. The run used synthetic data and trained no model.",
      screens: [
        {
          label: "New project",
          width: 526,
          height: 641,
          src: "/researchforge-project.webp",
          alt: "ResearchForge new-project form with RoadGuard example text and optional latency and model size limits.",
          caption:
            "After sign-in, the form pairs a research goal with a target device. The example sets a goal of under 50 ms per image.",
        },
        {
          label: "Test report",
          src: "/researchforge-tests.webp",
          alt: "GitHub test report table documenting the fixed split import and file integrity checks.",
          caption:
            "Published on GitHub on 25 December 2026. The fixed assignments and artifact integrity rows document both checks.",
        },
      ],
    },
    priority: 4,
    name: "ResearchForge",
    repo: "ResearchForge",
    color: "#8ae1ba",
    field: "ML reproducibility",
    stack: "Python · FastAPI · Next.js · PostgreSQL · SQLite · MCP · Gemini",
    summary:
      "Traces a reported model score back to the dataset split, code version and supporting papers.",
    intro:
      "Two runs share a dataset name, but did they use the same test images? I built ResearchForge to keep the evidence behind a comparison in one place.",
    flow: [
      "Cite papers",
      "Freeze split",
      "Register run",
      "Import result",
      "Verify files",
    ],
    notes: [
      [
        "Check the source",
        "A researcher sets a goal, a target device and optional limits on latency and model size. Read-only MCP tools retrieve PDF pages. ResearchForge checks each quotation from Gemini against its source and links it to the filename and page.",
      ],
      [
        "Keep the test set fixed",
        "A ZIP can keep its name after someone edits a label. I fingerprint the archive, labels and partitions separately. Automatic splits keep exact image copies together. For related scenes, researchers can import assignments they grouped in advance.",
      ],
      [
        "Bring the result back",
        "Researchers export the split and experiment settings, then train on their own infrastructure. The registry checks the returning result against the experiment ID, dataset hash, split, task and code version. A new revision preserves the earlier record.",
      ],
      [
        "What a reviewer can verify",
        "The live test used synthetic data. I checked a mismatched file and a matching one, then exported both attempts. The offline validator checked the bundle’s internal consistency. Proving that the reported score is reproducible still requires an independent run.",
      ],
    ],
    demoUrl: "https://researchforge-kappa.vercel.app/",
    evidence: "docs/live-test-report.md",
  },
  {
    slug: "mail-sentinel",
    priority: 2,
    name: "Mail Sentinel",
    repo: "mail-sentinel",
    color: "#8bdac6",
    field: "AI applications",
    stack: "Python · FastAPI · Next.js · Gemini · MCP · Redis · PostgreSQL",
    summary:
      "Turns a meeting request into an editable reply that waits for human review.",
    intro:
      "An email asks for a meeting. The assistant can look up a time and suggest a reply. Who gets to send it?",
    flow: ["Gmail", "Screening", "Gemini", "Draft", "Human review"],
    notes: [
      [
        "Where the assistant stops",
        "I gave the Model Context Protocol (MCP) server eight tools. Six read or analyze mail and proposals. Two put a reply or calendar event in a review queue. There is no MCP tool for approving or executing the request.",
      ],
      [
        "Treating mail as untrusted input",
        "An email can contain instructions aimed at the model. The backend cleans HTML, checks for suspicious patterns and separates the message from the task instructions. It validates the returned fields and withholds suggested replies for flagged messages.",
      ],
      [
        "One mailbox per Google identity",
        "I bind each web session to a verified Google identity. Users can replace or remove their encrypted Gemini key. Background jobs look up the key for the mailbox that owns the message.",
      ],
      [
        "Testing the boundary",
        "I simulated two users and checked whether the second could open the first user's mail or replay its jobs. I also tested what happens after a key is removed. Google sign-in mode keeps Gmail and Calendar read-only, even after approval.",
      ],
    ],
    evidence: "MCP.md",
  },
];
export const projects = catalog
  .map((project, scene) => ({ ...project, scene }))
  .sort((a, b) => a.priority - b.priority);

export const jobs = [
  [
    "Sep – Nov 2026",
    "Research Intern",
    "IRDE, DRDO · Dehradun",
    "I developed Calix, a privacy-focused Android app that needed to work without a network connection.",
  ],
  [
    "Jun – Jul 2026",
    "Software Development Intern",
    "Industrial Training Institute · Chamba",
    "I built an email classifier to screen incoming messages for spam in real time.",
  ],
];
export const credentials = [
  "Oracle Cloud Infrastructure 2025 Generative AI Professional",
  "Oracle Cloud Infrastructure AI Foundations Associate",
  "AI & Machine Learning · E&ICT Academy, IIT Roorkee",
  "LeetCode 100 Days Badge · 2026",
];
export const studies = {
  "mail-sentinel": {
    role: "I built the inbox, Google sign-in, background jobs and a human-in-the-loop MCP server.",
    result:
      "The assistant can propose a reply or event. Only the reviewer can approve it, and the MCP tools cannot send it.",
    lesson:
      "The local test suite covers 86 backend and 9 frontend cases, including two simulated users with separate credentials.",
  },
  roadguard: {
    role: "I connected YOLO detectors, frame tracking and GPS data to a live inspection dashboard.",
    result:
      "I audited 7,706 annotated images and 8,203 raw boxes. Seven clean test scenes produced zero false alarms.",
    lesson:
      "Count unique repairs alongside detections. A detector can be right in every frame and still produce a misleading queue.",
  },
  fraudpulse: {
    role: "I built the transaction generator, event pipeline and dashboard that shows where the detectors disagree.",
    result:
      "The benchmark shows precision, recall and F1 alongside median, p95 and p99 decision latency for each detector.",
    lesson:
      "A fair comparison starts with the same event and the same clock. The evaluator measures from event generation to decision. A production deployment would need its own traffic and latency study.",
  },
  kavach: {
    role: "I worked with The Last Commit at Smart India Hackathon 2026. The linked repository is my fork.",
    result:
      "The team implemented a citation check that flags answers without a supporting report ID.",
    lesson:
      "A similarity score is useful only if the reviewer can open the precedent and check what made it relevant.",
  },
  motor: {
    role: "I built the browser assessment and evaluated offline motor models with grouped cross-validation.",
    result:
      "The shared spiral model’s balanced accuracy fell from 79.6% to 66.7% when the guide changed.",
    lesson:
      "A model can rank cases well and still miss controls at a fixed threshold. I kept the browser report focused on movement measurements.",
  },
  "image-detector": {
    role: "I connected a training notebook to a Gradio interface for image classification.",
    result:
      "The interface returns two complementary scores for a single image.",
    lesson:
      "Scores alone cannot establish where an image came from. Evaluation needs images outside the training distribution.",
  },
  calix: {
    role: "As a research intern, I worked on offline Android behavior and device testing.",
    result: "I tested an installable APK on emulators and physical devices.",
    lesson:
      "An emulator makes repeated checks easy. Device-specific touch and keyboard behavior still needs hands-on testing.",
  },
  spendly: {
    role: "I built the React expense form and budget and reporting views.",
    result:
      "Reports support the current month and three- and six-month windows.",
    lesson:
      "When totals disagree, check the filter boundaries before looking at how the chart is drawn.",
  },
  researchforge: {
    role: "I built the research workspace, dataset checks, experiment registry and offline evidence validator.",
    result:
      "A synthetic test preserved all 10 image assignments through export and caught a deliberately mismatched file.",
    lesson:
      "A reviewer can spot a changed file before spending time repeating an experiment.",
  },
};
export type Slug = keyof typeof studies;

import type icons from "./icons.json";
export type Skill = [keyof typeof icons, string, number[]];
export const groups: [string, Skill[]][] = [
  [
    "AI & machine learning",
    [
      ["pytorch", "PyTorch", [4]],
      ["opencv", "OpenCV", [3]],
      ["onnx", "ONNX", [0]],
    ],
  ],
  [
    "Programming languages",
    [
      ["python", "Python", [0, 1, 2, 3, 4, 7, 8]],
      ["cplusplus", "C++", [0]],
      ["kotlin", "Kotlin", [5]],
      ["javascript", "JavaScript", [6, 7]],
    ],
  ],
  [
    "Backend development",
    [
      ["fastapi", "FastAPI", [0, 1, 2, 7, 8]],
      ["gradio", "Gradio", [4]],
    ],
  ],
  ["Frontend development", [["react", "React", [2, 6, 8]]]],
  [
    "Databases",
    [
      ["sqlite", "SQLite", [0, 2, 7, 8]],
      ["clickhouse", "ClickHouse", [1]],
    ],
  ],
  [
    "Tools & infrastructure",
    [
      ["docker", "Docker", [1, 7, 8]],
      ["render", "Render", [0]],
    ],
  ],
];

export const captions = [
  "Three observations of the same pothole converge on one maintenance marker.",
  "Each synthetic payment reaches both detectors. Orange marks a suspicious example.",
  "A report query finds nearby incident narratives in a vector index and brings the closest matches forward.",
  "Two fingertip landmarks move together and apart. The graph traces the changing distance during repeated taps.",
  "A landscape passes through the classifier. Two bars show complementary example scores for AI-generated and real images.",
  "A phone loses its connection. A tap still receives local feedback in this illustrative offline interaction.",
  "Three example expenses become color-coded slices of a monthly spending chart.",
  "Ten sample images keep their original assignments across export and reimport. Six go to training, two to validation and two to testing.",
  "An incoming email becomes a draft and waits for a reviewer.",
];

export const sceneNames = [
  "Tracking",
  "Synthetic events",
  "Report search",
  "Tap rhythm",
  "Image classification",
  "Offline interaction",
  "Monthly spending",
  "Frozen split",
  "Reply review",
];
export const diagramLabels = {
  mail: ["Inbox", "Draft", "Review"],
  researchforge: ["Original", "Imported", "Train", "Validation", "Test"],
  motor: ["Fingertips", "Separation"],
  detector: ["Image", "AI-generated", "Real"],
  calix: ["Offline", "Tap"],
  spendly: ["Expenses", "By category", "Food", "Travel", "Books"],
};

export const highlights = [
  [
    "I built the Android interface in Kotlin with Jetpack Compose and packaged the app as an installable APK.",
    "I tested offline workflows on Android emulators and physical devices, checking that the app remained usable without a connection.",
  ],
  [
    "I cleaned email text and turned each message into features a supervised model could use.",
    "I trained the classifier and evaluated its predictions against labelled messages.",
  ],
];

export const bio = {
  heroSubtitle: "Student at UPES, Dehradun",
  title: "AI/ML Engineer & Software Developer",
  intro:
    "I build computer vision systems and tools that help researchers compare machine learning experiments.",
  internship: "Former Research Intern at IRDE, DRDO",
  location: "Dehradun, India",
  heading: "A little about",
  emphasis: "me.",
  about:
    "Hi, I’m Gaurav. I’m studying computer science and engineering at UPES in Dehradun, specialising in artificial intelligence and machine learning.",
  journey:
    "I like finding out how things work by trying to build them. In computer vision, I’ll start by asking how a model picks out a detail in a picture. Before long, I’m thinking about what the person reviewing that picture needs to see.",
  experience:
    "At the Industrial Training Institute in Chamba, I built an email spam classifier. Later, as a research intern at IRDE, DRDO, I worked on a privacy-focused Android app. I tested which tasks still worked when the phone was offline.",
  approach:
    "I enjoy tracking down the reason for a surprising result. When two models disagree, I start by checking whether they saw the same data. These days I’m exploring computer vision and building tools that make experiments easier to repeat.",
  invitation:
    "Working on an applied AI project or looking for a research collaborator? I’d love to hear from you.",
  interest: "Ask me how I compare two models.",
  methodTitle: "How I work",
  method:
    "Before I compare results, I decide what should stay the same. In FraudPulse, both detectors see the same synthetic payments. In RoadGuard, I keep crops of the same photo together so the model can’t train on one part and get tested on another.",
  explore: "Explore My Work",
  talk: "Let’s Talk",
  cardLabel: "GC / Student ID",
  scan: "Scan for my portfolio",
  save: "Save Contact",
  degree: "B.Tech in Computer Science & Engineering",
  specialisation: "Artificial Intelligence and Machine Learning",
  university: "UPES, Dehradun",
  seo: "Gaurav Chauhan | AI/ML Engineer & Software Developer",
  description:
    "Explore Gaurav Chauhan’s work in computer vision, applied machine learning and Android development. UPES undergraduate and former research intern at IRDE, DRDO.",
};

export const portraitSet =
  "/portrait-640.avif 640w, /portrait-880.avif 880w, /portrait-1302.avif 1302w";
export const portraitSizes =
  "(max-width:700px) 54vw, (max-width:1050px) 45vw, min(41vw, 736px)";

export const toolkitHints = {
  select: "Choose a tool to see where I used it.",
  throw: "Flick a ball to throw it. Tap one to see related work.",
};

export const galleryCopy = {
  empty: "No projects match your search.",
  hint: "Try a project name, a tool like Python, or a topic like computer vision.",
  role: "My role",
  team: "Team project",
  result: "Outcome",
};

// Public résumé copy, keyed independently of the gallery's display positions.
export const resume = {
  portfolio: "https://gaurav-portfolio-vert-eight.vercel.app",
  education: [
    [
      "University of Petroleum and Energy Studies (UPES), Dehradun",
      "2024–Present",
      "B.Tech in Computer Science & Engineering · CGPA 7.6/10",
    ],
    [
      "Carmel School, Chamba",
      "2020–2023",
      "Intermediate 74% (2022–2023) · Secondary 88% (2020–2021)",
    ],
  ],
  experience: [
    [
      "Developed Calix, a privacy-focused Android app using Kotlin and Jetpack Compose. Built an installable APK and tested offline workflows on emulators and physical devices.",
    ],
    [
      "Built an email spam classifier for real-time screening. Prepared messages, extracted features, trained a supervised model and evaluated its predictions.",
    ],
  ],
  projects: {
    roadguard: [
      "Combined YOLOv8 and YOLO11 detection, GoogLeNet classification and U-Net segmentation to assess road damage. Audited 7,706 annotated images and 8,203 raw boxes from RDD2022 India.",
      "Tracked defects across video frames and synchronized GPS data to consolidate repeat detections into mapped work orders on a FastAPI dashboard.",
    ],
    fraudpulse: [
      "Streamed synthetic payments through fraud rules and an Isolation Forest to compare how each detector handled account takeovers and unusual transaction bursts.",
      "Built a dashboard to compare precision, recall, F1 and p95/p99 decision latency on identical transactions.",
    ],
    researchforge: [
      "Built a workspace for searching PDFs, checking Gemini citations and linking experiment results to versioned datasets, fixed splits and code revisions.",
      "Verified all 10 image assignments in a synthetic split export and detected a file mismatch using SHA-256. Packaged the verification history for offline review.",
    ],
  },
  skills: [
    ["Languages", "Python, C++, Kotlin, JavaScript, TypeScript, C"],
    [
      "AI & ML",
      "PyTorch, scikit-learn, OpenCV, YOLO, ONNX Runtime, computer vision, NLP, FAISS",
    ],
    [
      "Web & APIs",
      "FastAPI, Node.js, Express.js, REST APIs, Kafka/Redpanda, React, Next.js, HTML, CSS, Tailwind CSS",
    ],
    [
      "Android & data",
      "Android SDK, Jetpack Compose, WorkManager, Android IME, MVVM, Clean Architecture, MongoDB, PostgreSQL, SQLite, Room, SQLCipher",
    ],
    [
      "Cloud & tools",
      "Docker, Oracle Cloud Infrastructure (OCI), Git, GitHub, Gradle",
    ],
  ],
  distinctions: [
    "Oracle Certified · OCI 2025 Generative AI Professional and OCI AI Foundations Associate",
    "AI & Machine Learning · E&ICT Academy, IIT Roorkee",
    "LeetCode · 168+ problems solved, 100 Days Badge (2026), 51-day max streak",
  ],
};

export const coverName = "Gaurav Chauhan";
export const jobTools = [
  "Kotlin · Jetpack Compose",
  "Supervised learning · Text classification",
];
export const education = {
  location: "Dehradun · 2024 – present",
  course:
    "B.Tech in Computer Science & Engineering, Artificial Intelligence & Machine Learning",
  preview: "Credential summary",
};
export const lab = {
  title: "The Lab",
  prompt: "Would you flag this payment?",
  description:
    "Try a simplified FraudPulse rule. A payment of ₹10,000 or more, or four payments in a minute, triggers a review.",
  notice:
    "Simulation with invented thresholds and synthetic payments. No model runs here.",
  amount: "Payment amount",
  count: "Payments this minute",
  reasons: [
    "Within both limits",
    "Large payment",
    "Rapid payments",
    "Large and rapid payments",
  ],
  alerts: ["Pass", "Review"],
  payments: [
    ["Groceries", 850, 1],
    ["Electronics", 18500, 1],
    ["Gift cards", 2400, 5],
  ] as const,
};
export const reports = [
  "Pump · Seal leak",
  "Conveyor · Belt jam",
  "Valve · Pressure loss",
];
export const previews = {
  road: "Dashcam illustration",
  map: "Repair map",
  trace: "Follow the route",
  change: "Change sample",
  incident: "Filter sample incidents",
  empty: "No matching incidents",
  split: "Change one assignment",
  restore: "Restore split",
  match: "10 / 10 unchanged",
  mismatch: "9 / 10 unchanged",
  images: ["Landscape", "Night sky"],
  detector: "Preset scores only",
  sample: "Illustrative preview",
  archive: "Project archive",
};
