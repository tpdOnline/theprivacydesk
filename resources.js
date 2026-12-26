/**
 * THE PRIVACY DESK — RESOURCES DATA
 * ============================================================
 * Edit this file directly on GitHub to add, update, or remove
 * privacy-friendly alternatives, myths, guides, glossary terms,
 * or starter packs — no HTML editing required.
 */

window.TPD_RESOURCES = {
  categories: [
    {
      id: "email",
      name: "Email Providers",
      replaces: "Gmail, Yahoo Mail, Outlook",
      icon: "mail",
      items: [
        {
          name: "Proton Mail",
          replaces: "Gmail",
          url: "https://proton.me/mail",
          level: "Beginner",
          tag: "Open Source",
          desc: "Swiss-based, end-to-end encrypted email with a clean interface and generous free plan."
        },
        {
          name: "Tuta",
          replaces: "Gmail",
          url: "https://tuta.com/",
          level: "Beginner",
          tag: "Open Source",
          desc: "German encrypted email and calendar that protects subject lines, contacts, and inbox metadata."
        },
        {
          name: "Fastmail",
          replaces: "Outlook",
          url: "https://www.fastmail.com/",
          level: "Beginner",
          tag: "Paid",
          desc: "Fast, ad-free email with strong alias support and strict privacy commitments (no ad profiling)."
        },
        {
          name: "Mailbox.org",
          replaces: "Gmail",
          url: "https://mailbox.org/",
          level: "Intermediate",
          tag: "PGP Ready",
          desc: "Privacy-first German email suite with built-in PGP encryption, cloud drive, and calendar."
        }
      ]
    },
    {
      id: "browsers",
      name: "Web Browsers",
      replaces: "Google Chrome, Edge",
      icon: "globe",
      items: [
        {
          name: "Firefox",
          replaces: "Chrome",
          url: "https://www.mozilla.org/firefox/",
          level: "Beginner",
          tag: "Open Source",
          desc: "Independent open-source browser with strong Enhanced Tracking Protection and extension support."
        },
        {
          name: "Brave",
          replaces: "Chrome",
          url: "https://brave.com/",
          level: "Beginner",
          tag: "Built-in Blocker",
          desc: "Chromium-based browser that blocks ads, trackers, and browser fingerprinting out of the box."
        },
        {
          name: "Mullvad Browser",
          replaces: "Chrome",
          url: "https://mullvad.net/en/browser",
          level: "Intermediate",
          tag: "Anti-Fingerprint",
          desc: "Built with the Tor Project to minimize tracking and make every user look identical online."
        },
        {
          name: "Tor Browser",
          replaces: "Incognito Mode",
          url: "https://www.torproject.org/",
          level: "Advanced",
          tag: "Maximum Anonymity",
          desc: "Routes your traffic through multiple encrypted relays for high-risk browsing and censorship bypass."
        }
      ]
    },
    {
      id: "search",
      name: "Search Engines",
      replaces: "Google Search, Bing",
      icon: "search",
      items: [
        {
          name: "DuckDuckGo",
          replaces: "Google Search",
          url: "https://duckduckgo.com/",
          level: "Beginner",
          tag: "No Tracking",
          desc: "Private everyday search that never stores search history or builds an ad profile around you."
        },
        {
          name: "Startpage",
          replaces: "Google Search",
          url: "https://www.startpage.com/",
          level: "Beginner",
          tag: "Anonymous View",
          desc: "Delivers Google search quality without logging your IP address, cookies, or search queries."
        },
        {
          name: "Brave Search",
          replaces: "Google Search",
          url: "https://search.brave.com/",
          level: "Beginner",
          tag: "Independent Index",
          desc: "Fast, private search powered by its own independent web index with zero behavioral tracking."
        },
        {
          name: "Kagi",
          replaces: "Google Search",
          url: "https://kagi.com/",
          level: "Intermediate",
          tag: "Ad-Free Paid",
          desc: "Subscription-funded private search with zero ads, customizable rankings, and clean results."
        }
      ]
    },
    {
      id: "messaging",
      name: "Private Messaging",
      replaces: "Messenger, SMS, Telegram DM",
      icon: "chat",
      items: [
        {
          name: "Signal",
          replaces: "WhatsApp / SMS",
          url: "https://signal.org/",
          level: "Beginner",
          tag: "Open Source",
          desc: "Gold-standard end-to-end encrypted messaging and calls run by a nonprofit with minimal metadata."
        },
        {
          name: "Element (Matrix)",
          replaces: "Slack / Discord",
          url: "https://element.io/",
          level: "Intermediate",
          tag: "Decentralized",
          desc: "Encrypted team and community chat built on the open Matrix protocol — self-hostable."
        },
        {
          name: "Session",
          replaces: "WhatsApp",
          url: "https://getsession.org/",
          level: "Intermediate",
          tag: "No Phone Needed",
          desc: "Onion-routed encrypted messenger that requires no phone number or email to sign up."
        },
        {
          name: "SimpleX Chat",
          replaces: "Telegram",
          url: "https://simplex.chat/",
          level: "Advanced",
          tag: "Zero Identifiers",
          desc: "Private messaging without even random user IDs, preventing social-graph metadata analysis."
        }
      ]
    },
    {
      id: "passwords",
      name: "Password Managers & 2FA",
      replaces: "Browser Autofill, SMS Codes",
      icon: "key",
      items: [
        {
          name: "Bitwarden",
          replaces: "Chrome Passwords",
          url: "https://bitwarden.com/",
          level: "Beginner",
          tag: "Open Source",
          desc: "Audited, cross-platform password manager with unlimited free device sync and passkey support."
        },
        {
          name: "Proton Pass",
          replaces: "Chrome Passwords",
          url: "https://proton.me/pass",
          level: "Beginner",
          tag: "Built-in Aliases",
          desc: "End-to-end encrypted password vault with built-in hide-my-email aliases for safer sign-ups."
        },
        {
          name: "KeePassXC",
          replaces: "Cloud Vaults",
          url: "https://keepassxc.org/",
          level: "Intermediate",
          tag: "100% Offline",
          desc: "Local-only encrypted password database stored on your own device with zero cloud dependency."
        },
        {
          name: "Ente Auth",
          replaces: "Google Authenticator",
          url: "https://ente.io/auth/",
          level: "Beginner",
          tag: "Open Source 2FA",
          desc: "End-to-end encrypted 2FA authenticator app with secure cloud backup across phone and desktop."
        }
      ]
    },
    {
      id: "vpn",
      name: "VPN Services",
      replaces: "Free Logging VPNs",
      icon: "shield",
      items: [
        {
          name: "Mullvad VPN",
          replaces: "Free VPNs",
          url: "https://mullvad.net/",
          level: "Beginner",
          tag: "No Email Needed",
          desc: "Account-number-only VPN with independent audits, WireGuard speed, and strict no-logs policy."
        },
        {
          name: "Proton VPN",
          replaces: "Free VPNs",
          url: "https://protonvpn.com/",
          level: "Beginner",
          tag: "Safe Free Tier",
          desc: "Swiss open-source VPN with an audited no-logs free tier funded by paying subscribers — not ads."
        },
        {
          name: "IVPN",
          replaces: "Free VPNs",
          url: "https://www.ivpn.net/",
          level: "Intermediate",
          tag: "Open Source",
          desc: "Transparent, annually audited VPN with multi-hop routing and built-in AntiTracker DNS."
        }
      ]
    },
    {
      id: "cloud",
      name: "Cloud Storage & Notes",
      replaces: "Google Drive, Google Keep",
      icon: "cloud",
      items: [
        {
          name: "Proton Drive",
          replaces: "Google Drive",
          url: "https://proton.me/drive",
          level: "Beginner",
          tag: "Zero-Knowledge",
          desc: "End-to-end encrypted cloud storage and photo backup where not even the provider can view files."
        },
        {
          name: "Filen",
          replaces: "Google Drive",
          url: "https://filen.io/",
          level: "Beginner",
          tag: "Open Source",
          desc: "Zero-knowledge encrypted cloud drive hosted in Germany with clean desktop and mobile sync."
        },
        {
          name: "Standard Notes",
          replaces: "Google Keep",
          url: "https://standardnotes.com/",
          level: "Beginner",
          tag: "Encrypted Notes",
          desc: "Audited, end-to-end encrypted notes app built for longevity and private everyday writing."
        },
        {
          name: "Obsidian",
          replaces: "Notion",
          url: "https://obsidian.md/",
          level: "Intermediate",
          tag: "Local Markdown",
          desc: "Stores all notes as plain local Markdown files on your device so you always own your knowledge."
        }
      ]
    },
    {
      id: "dns",
      name: "Private DNS & Ad Blockers",
      replaces: "Default ISP DNS",
      icon: "lock",
      items: [
        {
          name: "uBlock Origin",
          replaces: "AdBlock Plus",
          url: "https://ublockorigin.com/",
          level: "Beginner",
          tag: "Essential Extension",
          desc: "Lightweight, open-source content blocker that stops ads, trackers, and malicious scripts."
        },
        {
          name: "Quad9",
          replaces: "ISP DNS",
          url: "https://www.quad9.net/",
          level: "Beginner",
          tag: "Free Nonprofit",
          desc: "Swiss nonprofit DNS resolver (9.9.9.9) that blocks malware domains without logging your IP."
        },
        {
          name: "NextDNS",
          replaces: "ISP DNS",
          url: "https://nextdns.io/",
          level: "Intermediate",
          tag: "Customizable",
          desc: "Device-wide DNS firewall that blocks trackers, ads, and telemetry across phones and laptops."
        },
        {
          name: "Mullvad DNS",
          replaces: "ISP DNS",
          url: "https://mullvad.net/en/help/dns-over-https-and-dns-over-tls",
          level: "Beginner",
          tag: "No Account",
          desc: "Free encrypted DNS-over-HTTPS/TLS with optional ad, tracker, and malware blocklists."
        }
      ]
    }
  ],

  myths: [
    {
      myth: "“Incognito Mode keeps me anonymous online.”",
      fact: "Private/Incognito windows only stop your browser from saving local history. Your ISP, employer, Wi-Fi owner, and websites can still see your IP address and activity."
    },
    {
      myth: "“I have nothing to hide, so privacy doesn't matter.”",
      fact: "Privacy isn't about hiding wrongdoing — it's about protecting your finances, safety, identity, and personal choices from data breaches, scammers, and algorithmic profiling."
    },
    {
      myth: "“Free VPN apps are just as safe as paid ones.”",
      fact: "Running global VPN servers costs money. Most free VPNs monetize by logging and selling browsing data — only audited options like Proton VPN's free tier are safe."
    },
    {
      myth: "“SMS text codes are the safest 2FA method.”",
      fact: "SMS codes can be intercepted through SIM-swapping attacks. An authenticator app (like Ente Auth) or a hardware security key is significantly safer."
    },
    {
      myth: "“Deleting a photo removes all hidden information.”",
      fact: "Before sharing photos online, hidden EXIF metadata can still expose your exact GPS coordinates, phone model, and timestamp unless stripped first."
    },
    {
      myth: "“A VPN makes me completely untraceable.”",
      fact: "A VPN hides your IP address from websites, but browser fingerprinting, logged-in accounts, cookies, and timezone clues can still identify you."
    }
  ],

  guides: [
    {
      level: "Beginner",
      title: "Spot Phishing Links in 10 Seconds",
      points: [
        "Check the exact root domain before the first single slash (e.g. paypal.com-login.xyz is fake).",
        "Never trust urgent messages demanding immediate password resets or payments.",
        "Open sensitive accounts by typing the website address yourself instead of clicking email links."
      ]
    },
    {
      level: "Beginner",
      title: "Strong Passwords Without Memorizing Them",
      points: [
        "Use a unique 16+ character password for every account so one breach never compromises another.",
        "Store them in an open-source password manager (Bitwarden or Proton Pass) locked by one strong passphrase.",
        "Enable app-based 2FA on email, banking, and social accounts first."
      ]
    },
    {
      level: "Intermediate",
      title: "Stay Safe on Public Wi-Fi",
      points: [
        "Confirm websites use HTTPS before entering any credentials.",
        "Turn off auto-connect to open Wi-Fi networks and disable file sharing on laptops.",
        "Use a trusted VPN or your mobile data hotspot when accessing banking or sensitive work."
      ]
    },
    {
      level: "Intermediate",
      title: "Cut Down Phone App Tracking",
      points: [
        "Audit app permissions monthly: set Location, Camera, and Microphone to 'Only while using' or 'Deny'.",
        "Disable personalized ad IDs in Android (Privacy → Ads) and iOS (Tracking → off).",
        "Delete unused apps — dormant apps can still collect background telemetry."
      ]
    }
  ],

  glossary: [
    { term: "End-to-End Encryption (E2EE)", def: "Only the sender and recipient can read a message; not even the service provider can decrypt it." },
    { term: "Metadata", def: "Data about your data — who you messaged, when, how often, and from where — even if the content is encrypted." },
    { term: "Browser Fingerprinting", def: "Tracking your device without cookies by combining screen size, fonts, GPU, timezone, and browser settings." },
    { term: "Zero-Knowledge", def: "A design where encryption happens on your device so the provider never sees your password or unencrypted files." },
    { term: "Two-Factor Auth (2FA)", def: "A second verification step (app code or security key) required alongside your password to stop account takeovers." },
    { term: "Phishing", def: "Fake emails, messages, or look-alike websites crafted to trick you into revealing passwords or financial details." },
    { term: "Open Source", def: "Software whose source code is publicly inspectable so independent security researchers can verify privacy claims." },
    { term: "DNS (Domain Name System)", def: "The internet's phonebook that translates domain names to IP addresses — using encrypted DNS prevents ISP snooping." },
    { term: "EXIF Metadata", def: "Hidden details saved inside photos, including GPS coordinates, camera model, date taken, and editing software." }
  ],

  starterPacks: [
    {
      name: "Everyday Starter",
      level: "Beginner",
      desc: "Simple swaps that cut most tracking in under 20 minutes.",
      stack: ["Firefox or Brave + uBlock Origin", "DuckDuckGo Search", "Bitwarden Password Manager", "Signal for Private Chats"]
    },
    {
      name: "Student & Remote Worker",
      level: "Intermediate",
      desc: "Clean, reliable privacy for study, documents, and public Wi-Fi.",
      stack: ["Proton Mail + Proton Drive", "Ente Auth for 2FA", "Proton VPN or Mullvad VPN", "Obsidian / Standard Notes"]
    },
    {
      name: "High-Privacy Setup",
      level: "Advanced",
      desc: "Minimized metadata, offline vaults, and hardened browsing.",
      stack: ["Mullvad Browser / Tor Browser", "KeePassXC (Offline Vault)", "Tuta or Proton Mail + Aliases", "Quad9 / NextDNS + SimpleX"]
    }
  ]
};
