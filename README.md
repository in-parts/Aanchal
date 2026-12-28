# Aanchal: Independent Student-Led Clothing Donation Awareness Initiative (India)

> **Core Mission**: Increase public awareness about responsible clothing donation, help people discover existing verified NGOs and collection drives, and empower colleges, housing societies, workplaces, and community groups to organize dignified clothing drives across India.

---

## ⚠️ Trust, Safety & Legal Disclaimer
**Aanchal is NOT a registered non-governmental organisation (NGO) or charity.**
- We do not claim registered charity or tax-exempt (12A/80G) status.
- We do not collect clothes directly, operate physical warehouses, manage logistics, or solicit financial donations.
- We do not claim formal partnerships with listed organizations; public references are compiled for citizen utility and link strictly to official public channels.
- Demonstration sample records are explicitly labelled as `[Demonstration Sample Record]` to test workflow prototypes without misrepresenting reality.
- We uphold strict privacy and human dignity standards: no exploitative poverty imagery, no publication of precise locations of vulnerable individuals, and no fabricated statistics.

---

## 🏛️ Project Structure & Architecture

The project is built as a clean, performant, responsive multi-page web application using modern, standard web technologies without fragile build tooling or heavyweight runtime dependencies.

```
Aanchal/
├── index.html              # Home: Hero, 3 core actions, responsible donation 101, featured initiatives
├── why-it-matters.html     # Sourced facts on textile waste, winter vulnerability, and donation vs recycling
├── find-initiatives.html   # Searchable & filterable directory of public drop points and community drives
├── start-a-drive.html      # 5-step community organizing toolkit, printable checklist & sample announcements
├── partners.html           # NGO & community Expression of Interest (EOI) form with validation
├── stories-resources.html  # Guides, photography & media dignity ethics, downloadable posters
├── about-contact.html      # Transparent student origin, trust charter, FAQ, and contact form
├── css/
│   ├── style.css           # Modern editorial design system (ivory, forest green, sage, charcoal)
│   └── print.css           # Print & PDF export stylesheet for checklists and campaign posters
├── js/
│   ├── main.js             # Mobile navigation drawer, global toast notifications
│   ├── directory.js        # Real-time search, multi-criteria filtering, detail modal
│   ├── drive-toolkit.js    # Interactive checklist with LocalStorage persistence, print & copy
│   └── forms.js            # Client-side validation, error states, simulated ticket submissions
├── data/
│   └── initiatives.js      # Structured directory dataset with transparent verification tags
└── README.md               # Beginner-friendly documentation and guide
```

---

## 🎨 Design Philosophy

- **Editorial & Dignified**: Built using a warm ivory background (`#FAF8F5`), rich forest green (`#1B3B2B`), muted sage (`#6B8E73`), charcoal typography (`#1F2421`), and terracotta highlights (`#C25E40`).
- **Typography**: Google Fonts `Newsreader` (editorial serif) paired with `Plus Jakarta Sans` (humanist sans-serif) for high readability and warmth.
- **Accessible & Responsive**: Fully responsive across mobile, tablet, and desktop screens with WCAG AA compliant contrast ratios.

---

## 🚀 How to Run Locally

Because the project is built with standard web technologies, you can run it immediately using Python's built-in web server:

### Option 1: Using Python (Recommended)
1. Open PowerShell or Terminal in the project root directory:
   ```powershell
   cd "d:\Parth's\Project\Aanchal"
   ```
2. Start the local server:
   ```powershell
   python -m http.server 8000
   ```
3. Open your browser and navigate to:
   [http://localhost:8000](http://localhost:8000)

### Option 2: Direct File Open
You can also directly double-click `index.html` or open any of the HTML files in Chrome, Edge, Firefox, or Safari.

---

## Directory filter module and tests

The directory uses a reusable, dependency-free module. See [the filter API and examples](docs/directory-filter.md). Run the regression suite with `node --test tests/directory-filter.test.cjs` (Node.js 20+). The package manifest is private to prevent accidental registry publication until licensing and release decisions are settled.

---

## 🔍 Prototype Features & Production Roadmap

### What is Active in this MVP Prototype:
1. **Directory Search & Multi-Filter**: Real-time filtering by City (Delhi NCR, Mumbai, Bengaluru, Pune, Kolkata, Pan-India), Accepted Items, Donation Methods, and Status (Public vs Sample).
2. **Interactive Initiative Detail Modal**: Complete breakdown of accepted items, what not to send, operating hours, and official website links.
3. **Interactive & Printable Drive Checklist**: Tracks organizing milestones, persists state in browser `localStorage`, and prints cleanly to physical paper or PDF via `css/print.css`.
4. **Copy-to-Clipboard Announcement Templates**: Pre-written templates for WhatsApp society groups, college campus notices, and workplace emails.
5. **Form Validation & Simulated Submissions**:
   - NGO Expression of Interest form with field checks and simulated reference ticket generator (e.g., `AAN-EOI-842911`).
   - General contact form with error handling and simulated ticket generator (`AAN-MSG-593120`).
6. **Mobile Navigation Drawer**: Smooth slide-in menu for mobile viewports.

### What is Needed for Production:
1. **Backend & Database**: A lightweight backend (Node.js / Express or Python / FastAPI) connected to PostgreSQL or Supabase to persist submissions.
2. **Automated Verification Queue**: An administrative review dashboard for student moderators to verify NGO registration certificates (80G/12A/Darpan portal) before making community submissions public.
3. **Transactional Email / SMS**: Integration with services like Resend or Twilio for instant confirmation receipts.
4. **Hosting & Deployment**: Free, instant deployment via GitHub Pages, Cloudflare Pages, Vercel, or Netlify.

---

## 📄 License & Attribution
- Published for public educational and community awareness purposes.
- Content is free to adapt for non-commercial student and community initiatives.
