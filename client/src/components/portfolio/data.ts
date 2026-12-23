export interface Project {
  title: string;
  accentWord: string;
  severity: string;
  description: string;
  impact: string;
  tags: string[];
  status: string;
  link?: string;
  terminal: string[];
}

export const projects: Project[] = [
  {
    title: "Authentication Bypass in Enterprise SSO",
    accentWord: "Bypass",
    severity: "Critical",
    description:
      "Discovered a critical authentication bypass vulnerability in a widely-used enterprise SSO solution affecting thousands of organizations.",
    impact:
      "A session could be issued without a valid assertion, giving full authentication bypass impact.",
    tags: ["Authentication", "OAuth", "SAML"],
    status: "Disclosed",
    terminal: [
      "$ curl -s https://target.example/sso/callback?code=REDACTED",
      "HTTP/2 302  location: /dashboard",
      "[!] session issued without valid assertion",
      "[+] impact: full authentication bypass",
      "[*] status: responsibly disclosed",
    ],
  },
  {
    title: "API Rate Limiting Bypass",
    accentWord: "Limiting",
    severity: "High",
    description:
      "Identified a race condition in API rate limiting implementation allowing unlimited requests through parallel execution.",
    impact:
      "Unlimited requests through parallel execution, weakening abuse controls on the API.",
    tags: ["API Security", "Race Condition", "DoS"],
    status: "Patched",
    terminal: [
      "$ seq 1 200 | xargs -P50 -I{} curl -s -o /dev/null -w '%{http_code}\\n' $API",
      "200 200 200 200 200 ...",
      "[!] limit checked after increment - race window open",
      "[+] 200/200 requests accepted in one burst",
      "[*] status: patched by vendor",
    ],
  },
  {
    title: "Hashed Password Cracker",
    accentWord: "Cracker",
    severity: "Tool",
    description:
      "Custom-built password cracking utility for testing the strength of hashed credentials. Supports dictionary-based attacks to highlight poor password hygiene and insecure storage practices.",
    impact:
      "Highlights weak credentials and poor password hygiene before attackers exploit them.",
    tags: ["Python", "Red Team", "Hash Analysis", "Offensive Security"],
    status: "Active",
    link: "https://github.com/loopXvedant/Hashed-Password-Cracker",
    terminal: [
      "$ python3 cracker.py --hash hashes.txt --wordlist rockyou.txt",
      "[*] loaded 14,344,391 candidates",
      "[+] cracked: 3 weak credentials identified",
      "[!] finding: poor password hygiene in scope",
      "[*] status: open source, actively maintained",
    ],
  },
  {
    title: "IDOR Chain to Account Takeover",
    accentWord: "Takeover",
    severity: "Critical",
    description:
      "Chained multiple IDOR vulnerabilities to achieve full account takeover in a fintech application with 1M+ users.",
    impact:
      "Profile access chained to email change and reset, ending in full account takeover.",
    tags: ["IDOR", "Account Takeover", "Fintech"],
    status: "Disclosed",
    terminal: [
      "$ curl -s https://api.example/v1/users/1002/profile -H 'Authorization: Bearer <own>'",
      "{\"id\":1002,\"email\":\"victim@example.com\"}",
      "[!] object access not bound to session owner",
      "[+] chain: profile read -> email change -> reset",
      "[*] status: responsibly disclosed",
    ],
  },
  {
    title: "Rate Limiting Bypass in Authentication API",
    accentWord: "Authentication",
    severity: "Medium",
    description:
      "Found missing rate limiting protections on authentication endpoints, allowing unlimited login and password reset attempts.",
    impact:
      "Unlimited credential guessing against login and password reset endpoints.",
    tags: ["Rate Limiting", "Brute Force", "API Security"],
    status: "Disclosed",
    terminal: [
      "$ for i in $(seq 1 500); do curl -s -o /dev/null -w '%{http_code} ' $LOGIN; done",
      "401 401 401 401 401 ... (no 429, no lockout)",
      "[!] unlimited credential guessing possible",
      "[+] recommendation: throttle + lockout + MFA",
      "[*] status: responsibly disclosed",
    ],
  },
  {
    title: "Password Reset Logic Flaw",
    accentWord: "Logic",
    severity: "Medium",
    description:
      "Identified a logic flaw in the password reset workflow that could be abused to verify account existence and potentially reset passwords under specific conditions.",
    impact:
      "Account enumeration through response differences, with password reset abuse possible under specific conditions.",
    tags: ["Authentication", "Logic Flaw", "Account Security"],
    status: "Disclosed",
    terminal: [
      "$ curl -s -X POST $RESET -d 'email=known@example.com'",
      "{\"message\":\"reset link sent\"}",
      "$ curl -s -X POST $RESET -d 'email=unknown@example.com'",
      "{\"error\":\"account not found\"}",
      "[!] account enumeration via response oracle",
    ],
  },
];

export interface Certificate {
  title: string;
  issued: string;
  image: string;
}

export const certificates: Certificate[] = [
  { title: "CEH V13", issued: "EC-Council", image: "/certs/CEH.png" },
  { title: "Try Hack Me Top 1%", issued: "TryHackMe", image: "/certs/top 1.png" },
  { title: "TryHackMe All India Top 7", issued: "TryHackMe", image: "/certs/7.png" },
  { title: "TryHackMe Advent Of Cyber 2025", issued: "TryHackMe", image: "/certs/THM AOC.png" },
  { title: "JCOE CTF", issued: "Jaihind College of Engineering", image: "/certs/JCOE .jpg" },
  { title: "Root Cipher CTF", issued: "ThunderCipher", image: "/certs/RootCipher .jpg" },
  { title: "Zero Day CTF", issued: "Cybercell JGEC", image: "/certs/ZeroDay.png" },
  { title: "TATA", issued: "Tata Cybersecurity Security Analyst Job Simulation on Forage", image: "/certs/Tata.png" },
  { title: "MasterCard", issued: "Mastercard Cybersecurity virtual experience program on Forage", image: "/certs/Mastercard.png" },
];

export interface HallOfFameEntry {
  name: string;
  image: string;
  result: string;
}

export const hallOfFame: HallOfFameEntry[] = [
  { name: "NIC", image: "/hof/nic.png", result: "Security Recognition" },
  { name: "Ameliorate", image: "/hof/ameliorate.png", result: "Acknowledged & Valid Report" },
  { name: "Acorns", image: "/hof/acorns.png", result: "Hall of Fame Mention" },
  { name: "1 RED", image: "/hof/1red.png", result: "Vulnerability Confirmed" },
  { name: "Flow Fuse", image: "/hof/flowfuse.png", result: "Security Issue Validated" },
  { name: "Forage", image: "/hof/forage.jpg", result: "Program Participation & Recognition" },
  { name: "Powerfin Technology", image: "/hof/powerfin.png", result: "Reported & Patched" },
  { name: "Royal Enfield", image: "/hof/royal.png", result: "Security Issue Acknowledged" },
  { name: "Tata Motors", image: "/hof/tata.png", result: "Valid Security Finding" },
  { name: "Civo", image: "/hof/civo.jpg", result: "Hall of Fame Mention" },
  { name: "Zeppelin Power", image: "/hof/zeppelin-power.svg", result: "Hall of Fame Mention" },
];

export const stackRows: string[][] = [
  ["XSS", "SQLi", "SSRF", "IDOR", "Authentication Bypass", "Business Logic Flaws", "Race Conditions", "Prototype Pollution"],
  ["Burp Suite", "OWASP ZAP", "Nuclei", "ffuf", "SQLMap", "Nmap", "Metasploit", "Wireshark"],
  ["JavaScript", "TypeScript", "Node.js", "React", "REST APIs", "GraphQL", "WebSockets", "OAuth/OIDC", "Python", "Go", "Bash", "C"],
  ["Cloud Security", "Mobile VAPT", "Android", "iOS", "Linux", "Docker", "AWS", "GCP", "Kubernetes", "CI/CD", "Nginx", "PostgreSQL", "OWASP Top 10", "PTES", "OSSTMM", "Bug Bounty", "Red Teaming", "Threat Modeling", "Code Review"],
];

export interface Service {
  title: string;
  description: string;
}

export const services: Service[] = [
  {
    title: "Web Application VAPT",
    description: "Manual-first penetration testing of web applications - auth, access control, business logic and injection flaws scanners miss.",
  },
  {
    title: "API Security Testing",
    description: "REST and GraphQL API assessment - broken object-level authorization, rate limiting, token and session weaknesses.",
  },
  {
    title: "Bug Bounty and Vulnerability Research",
    description: "Independent research and responsible disclosure - 300+ vulnerabilities reported, 100+ hall of fame mentions.",
  },
  {
    title: "Cloud Security Assessment",
    description: "Cloud security reviews across AWS and GCP - identity, storage, network exposure and misconfiguration that attackers actually use.",
  },
  {
    title: "Mobile VAPT - Android and iOS",
    description: "Mobile application penetration testing for Android and iOS - insecure storage, weak cryptography, API abuse and client-side trust flaws.",
  },
  {
    title: "SpectraIQ - Security Product Leadership",
    description: "Leading SpectraIQ at VelocyVerse, a VAPT automation product built for security consultancies and pentest firms.",
  },
  {
    title: "R&D - Incident and Vendor Research",
    description: "Leading VelocyVerse R&D research on real-world incidents and vendors - technical depth tied to business opportunity.",
  },
];

export interface BlogPost {
  title: string;
  date: string;
  readTime: string;
  subtitle: string;
  url: string;
}

export const blogPosts: BlogPost[] = [
  {
    title: "Things I Always Check for Broken Access Control in a Web App",
    date: "22 Dec 2026",
    readTime: "8 min read",
    subtitle:
      "Broken access control is OWASP number one for a reason - here is the exact checklist I run on every web app I test.",
    url: "https://medium.com/@vedanthore/things-i-always-check-for-broken-access-control-in-a-web-app-c467383677a6",
  },
  {
    title: "Attackers Are Stealing Claude Code and Codex Logins Through Your Vite Dev Server",
    date: "21 Dec 2026",
    readTime: "9 min read",
    subtitle:
      "A 9.1 Vite dev-server flaw is being exploited to steal Claude Code, Codex and Gemini logins first - here is how to check if you were robbed.",
    url: "https://medium.com/@vedanthore/attackers-are-stealing-claude-code-and-codex-logins-through-your-vite-dev-server-6701414521f7",
  },
  {
    title: "NemesIIS: One Request Took Over 3,000 IIS Servers - And Patching Is Not Enough",
    date: "14 Dec 2026",
    readTime: "11 min read",
    subtitle:
      "A CVSS 9.8 IIS flaw hit thousands of servers in days. Here is why the patch alone will not kick attackers out.",
    url: "https://medium.com/@vedanthore/nemesiis-one-request-took-over-3-000-iis-servers-and-patching-is-not-enough-63be5a15f844",
  },
  {
    title: "RSA Isn't Broken - But Its Expiry Date Just Got Real",
    date: "12 Dec 2026",
    readTime: "12 min read",
    subtitle:
      "RSA-2048 was not broken. But NSA, NIST, Chrome and Cloudflare just gave RSA a written expiry date - deprecated 2030, disallowed 2035.",
    url: "https://medium.com/@vedanthore/rsa-isnt-broken-but-its-expiry-date-just-got-real-a6a65f73f4dc",
  },
];
