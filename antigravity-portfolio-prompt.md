# Antigravity Prompt — Kaustubh Gangurde Portfolio

**How to use this:** Open Antigravity, create a new project folder, drop your CV (PDF/DOCX) and any project photos/screenshots you have into that folder, then paste everything below as your first message to the agent. Set the mode to "Agent-driven" or "Agent-assisted" (not Fast mode) so it plans before building — this task is big enough to deserve a Plan Artifact.

---

## PROMPT TO PASTE INTO ANTIGRAVITY

You are building a personal portfolio website for me, a robotics engineering student. Read my CV file in this project folder first for exact wording and any details not repeated below. Use the structured data below as the source of truth for content — it's taken directly from my CV, so don't invent or embellish beyond it. Where you want a richer project description than the CV gives, ask me rather than guessing.

### Who I am (context for tone and content)
Fourth-year B.Tech student in Robotics and Automation Engineering at Lovely Professional University (lateral entry, prior Diploma in Mechatronics and Smart Factory from Nettur Technical Training Foundation). Long-term goal: a Master's abroad (Taiwan or Japan) in robotics/AI — this portfolio is partly aimed at professors and research labs evaluating me for internships and grad applications, so it needs to read as technically credible, not like a bootcamp-grad template site.

### Contact
- Email: kaustbhgangurde15@gmail.com
- Mobile: +91 9370650813
- LinkedIn: linkedin.com/in/kaustubh-gangurde-a0943122b
- GitHub: github.com/kaustubhgangurde

### Technical skills (group these cleanly, don't just dump as a tag cloud)
- Languages: Embedded C, C++, Python, MicroPython
- Tools/Platforms: MATLAB, ROS, Proteus, SolidWorks, Fusion 360, AutoCAD, SprutCAMX
- Core Areas: Embedded Systems, Machine Learning, Robotics & Automation, 3D Printing & CAD
- Soft Skills: Problem Solving, Analytical Thinking, Team Collaboration, Time Management

### Internships
1. **Robotics & Automation Intern — Kuro Systems Pvt. Ltd.**, Nashik, Maharashtra (Jun 2025 – Jul 2025)
   - Engineered and simulated 6-DOF industrial robot workflows using teach pendant-based control systems
   - Automated machinery operations using programmable controllers, reducing manual intervention
   - Streamlined robotic control interfaces, improving usability and operator efficiency
2. **Robotics Intern — Technokraft Industries Pvt. Ltd.**, Mumbai, Maharashtra (Apr 2024 – Jul 2024)
   - Programmed industrial robots and generated optimized toolpaths using SprutCAMX
   - Drafted mechanical components and technical drawings using AutoCAD
   - Improved shop floor efficiency through targeted automation initiatives

### Flagship projects (use these as the in-depth case studies — exact specifics, don't round off numbers)
1. **AI-Enabled Smart Glove – Context-Aware Sign Language to Speech** (2026)
   *Assistive Technology — Embedded Systems, Machine Learning, Wearable Tech*
   - Designed a smart glove with 5 flex sensors and an MPU6050 IMU to capture real-time ASL gestures via an ESP32-based acquisition pipeline
   - Integrated a self-trained scikit-learn classifier with Google Gemini 2.0 to contextualize recognized letters into grammatically correct, multilingual speech output (Spanish, Hindi, French, and more)
   - Achieved 94.7% test-set classification accuracy across all 26 ASL letters with sub-millisecond inference latency in a fully working real-time prototype

2. **V.I.S.A.G.E – Voice-Interactive Expressive Animatronic Robot Head** (2025–2026)
   *Humanoid Robotics System — Embedded Systems, 3D Printing, Servo Control*
   - Architected a 21-DOF animatronic robotic head using servo-based actuation and embedded systems
   - Synchronized a real-time control system (60 FPS) with state machines for motion control, facial expressions, and human-robot interaction
   - Fabricated and integrated a 3D printed mechanical structure, circuit-controlled actuators (PCA9685), and power system, achieving stable continuous operation

3. **Bird Drone – Flapping Wing UAV** (2023–2024)
   *Aerial Robotics System — 3D Printing, Embedded Systems, Wireless Control*
   - Constructed a flapping-wing drone using lightweight 3D printed components
   - Operated the drone using a custom in-house mobile app, connected via the ESP32-CAM's WiFi to view live video feed and control the drone in real time
   - Stabilized the mechanical structure and actuation system to achieve consistent, reliable flight performance

4. **RFID-Based Industrial Attendance & Machine Control System** (2023)
   *Industrial Automation System — Embedded Systems, IoT, Circuit Design*
   - Developed an embedded access-control system for industrial machinery using RFID and NodeMCU
   - Connected circuit-based control with cloud logging (Google Sheets) for real-time monitoring
   - Reduced unauthorized machine usage and improved documentation of access records through automated control

### Research & Publication
**Simulation Studies on Deep Learning Models for Intracranial Neoplasm Imaging** (2026) — Conference Paper
- Analyzed and trained CNN architectures (Xception, VGG19, InceptionResNetV2) for brain tumor classification
- Compared the architectures on training efficiency, convergence behavior, and classification performance to identify the most effective model for MRI-based intracranial neoplasm imaging
- Conducted data preprocessing, model evaluation, and performance analysis using Python

### Certificates (present compactly — a clean list, not badge cards)
- Fundamentals of Robotics & Industrial Automation — Coursera (L&T EduTech), Jan 2026
- AutomateX: Mastering PLCs for Industrial Automation — LPU, Jul 2025
- ROS2 Using Python — Udemy, Jun 2025
- Level 5 Diploma in Mechanical Engineering — NOCN, Aug 2024
- Technician Instrumentation — NSDC, Dec 2023

### Achievements
- 9th Rank, IIT Delhi Innovation Competition (Maker Bhavan India), Jan 2024
- 3rd Rank, National Level Symbiosis Skillathon, Mar 2023

### Education
- **Lovely Professional University**, Punjab, India — B.Tech in Robotics and Automation Engineering, CGPA 7.92/10 (Aug 2024 – Present)
- **Nettur Technical Training Foundation**, Maharashtra, India — Diploma in Mechatronics & Smart Factory, CGPA 9.02/10 (Sep 2021 – Apr 2024)
- **New Maratha High School**, Nashik, Maharashtra — SSC (10th), 95.20% (Jun 2020 – Jun 2021)

### Design direction — this is the part that matters most
I do NOT want a generic "developer portfolio template" look (no big gradient hero text, no bouncing 3D robot models, no neon glassmorphism, no stock Framer-template energy). Think instead:

- **Minimal, restrained, almost editorial** — like a well-designed technical lab notebook or a hardware datasheet, not a SaaS landing page.
- **Near-monochrome palette**: off-white/paper or near-black background, one single restrained accent color used sparingly (e.g. a muted amber, oxide orange, or circuit-board green — pick one, use it like a highlighter, not a fill color).
- **Typography does the heavy lifting**: pair a clean grotesk/sans (e.g. Inter, Neue Montreal, or similar) for body text with a monospace font (e.g. JetBrains Mono, IBM Plex Mono) for labels, project metadata, and code-like details (specs, part numbers, dates) — this should feel intentional, like reading a spec sheet.
- **Subtlety over spectacle in interactivity**: no flashy animations on load. Instead:
  - Micro-interactions: hover states that reveal a project's tech stack as small tags, cursor-aware subtle parallax on project cards (a few px, not dramatic), smooth scroll-linked reveals (fade + slight translate, nothing bouncy).
  - A quiet, well-crafted custom cursor or hover indicator on interactive elements is welcome if it's subtle.
  - Consider one small "signature" interactive element that reflects who I am — e.g. a tiny interactive circuit-diagram-style navigation, or project cards that render like they're on a PCB silkscreen, or a live-updating "current status" line (e.g. "currently building X"). Pick ONE such idea and execute it well rather than doing many gimmicks.
- **Whitespace-forward layout**: generous margins, asymmetric grid rather than centered-everything, let content breathe.
- **No stock icon soup** — if icons are needed, use a single consistent minimal icon set (e.g. Lucide) at small sizes, and prefer text/typographic hierarchy over icons wherever possible.
- **Fast and light**: no heavy 3D libraries, no autoplay video hero. This should load instantly and feel precise, like good hardware — not decorative.

### Site structure
1. **Hero** — my name, current role/status (student + what I'm building toward — grad school abroad), and one understated line of positioning. No huge decorative graphic; let typography and a small interactive detail carry it.
2. **Selected Work** — 4-6 flagship projects as in-depth case-study-style entries, not just thumbnail cards. Each should have: what it is (one line), the technical approach (a few sentences, real specifics like component names/control loop rates pulled from the CV), and what I learned/what's next. If I have images/diagrams for a project, use them; if not, design a simple technical diagram/schematic-style SVG in the site's own visual language instead of a placeholder image.
3. **Experience** — internships and academic background, presented compactly (timeline or table style, not padded cards).
4. **Skills** — grouped by domain (Embedded/Firmware, Robotics/Controls, ML/CV, Manufacturing/CAM, Tools), shown as a clean typographic list, not a wall of progress-bar badges.
5. **Writing/Research** (if applicable) — the CNN/MRI paper, framed properly with a link if available.
6. **Contact** — email, LinkedIn, GitHub, pulled from the CV. Keep it simple: no contact form needed unless I ask for one.

### Technical build instructions
- Build as a static site (Next.js or plain Vite + React is fine — pick whichever you can verify works fastest and deploys cleanly) so it's easy to host for free and fast to ship.
- Fully responsive — check mobile, tablet, and desktop breakpoints in the browser subagent before calling this done.
- Use semantic HTML and proper meta tags (title, description, Open Graph image) so it looks good when shared as a link.
- Add a simple favicon.
- Set up for one-command deployment (Vercel or GitHub Pages — ask me which I prefer if it's not obvious, or default to Vercel since it's fastest to ship "ASAP").
- After building, use the browser subagent to actually click through the site, check for layout bugs, broken links, and console errors, and show me before/after screenshots as an Artifact rather than just telling me it works.

### Process
1. First, read the CV and generate a short plan (as an Artifact) proposing: the accent color choice, font pairing, the "one signature interactive element" you'll build, and the final content outline pulled from my CV. Show me this before writing code so I can approve or adjust it.
2. Then build it.
3. Then verify it in the browser subagent and show me the result.
4. Then help me deploy it and give me the live link.

Ask me anything you're unsure about rather than guessing — especially: which accent color, which of my projects should be flagship vs. secondary, and whether I have real photos/diagrams for each project or need generated technical-style SVGs instead.

---

## Before you paste this in
Quick checklist so the agent doesn't stall on missing context:
- [ ] CV file (PDF or DOCX) is in the Antigravity project folder
- [ ] Any project photos, GitHub repo links, or diagrams you want used are also dropped in (or note in the chat that they don't exist yet, so it designs SVG diagrams instead)
- [ ] Decide loosely in advance: Vercel vs GitHub Pages for hosting (Vercel is faster/simpler if you don't already have a preference)
- [ ] Have your GitHub/LinkedIn URLs handy in case the CV doesn't have them formatted cleanly
