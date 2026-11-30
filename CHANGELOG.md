# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.7.3] - 2026-11-30

### Removed

- The "Meet the team" card of the team section. It repeated the About the Team video that is already in the videos section, so the team section now shows only its introduction and the five members.

## [0.7.2] - 2026-11-30

### Fixed

- The "Meet the team" card of the team section was an empty grey box. It now shows the thumbnail of the About the Team video, with its play button and text over it, and still takes the visitor to the videos section.

## [0.7.1] - 2026-11-30

### Fixed

- The two videos of the landing page showed an empty box in some browsers. Each video now shows its YouTube thumbnail with a play button, loads the player from `youtube.com` only when the visitor presses play, and has a "Watch on YouTube" link below its caption, in English and Spanish.

## [0.7.0] - 2026-11-29

### Changed

- The product section shows six new screens of the web application `v0.7.1` with its demonstration data: overview, bookings, booking detail with the messages to the guest, room availability, inventory and access control. The captions are in English and Spanish.
- Every link to the web application (sign in, each plan's sign-up, the product action and the footer) opens the version published on GitHub Pages, `https://team-coworkers.github.io/hostera-frontend/`, instead of the one on Render.

### Verified

- No horizontal overflow on the homepage, sales and terms pages at 360, 390, 768 and 1280 px, in English and Spanish; the mobile menu opens with its links and the sign-in action.

## [0.6.2] - 2026-11-14

### Added

- The About the Product video (YouTube `dwmTRPz5aHo`) is embedded in the videos section next to the About the Team video.

## [0.6.1] - 2026-11-14

### Added

- The About the Team video (YouTube `BBDl29vUedM`) is embedded in the videos section, so the section, its menu link and the team section's video card are now visible. The About the Product video stays hidden until its ID is available.

### Fixed

- A single video takes half of the row on desktop instead of the full width; on screens narrower than 900 px each video takes the full width.

## [0.6.0] - 2026-11-14

### Added

- Videos section with the About the Product and About the Team YouTube embeds. Their IDs live only in `VIDEO_IDS` at the top of `js/videos.js`; while an ID is empty its video stays hidden, and the section, its menu link and the team section's video card stay hidden until at least one video has an ID.
- The product section shows four screens of the published web application (overview, bookings, access control and inventory) with their demonstration data, captions in English and Spanish, and an action that opens the web application.
- Every footer (homepage, sales and terms) shows a contact block with the sales contact page, the web application and the Team Coworkers GitHub organization, with English and Spanish labels and accessible names.

### Changed

- The navigation toggle announces whether it opens or closes the menu, returns the focus to itself when the menu closes with Escape, and closes the menu when the layout changes to desktop.
- The product section no longer shows a video placeholder that did nothing; the team section only shows its video card when the team video is available.

### Verified

- No horizontal overflow on the homepage, sales and terms pages at 360, 768 and 1280 px, in English and Spanish, and the mobile menu opens and closes.

## [0.5.1] - 2026-10-09

### Changed

- The sign-in link and the Starter and Professional actions open the web application published on Render, `https://team-coworkers-hostera-web.onrender.com/`, next to its demonstration API.

## [0.5.0] - 2026-10-08

### Changed

- Each segment's call-to-action opens its view in the Hostera web application: the independent-hotel path, the Starter plan and the closing action open the account creation view with Starter selected (`/sign-up?plan=starter`), and the small-chain path and the Professional plan open it with Professional selected (`/sign-up?plan=professional`).
- The Sign in link of every page opens the web application's sign-in view (`/sign-in`).
- The README and the US003, US004 and US006 scenarios describe the new destinations.

## [0.4.0] - 2026-10-08

### Added

- English and Spanish sales contact page for hotel groups, reachable from the plans and the closing section.
- Sign-in link to the Hostera web application in the homepage, sales and terms headers, including the mobile menu.
- Monthly cost estimate for the Professional plan, calculated from the number of rooms.
- Canonical, Open Graph, keyword and author metadata on the homepage, sales and terms pages, with the keywords translated to Spanish.

### Changed

- The entry plan is presented as Starter at S/39 per property per month, and Professional at S/8 per room per month; Enterprise remains the sales-led option for large hotel groups.
- The Starter and Professional buttons and the closing action open the Hostera web application.
- The Spanish variant is declared as Latin American Spanish (`es_419`).
- The shared plans stylesheet is renamed from `plan-free.css` to `plans.css`.
- The README and the user stories describe the current plans.

## [0.3.0] - 2026-09-19

### Changed

- Replaced the former publisher identity with Team Coworkers across the landing page, terms, translations, project metadata, user stories, license, and documentation.
- Confirmed the current five-person Team Coworkers roster in the published team section.

## [0.2.1] - 2026-09-16

### Changed

- README now describes this repository as the Hostera landing page, what the site includes, and how to serve it locally.

## [0.2.0] - 2026-09-16

### Added

- English and Spanish Terms and Conditions, with EN/ES switching on that page.

### Changed

- Terms header and language control now match the landing-page header.

### Fixed

- In-page section links work on GitHub Pages without a second click.

## [0.1.0] - 2026-09-16

### Added

- English landing page for Hostera with the hotel-operations proposition, dashboard preview, and problem-and-solution story.
- Primary navigation, footer, Terms and Conditions page, and a mobile menu.
- Independent-hotel, small-chain, and hotel-group pathways with Free, Professional, and Enterprise plans.
- Sales contact step for the Enterprise path, plus closing Start for free and Talk to sales actions.
- Connected-operations benefits, four-step operating flow, product and team sections, and an expandable FAQ.
- In-place English and Spanish copy switching, including return from the terms page.
- Page motion with GSAP: hero dashboard reveal, scroll-driven section lists, and in-page scroll under the sticky header.

### Fixed

- Language switch no longer blanks the page.
- Responsive layout for hero, pathways, plans, media, and the header.
- Dashboard preview keeps full width and clips only at the bottom.
- Team portraits use compact cards on small screens and stay aligned when the photo sits on the right.
- Discover Hostera and Meet the team remain static placeholders without playable clips.
- EN/ES control stays in a fixed slot with designed spacing, and primary nav is centered between the logo and that cluster.
