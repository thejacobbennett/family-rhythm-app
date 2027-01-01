# Bennett Family Rhythms

**A mobile-first family organization app that connects daily habits and responsibilities to the kind of family you want to be — with a shared calendar, meals, reflection and communication in one place.**

[**Live app → Bennett Family Rhythms**](https://thejacobbennett.github.io/family-rhythm-app/) · Installable web app · Shared household accounts · iPhone home screen widget

![Family Rhythms Today view: greeting, calendar, dinner and the day's checklist](https://raw.githubusercontent.com/thejacobbennett/family-rhythm-app/main/docs/screenshots/home.png)

## Why it exists

Family life involves more than a calendar or a to-do list. Recurring responsibilities, school schedules, appointments, meals and everyday communication are closely connected, but often scattered across different tools. Bennett Family Rhythms brings these together in a simple daily experience designed to support family life without encouraging more screen time.

## What it does

| Area | What you can do |
| --- | --- |
| **Today** | Start with daily essentials, then expand Other routines for the remaining scheduled rhythms. The checklist has no time-of-day sections; an optional expanded layout displays all scheduled items together. Choose Daily essential, Tracked routine or Routine only when editing an item. Reference-only reminders do not count toward checklist progress; completed items fold into a separate section. Filter by people, identity and time of day. Swipe right on a habit to reveal a delete action for the selected date. |
| **Family identity** | Define what your family values — a connected, playful home, faith, nourishment, movement and time outdoors are the starting pillars. Link routines, events and groceries to those values and track weekly practice, action completion and family contributions. |
| **Recurring rhythms** | Manage shared and individual routines on daily, selected-day, weekend, weekday and weekly schedules. Change one occurrence without changing the whole series; assign tasks to multiple people or track each participant individually. |
| **Daily logs** | Record individual workout, school, and activity details alongside check-offs. Notes are tied to the person and date for later review. |
| **Calendar** | View color-coded events in month, week or list layouts. Create all-day, multi-day and recurring events (daily, weekly, every other week, monthly or yearly), edit individual occurrences and check off appointments. |
| **Meal planning** | View tonight's dinner and the rest of the week's plan, edit dates, keep a recurring dinner menu and record meals in the journal. |
| **Groceries** | Add groceries quickly, check off shared shopping items and link items to family identity. |
| **Reflections & encouragement** | A personalized greeting and rotating daily Scripture (ESV) or attributed quote; supported members can complete an evening reflection and review their history. |
| **Family chat** | Exchange text and compressed photos, receive optional alerts, and reveal messages behind a casual privacy slider. |
| **Notifications** | Opt in to 7 AM Central encouragement and applicable agenda reminders, family message alerts, and checklist check-ins at 11 AM, 5 PM and 8:45 PM Central when tracked items remain open (routine-only reminders are excluded). |
| **Export** | Copy or share Today, Rhythms and Calendar views as text, including logged task details; export calendar events as an iCalendar file. |
| **Home screen widget** | Use Scriptable to see daily completion progress, appointments and dinner without opening the app. |

<table>
<tr>
<td width="33%"><img src="https://raw.githubusercontent.com/thejacobbennett/family-rhythm-app/main/docs/screenshots/mobile-rhythms.png" alt="Rhythms on a phone: the family's identity pillars and weekly progress"></td>
<td width="33%"><img src="https://raw.githubusercontent.com/thejacobbennett/family-rhythm-app/main/docs/screenshots/mobile-calendar.png" alt="Calendar on a phone: color-coded appointments in the monthly view"></td>
<td width="33%"><img src="https://raw.githubusercontent.com/thejacobbennett/family-rhythm-app/main/docs/screenshots/mobile-meals.png" alt="Meals on a phone: dinner plan for the whole week"></td>
</tr>
</table>

<table>
<tr>
<td width="25%"><a href="docs/screenshots/mobile-progress.png"><img src="https://raw.githubusercontent.com/thejacobbennett/family-rhythm-app/main/docs/screenshots/mobile-progress.png" alt="Expanded daily progress by family member with a misty sunrise header"></a><br><sub>Daily progress</sub></td>
<td width="25%"><a href="docs/screenshots/mobile-routines.png"><img src="https://raw.githubusercontent.com/thejacobbennett/family-rhythm-app/main/docs/screenshots/mobile-routines.png" alt="Recurring family routines with a sunlit forest path header"></a><br><sub>Recurring routines</sub></td>
<td width="25%"><a href="docs/screenshots/mobile-calendar-list.png"><img src="https://raw.githubusercontent.com/thejacobbennett/family-rhythm-app/main/docs/screenshots/mobile-calendar-list.png" alt="Weekly calendar agenda with a golden countryside header"></a><br><sub>Weekly agenda</sub></td>
<td width="25%"><a href="docs/screenshots/mobile-reflections.png"><img src="https://raw.githubusercontent.com/thejacobbennett/family-rhythm-app/main/docs/screenshots/mobile-reflections.png" alt="Personal reflection history with a starry mountain night header"></a><br><sub>Daily reflections</sub></td>
</tr>
</table>

More: [Today on a phone](docs/screenshots/mobile-today.png) · [Swipe-to-delete](docs/screenshots/mobile-habit-actions.png) · [Groceries](docs/screenshots/mobile-groceries.png)

*Screenshots depict the fictional Smith household in the actual application, with its rotating morning, daytime, evening and nighttime scenic photos; no private family records are included.*

Header photography: [Valentin](https://unsplash.com/photos/C3XFOAc2Va8), [Afieq Abdillah](https://unsplash.com/photos/QCJRTBkVq4Y), [Inga Gaile](https://unsplash.com/photos/hCOTOIdpjgM), [Michael Beier](https://unsplash.com/photos/3oZBgFd5JHA), [Ingmar](https://unsplash.com/photos/R9tPheZuGnA), [Simona Sergi](https://unsplash.com/photos/f-ok8PHgN8M), and [Colin Lloyd](https://unsplash.com/photos/7DlP-W1rC6I) on Unsplash.

## Experience and design

The interface is designed primarily for phones, with compact navigation, readable typography, large date-navigation targets and a time-of-day scenic header. Shared household data is separated from personal viewing preferences, allowing family members to use different filters and priorities without changing each other's experience.

Daily progress is information, not a score: the app is designed around quick check-ins rather than rankings or engagement incentives. Its identity-first approach emphasizes meaningful habits and connection over checking boxes for their own sake.

## How it's built

A lightweight web frontend backed by managed cloud services. No custom application server or frontend build pipeline is required for the current implementation.

| Layer | Technology and purpose |
| --- | --- |
| **Frontend** | HTML, CSS and JavaScript; responsive views and client-side state. |
| **Hosting** | GitHub Pages publishes static application files. |
| **Authentication** | Supabase Auth provides individual accounts and sessions. Invitation codes connect accounts to shared households. |
| **Database** | PostgreSQL on Supabase stores membership, routines, completions, events, identity links, reflections, meals, groceries, notes and messages. |
| **Authorization** | PostgreSQL row-level security restricts household data according to authenticated membership and applicable roles. |
| **Synchronization** | Supabase Realtime and refresh queries keep shared views updated. |
| **Photo storage** | Private Supabase Storage bucket, client-side JPEG compression and short-lived signed URLs. |
| **Notifications** | Service worker, Web Push, Supabase Edge Functions and scheduled database jobs. |
| **Device preferences** | Local storage for filters, priorities and layout preferences; Scriptable Keychain for widget session credentials. |
| **iOS widget** | Scriptable JavaScript queries the same backend using the signed-in user's session. |

```mermaid
flowchart TD
    A[Mobile web app] --> B[Supabase Auth]
    W[Scriptable widget] --> B
    A --> C[Supabase Data API]
    W --> C
    B --> C
    C --> D[PostgreSQL + RLS]
    D --> A
    A --> E[Private photo storage]
    D --> F[Edge Functions and scheduled jobs]
    F --> G[Web Push notifications]
    G --> A
```

### Data and privacy

GitHub hosts application code, not live household records. Family content resides in Supabase, with household membership used as the access boundary. Children can be represented as task assignments without requiring their own login.

The chat reveal slider is a visual privacy feature, not a second authentication mechanism. Messages are not end-to-end encrypted. Authorized backend administrators can access stored data. The application is not independently security-audited.

## Project structure

| Path | Purpose |
| --- | --- |
| `index.html` | Application shell, styles, views, client logic and Supabase integration |
| `manifest.json` | Installable web app metadata |
| `sw.js` | Push notification handling |
| `widget.js` | Scriptable home screen widget |
| `icon.svg`, `apple-touch-icon.png` | Application icons |
| `supabase/` | Selected database setup scripts; not a complete reproducible migration history |
| `docs/screenshots/` | Screenshots of the application with fictional data |

## Run it locally

```bash
git clone https://github.com/thejacobbennett/family-rhythm-app.git
cd family-rhythm-app
python3 -m http.server 8000
# Open http://localhost:8000
```

The checked-in frontend is configured for the existing hosted backend. For an independent deployment, provision your own Supabase project, reproduce the database schema, access policies, authentication, storage and notification infrastructure, and replace the public project configuration. Never place service-role credentials in frontend code. A complete self-hosting setup is not yet included.

## Install on iPhone

1. Open the [live app](https://thejacobbennett.github.io/family-rhythm-app/) in Safari, choose **Share → Add to Home Screen**, and open the new icon.
2. Sign in. An existing household owner can generate an invitation code for another account.
3. To install the widget, install Scriptable, copy [widget.js](widget.js) into a script, run it to authenticate if prompted, and select that script in a Scriptable home screen widget. iOS controls refresh timing.
4. To receive notifications, open the installed web app and enable notifications from Settings.

If upgrading from an older repository URL, replace the old home-screen shortcut and update the widget script. Re-enable notifications from the new installed app if needed. The hosted Supabase household is unchanged.

## Development history

See [CHANGELOG.md](CHANGELOG.md) for the combined development record, including original commit hashes from both implementation tracks.

## Development approach

- Small, descriptive commits and incremental improvements driven by real household use.
- AI-assisted implementation with human-directed product decisions, architecture and feedback.
- JavaScript syntax checks and a focused Playwright regression suite for Today. The test uses a fictional household with a simulated backend to check per-person/date school and activity notes, workouts, export, collapsed filters, and swipe actions. It does not test live Supabase access policies, sync, push delivery, or production household isolation; device testing is iterative.

To reproduce the Today regression locally with Node 22:

```bash
npm install --no-save playwright@1.56.1
npx playwright install chromium
node tests/today-logs.cjs
```

The workflow [Today checklist regression](.github/workflows/today-logs.yml) runs on changes to the Today frontend or its tests. The suite is intentionally scoped to the checklist, not a security certification.
- Shared backend and client-side preferences kept separate to support multiple users and devices.

## Roadmap

- Complete reproducible database migrations and deployment instructions.
- Automated browser and household-isolation tests.
- Full household data export and backup controls.
- Calendar import and expanded interoperability.
- Expanded per-person and multi-member assignment support in the Scriptable widget.

## Credits

Design and development: [Jacob Bennett](https://github.com/thejacobbennett), with ChatGPT as an AI coding assistant.

© 2026 Jacob Bennett.
