# SEO audit: why Maya Hospital doesn't rank for Lakhimpur hospital searches

December 2026 · covers the `maya-lander` repository (mayahospital.care) and what can be seen of the hospital online.

## The short answer

For searches like "best hospital in Lakhimpur", "24 hour hospital Lakhimpur" or "hospital near me", Google mostly shows the **map pack**: three hospitals with stars, under the map. Those three are chosen from **Google Business Profiles**, not from websites. Google ranks them on three things:

1. **Relevance**: does the profile match the search (categories, services, the words in reviews)?
2. **Distance**: how close is the hospital to the person, or to the place named in the search?
3. **Prominence**: how many reviews it has, how good and how recent they are, and how often the hospital is mentioned and linked to across the web.

The website feeds relevance and prominence, but it can't make up for a thin profile or few reviews. The code is in decent shape (structured data, sitemap, canonical links, fast static pages). Most of what holds the site back is **outside the code**: few reviews, few mentions on other sites, a new domain, and old copies of the site still online. Inside the code, the main gaps are the **headline**, the **Hindi pages**, and **too few pages for what people search for**.

## What blocks ranking, most important first

### 1. Too few reviews, compared with the hospitals that rank
- Justdial shows 22–26 ratings (4.6–4.8). The Google review count couldn't be checked from here because Google was blocked on this network. Map-pack winners in a district town usually have hundreds of reviews.
- Review count, rating and how recent the reviews are carry the most weight for prominence. Reviews that mention a service ("delivery", "stone operation", "emergency at night") also count toward relevance for those searches.
- **Done in this change:** the home page now has a Google reviews section with a QR code and a "Write a review" link (see "What was added" below).
- **To do (off-site):** print the same QR code on discharge papers, OPD slips, reception desk cards and the waiting-room wall. Ask every discharged patient. Reply to every review, good or bad, in the language it was written in. Never buy reviews or offer anything in return: Google removes them and can suspend the profile.

### 2. The Google Business Profile itself (not in this repo; check it)
- **Primary category:** "Hospital". **Secondary categories:** "Emergency care service", "Maternity hospital", "Urologist", "Neurosurgeon", "General surgeon", "Proctologist", "Ambulance service", "Pathology laboratory", "Pharmacy". Categories are the strongest relevance signal there is.
- **Hours:** set to "Open 24 hours". That's what matches "24/7" searches.
- **Services and attributes:** list every department and procedure; mark "Free ambulance" in the description.
- **Photos:** upload real photos of the building, ICU, NICU, OT and rooms, and add new ones every month.
- **Posts and Q&A:** post weekly (doctor's OPD days, camps). Add the FAQ answers from the home page as Q&A.
- **Name:** use the exact registered name. Don't add keywords like "Best Hospital Lakhimpur" to it: that breaks Google's rules and gets profiles suspended.

### 3. Name, address and phone don't match everywhere
Google checks that the hospital's details match across the web. Right now they vary:

| Where | Name | Address |
|---|---|---|
| Google Maps | MAYA Hospital and Multi-speciality Centre | Aira Road, Meerpur |
| Website (`HOSPITAL_INFO.name`) | Maya Hospital & Multi Speciality Centre | … |
| Website JSON-LD `streetAddress` | (contains the hospital name) "556, Maya HOSPITAL & Multispeciality Center, Near Children's Academy School, Aira Road Near Children's Academy Meerpur" | repeats "Near Children's Academy" twice |
| Justdial | Maya Hospital And Multi-speciality Centre | Near Children's Academy School, Meerpur |

**To do:** pick one spelling ("Maya Hospital and Multi-speciality Centre"), one address line ("556, Aira Road, near Children's Academy School, Meerpur, Lakhimpur Kheri, Uttar Pradesh 262701") and one main phone number. Use them on Google, Justdial, Facebook, Instagram and the website (`src/data/hospitalData.ts` and the `ADDRESS` constant in `src/lib/seo.ts`).

### 4. Old copies of the site are still online and indexed
Search results still show **mayahospital-five.vercel.app** (an old Vercel deployment) and a page at **soloist.ai/mayahospital-mhmc**. They compete with mayahospital.care for the same searches and split its signals.
**To do:** in the old Vercel project, redirect every path to `https://mayahospital.care` with a 301, or delete the project. Take down or redirect the soloist.ai page. In Google Search Console, check that only mayahospital.care is indexed.

### 5. The home page headline has no searchable words in it
The only `<h1>` on the home page is "Your health is our heartfelt commitment." (`src/components/lander/Hero.tsx`). It says nothing about a hospital, Lakhimpur, emergency care or 24 hours. The `<h1>` is one of the strongest signals on a page.
**To do (needs design sign-off):** keep the line as the visible headline, but add a keyword line as the `<h1>`, for example "24-hour multi-speciality hospital in Lakhimpur Kheri", above or below it. Or make the brand line an `<h2>` and give the hero a short `<h1>` with those words.

### 6. Hindi isn't indexed at all
Hindi is switched in the browser (`localStorage`, `src/i18n/`), on the same URLs as English. Google only ever sees the English page, so searches typed in Hindi ("लखीमपुर में सबसे अच्छा अस्पताल", "24 घंटे अस्पताल लखीमपुर") can't find the Hindi text the site already has.
**To do:** serve Hindi at its own URLs (`/hi`, `/hi/departments/…`), render it on the server, and link the two versions with `hreflang` (`alternates.languages` in `pageMetadata`). The translations already exist in `src/i18n/hindi.ts`, so this is mainly routing work.

### 7. Too few pages for what people search for
There are pages for 5 departments and 6 doctors. People in Kheri search for conditions and services, and there's no page to match most of them:

| Search | Page today |
|---|---|
| ICU / NICU in Lakhimpur | none (one line on /about) |
| free ambulance Lakhimpur | none |
| normal delivery / C-section hospital Lakhimpur | department page only |
| kidney stone operation Lakhimpur, prostate | urology page only |
| piles laser treatment Lakhimpur | anorectal page only |
| pathology / blood test Lakhimpur | none |
| Ayushman card hospital Lakhimpur | none |
| children's doctor, bone doctor, ENT | none (`MORE_SERVICES` has no pages) |

**To do:** add one honest page for each service (emergency and ambulance, ICU and NICU, maternity, Ayushman Bharat, pathology, and each item in `MORE_SERVICES`). Each should say who does it, when, what it costs where that's known, and how to come. Add them to the sitemap and llms.txt. Don't make near-identical pages for every nearby town: Google treats those as doorway pages.

### 8. Few mentions and links from other sites
mayahospital.care is a new domain with few or no backlinks. Maya Hospital also doesn't appear in the directory and insurer lists that rank for these searches (PolicyBazaar PMJAY hospitals in Kheri, Bajaj Finserv Health, MyHospitalNow's Lakhimpur list, insurers' cashless-network lists). Hospitals such as Mehta Millennium, Chandrani and Sri Raghunath Ji on the same road do appear.
**To do:**
- Get listed, with the same name, address and phone, on Practo, Lybrate, Bajaj Finserv Health, Sulekha, JustDial (claim and complete it) and the PMJAY hospital finder. Ask each insurer the hospital works with to add it to its network list.
- Ask Amar Ujala to link the award article to mayahospital.care, and link to that article from /about.
- Get each visiting doctor's own profiles (Practo, the KGMU alumni page and others) to name Maya Hospital and link to its doctor page.

### 9. Smaller fixes in the code
- **Doctor pages** use `"@type": "Person"`. Use `"Physician"` (with `medicalSpecialty` and an `address`) so Google treats them as doctors.
- **`hospitalNode().sameAs`:** add the Google Maps place URL and the YouTube channel if there is one. Keep `hasMap`.
- **Don't add `AggregateRating` for the hospital's own reviews.** Google ignores self-published ratings for this kind of business, and marking up reviews copied from Google breaks its rules. The new reviews section deliberately has no review markup.
- **Title tag:** `HOME_TITLE` is about 85 characters, and Google cuts it at about 60. Something like "Maya Hospital, Lakhimpur Kheri – 24 Hour Emergency & Free Ambulance" keeps the important words in view.
- **Unused images:** `public/` holds about 10 MB of PNGs that nothing uses (`hero-lobby.png`, `Maya Hospital Reception Lobby.png`, `Focused Surgical Team…png`, the three monogram/crest PNGs, `og-hospital.jpg`). They don't slow pages down, but they're crawlable and clutter the deploy. Delete them.
- **Search Console and Bing Webmaster Tools:** verify mayahospital.care in both and submit `/sitemap.xml`. If this hasn't been done, nothing above can be measured.

### About "best machinery in Lakhimpur"
This isn't a search a hospital can rank for: Google reads it as heavy equipment or tools. If the goal is to be found for equipment, write about what patients search for instead, such as "ICU with ventilator in Lakhimpur", "C-arm bone surgery" or "laser piles treatment". The facts for those are already in `src/data/hospitalServices.ts`.

## What was added in this change

1. **Google reviews section** (`src/components/lander/GoogleReviews.tsx`), placed after "Recognition":
   - The hospital's **live Google rating and up to 5 reviews**, word for word, with the author's name, stars and date, each linked to Google. They're read on the server from Google's Places API (`src/lib/googleReviews.ts`) and refreshed once a day. No review is typed in by hand.
   - A **QR code** (`public/lander/google-review-qr.svg`) and a **Write a review** button that open Google's review box for the hospital directly, plus **Read all reviews**.
   - Needs one setting: `GOOGLE_PLACES_API_KEY` in Vercel (see `.env.example`). Until it's set, the section shows the QR code and links, with a "read what patients wrote" card where the reviews would go.
2. **FAQ section** (`src/components/lander/Faq.tsx`, questions in `src/data/homeFaq.ts`), below the reviews: 9 questions written the way people search ("Is Maya Hospital open 24 hours in Lakhimpur?", "Is there a free ambulance?", "Can I use Ayushman Bharat?" and so on), in English and Hindi, with a `FAQPage` JSON-LD block. Every answer uses facts already on the site. Google no longer shows FAQ rich results for most sites, but the questions match real searches word for word, and AI answer engines quote pages like this.

## Ideas for the home page, not built yet

These come from how large hospital groups such as Medanta, Apollo, Max, Fortis and Manipal build their home and city pages. Their sites couldn't be opened from this environment, so this list is from general knowledge of those sites, not a fresh review.

- **Numbers band:** beds, ICU beds, deliveries, surgeries a year, years open. Large hospitals put these right after the hero.
- **"Find a doctor" search** by problem or name, above the departments.
- **Patient stories:** short videos or photo stories with the patient's consent, kept separate from the Google reviews.
- **Accreditations and empanelments:** NABH (if and when the hospital has it), Ayushman Bharat/PMJAY, and the insurer logos, shown as a row of badges.
- **Emergency strip:** a red "Emergency? Call 98397 52108" bar that stays on screen. The mobile bar does part of this today.
- **Facilities tour:** photos of the ICU, NICU, OT, rooms and pharmacy, which also feed Google Images.
- **Health camps and events**, which give the Google profile something to post each week.
- **WhatsApp chat** next to the booking button. The mobile bar has this; desktop doesn't.
