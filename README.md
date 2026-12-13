# Bennett Family Rhythms

**A mobile-first household organization app that brings daily routines, family responsibilities, appointments, meal planning and communication into one shared space.**

[**Live app → Bennett Family Rhythms**](https://thejacobbennett.github.io/family-rhythm-v2/) · Installable web app · Shared household accounts · iPhone home screen widget

## Why it exists

Family life involves more than a calendar or a to-do list. Recurring responsibilities, school schedules, appointments, meals and everyday communication are closely connected, but often scattered across different tools. Bennett Family Rhythms brings these together in a simple daily experience designed to support family life without encouraging more screen time.

## What it does

| Area | What you can do |
| --- | --- |
| **Today** | See morning, daytime and evening routines, chores, appointments, dinner and daily progress. Check off responsibilities in place. |
| **Family views** | Filter by an individual, any combination of family members, shared Family assignments, or All. Selections persist locally across applicable pages. |
| **Calendar** | Browse a month grid, compact week selector or chronological list; create color-coded appointments, all-day events and multi-day events. |
| **Recurring routines** | Maintain a master checklist in Settings, with daily and weekly responsibilities and date-specific changes to daily tasks. |
| **Meal planning** | Maintain a recurring dinner menu and override individual dates. |
| **Groceries** | Share a shopping checklist across household accounts. |
| **Progress** | Review daily and weekly completion counts and assignment breakdowns. |
| **Family chat** | Exchange text and compressed photos, receive optional notifications, and reveal messages behind a casual privacy slider. |
| **Notifications** | Opt in to family message alerts and morning appointment reminders on supported devices. |
| **Home screen widget** | Use Scriptable to see daily completion progress, appointments and dinner without opening the app. |

## Experience and design

The interface is designed primarily for phones, with compact navigation, readable typography, large date-navigation targets and a time-of-day scenic header. Shared household data is separated from personal viewing preferences, allowing family members to use different filters and priorities without changing each other's experience.

The app is designed around quick check-ins rather than streaks, rankings or engagement incentives.

## How it's built

A lightweight web frontend backed by managed cloud services. No custom application server or frontend build pipeline is required for the current implementation.

| Layer | Technology and purpose |
| --- | --- |
| **Frontend** | HTML, CSS and JavaScript; responsive views and client-side state. |
| **Hosting** | GitHub Pages publishes static application files. |
| **Authentication** | Supabase Auth provides individual accounts and sessions. Invitation codes connect accounts to shared households. |
| **Database** | PostgreSQL on Supabase stores membership, routines, completions, events, meals, groceries, notes and messages. |
| **Authorization** | PostgreSQL row-level security restricts household data according to authenticated membership and applicable roles. |
| **Synchronization** | Supabase Realtime and refresh queries keep shared views updated. |
| **Photo storage** | Private Supabase Storage bucket, client-side JPEG compression and short-lived signed URLs. |
| **Notifications** | Service worker, Web Push, Supabase Edge Functions and scheduled database jobs. |
| **Device preferences** | Local storage for filters and priorities; Scriptable Keychain for widget session credentials. |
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

## Run it locally

```bash
git clone https://github.com/thejacobbennett/family-rhythm-v2.git
cd family-rhythm-v2
python3 -m http.server 8000
# Open http://localhost:8000
```

The checked-in frontend is configured for the existing hosted backend. For an independent deployment, provision your own Supabase project, reproduce the database schema, access policies, authentication, storage and notification infrastructure, and replace the public project configuration. Never place service-role credentials in frontend code. A complete self-hosting setup is not yet included.

## Install on iPhone

Open the live app in Safari, choose Share → Add to Home Screen, then sign in. An existing household owner can generate an invitation code for another account. For the widget, install Scriptable and copy [widget.js](widget.js) into a new script, run it to authenticate, and select that script in a Scriptable home screen widget. Widget refresh timing is controlled by iOS.

## Development history

See [CHANGELOG.md](CHANGELOG.md) for the combined development record, including original commit hashes from both implementation tracks.

## Development approach

- Small, descriptive commits and incremental improvements driven by real household use.
- AI-assisted implementation with human-directed product decisions, architecture and feedback.
- JavaScript syntax checks on application changes; device testing is iterative rather than a comprehensive automated browser test suite.
- Shared backend and client-side preferences kept separate to support multiple users and devices.

## Screenshots

Planned documentation images: Today checklist, calendar, member selector, chat and home screen widget. Screenshots will use fictional demonstration data rather than private household content.

## Roadmap

- Complete reproducible database migrations and deployment instructions.
- Automated browser and household-isolation tests.
- Household data export and backup controls.
- Calendar import/export and recurring appointments.
- Multi-member assignment support in the Scriptable widget.
- Public demo screenshots with synthetic household data.

## Credits

Design and development: [Jacob Bennett](https://github.com/thejacobbennett), with ChatGPT as an AI coding assistant.

© 2026 Jacob Bennett.
