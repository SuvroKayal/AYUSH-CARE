# Responsive review

The migrated AYUSH CARE preview was reviewed at desktop (1280×720), tablet (768×1024), and mobile (375×812) sizes across the patient kiosk, login, authority/Admin entry, and public landing routes.

| Viewport | Result |
|---|---|
| Desktop | The landing route now has a successful capture; the hero, CTAs, trust markers, and connected-care visual remain balanced and readable. Kiosk, login, and Admin entry also render correctly. |
| Tablet | The landing hero stacks into a comfortable composition with the connected-care visual below the CTA area. Kiosk consent controls and login role cards remain usable. |
| Mobile | The landing typography wraps without clipping, CTAs stack cleanly, and the hero remains scrollable. The kiosk language grid and login cards remain usable at phone width. |

The `/admin` alias intentionally presents the sandbox login gate when unauthenticated; the authenticated Admin workspace is available through the Admin role and `/authority` route. No production authentication bypass was introduced.
