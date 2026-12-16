<p align="center">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="./assets/architecture.svg#still" />
    <img src="./assets/architecture.svg" width="100%" alt="Mohamed Rasik Farid, Software Architect · System Design · Applied AI" />
  </picture>
</p>

<p align="center">
  <a href="https://mohamedrasikfarid.vercel.app/"><img src="./assets/portfolio.svg" width="98" alt="Portfolio" /></a>
  <a href="https://www.linkedin.com/in/mohamedrasikfarid/"><img src="./assets/linkedin.svg" width="96" alt="LinkedIn" /></a>
  <a href="mailto:mohamedrasikfarid.tech@gmail.com"><img src="./assets/email.svg" width="77" alt="Email" /></a>
</p>

<p>I'm Mohamed Rasik Farid, a <strong>Software Architect at Anna University, Chennai</strong>, with 7+ years of experience building enterprise applications, APIs and database-backed systems.</p>

<p>My work spans system design, full-stack development and production reliability for academic, administrative and payment platforms. I also build open-source tools that connect AI assistants to source code, databases and desktop applications.</p>

<h2><img src="./assets/horizon.svg" width="38" height="24" alt="" /> What I build</h2>

<p align="center">
  <img src="./assets/system-design.svg" width="370" alt="System design. I design APIs and connect services across application boundaries." />
  <img src="./assets/enterprise.svg" width="370" alt="Enterprise engineering. I build academic platforms with sign-in and payment integrations." />
  <img src="./assets/database.svg" width="370" alt="Database engineering. I model data and tune queries in Oracle and PostgreSQL." />
  <img src="./assets/applied-ai.svg" width="370" alt="Applied AI. I build MCP tools that help agents search code and query databases." />
</p>

<h2><img src="./assets/horizon.svg" width="38" height="24" alt="" /> Open-source projects</h2>

<p align="center">
  <a href="https://github.com/MohamedRF/ContextForge"><picture><source media="(prefers-reduced-motion: reduce)" srcset="./assets/contextforge.svg#still" /><img src="./assets/contextforge.svg" width="370" alt="ContextForge on GitHub. Local Rust search engine for coding assistants with file and line references." /></picture></a>
  <a href="https://github.com/MohamedRF/DBMux"><picture><source media="(prefers-reduced-motion: reduce)" srcset="./assets/dbmux.svg#still" /><img src="./assets/dbmux.svg" width="370" alt="DBMux on GitHub. MCP gateway for scoped access to PostgreSQL and Oracle development databases." /></picture></a>
  <a href="https://github.com/MohamedRF/AssetNest"><picture><source media="(prefers-reduced-motion: reduce)" srcset="./assets/assetnest.svg#still" /><img src="./assets/assetnest.svg" width="370" alt="AssetNest on GitHub. Self-hosted inventory and equipment tracking with QR labels." /></picture></a>
  <a href="https://github.com/MohamedRF/VLMux"><picture><source media="(prefers-reduced-motion: reduce)" srcset="./assets/vlmux.svg#still" /><img src="./assets/vlmux.svg" width="370" alt="VLMux on GitHub. Python runtime for vision-language models operating browsers and desktops." /></picture></a>
</p>

<p align="center">
  <a href="https://github.com/MohamedRF/ContextForge#desktop-preview">ContextForge desktop</a> ·
  <a href="https://github.com/MohamedRF/DBMux#inside-the-workspace">DBMux screenshots</a> ·
  <a href="https://github.com/MohamedRF/AssetNest#product-tour">AssetNest tour</a>
</p>

<h2><img src="./assets/horizon.svg" width="38" height="24" alt="" /> System design in practice</h2>

<p><strong>How does a code index stay current?</strong><br />
<a href="https://github.com/MohamedRF/ContextForge/blob/main/docs/architecture.md">ContextForge</a> hashes eligible files on each indexing run. A single SQLite transaction updates changed records and removes deleted paths. This limits database writes even when the whole source tree needs a scan.</p>

<p><strong>What happens when database permissions change?</strong><br />
<a href="https://github.com/MohamedRF/DBMux#how-it-works">DBMux</a> checks both the developer’s token and the connection’s permissions on every call. An operation must be allowed by both, so revoking a grant takes effect on the next request.</p>

<p><strong>How can teams share an app and keep their inventories separate?</strong><br />
<a href="https://github.com/MohamedRF/AssetNest/blob/master/docs/ARCHITECTURE.md">AssetNest</a> verifies workspace access on the server. A workspace ID tells the API which inventory to look up. The user’s permissions determine what they can see or change.</p>

<p><strong>Where should a model’s actions be checked?</strong><br />
<a href="https://github.com/MohamedRF/VLMux/blob/main/docs/architecture.md">VLMux</a> checks the action format, screen coordinates and local policy before sending a command to the browser or desktop. Different models go through the same checks.</p>

<h2><img src="./assets/horizon.svg" width="38" height="24" alt="" /> Tools I use</h2>

<ul>
  <li><strong>Languages</strong> · Rust, Python, TypeScript, JavaScript, PHP, SQL, HTML and CSS</li>
  <li><strong>Frontend and mobile</strong> · React, Tailwind CSS, Flutter and Vite</li>
  <li><strong>Backend</strong> · Laravel, Node.js, Express and FastAPI</li>
  <li><strong>Databases</strong> · Oracle, PostgreSQL, MySQL and SQLite</li>
  <li><strong>Infrastructure</strong> · Docker, Linux, GitHub Actions and Git</li>
  <li><strong>Applied AI</strong> · Model Context Protocol (MCP), LLM integration, AI agents and vision-language models</li>
</ul>

<details>
  <summary>Technology logos</summary>

<p align="center">
  <img src="./assets/devicon/rust.svg" width="32" height="32" alt="Rust" />
  <img src="./assets/devicon/python.svg" width="32" height="32" alt="Python" />
  <img src="./assets/devicon/typescript.svg" width="32" height="32" alt="TypeScript" />
  <img src="./assets/devicon/javascript.svg" width="32" height="32" alt="JavaScript" />
  <img src="./assets/devicon/php.svg" width="32" height="32" alt="PHP" />
  <img src="./assets/devicon/react.svg" width="32" height="32" alt="React" />
  <img src="./assets/devicon/tailwindcss.svg" width="32" height="32" alt="Tailwind CSS" />
  <img src="./assets/devicon/flutter.svg" width="32" height="32" alt="Flutter" />
  <img src="./assets/devicon/laravel.svg" width="32" height="32" alt="Laravel" />
  <img src="./assets/devicon/nodejs.svg" width="32" height="32" alt="Node.js" />
  <img src="./assets/devicon/fastapi.svg" width="32" height="32" alt="FastAPI" />
  <img src="./assets/devicon/oracle.svg" width="32" height="32" alt="Oracle" />
  <img src="./assets/devicon/postgresql.svg" width="32" height="32" alt="PostgreSQL" />
  <img src="./assets/devicon/mysql.svg" width="32" height="32" alt="MySQL" />
  <img src="./assets/devicon/sqlite.svg" width="32" height="32" alt="SQLite" />
  <img src="./assets/devicon/docker.svg" width="32" height="32" alt="Docker" />
  <img src="./assets/devicon/linux.svg" width="32" height="32" alt="Linux" />
  <img src="./assets/devicon/githubactions.svg" width="32" height="32" alt="GitHub Actions" />
  <img src="./assets/devicon/git.svg" width="32" height="32" alt="Git" />
</p>
</details>

<p><strong>Currently exploring</strong> · Retrieval-augmented generation (RAG) and vector search for source code.</p>

<h2><img src="./assets/horizon.svg" width="38" height="24" alt="" /> Chennai Coast</h2>

<p align="center">
  <picture><source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/MohamedRF/MohamedRF/output/chennai-coast.svg#still" /><img src="https://raw.githubusercontent.com/MohamedRF/MohamedRF/output/chennai-coast.svg" width="100%" alt="Chennai Coast — weekly active days on GitHub. Terracotta bars mark weeks with contributions on all seven days." /></picture>
  <br />
  <a href="https://github.com/MohamedRF?tab=repositories">Browse all repositories ↗</a>
</p>

<h2 align="center">Let's build something useful.</h2>

<p align="center">
  <a href="https://mohamedrasikfarid.vercel.app/">Portfolio</a> ·
  <a href="https://www.linkedin.com/in/mohamedrasikfarid/">LinkedIn</a> ·
  <a href="mailto:mohamedrasikfarid.tech@gmail.com">Email</a>
</p>

<p align="center">
  <a href="https://buymeacoffee.com/mohamedrf"><img src="./assets/buy-me-a-coffee.svg" width="210" alt="Buy me a coffee" /></a>
</p>

<p align="center">
  <picture><source media="(prefers-reduced-motion: reduce)" srcset="./assets/signature.svg#still" /><img src="./assets/signature.svg" width="100%" alt="MRF — சென்னை. Chennai Central, Napier Bridge, a kolam and the Schmidt Memorial at Besant Nagar Beach." /></picture>
</p>

<p align="center">
  <img src="https://komarev.com/ghpvc/?username=MohamedRF&amp;label=Profile%20views&amp;color=ac4026&amp;style=flat" height="20" alt="Profile views" />
</p>
