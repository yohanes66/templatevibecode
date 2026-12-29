# Tunas design and QA

## Art direction

Original explorer Piko with six expressive poses, cohesive matte-clay object art, a cool paper-like canvas, custom wordmark, cobalt controls and amber primary hero action, subject-specific accent hues, and hand-drawn faceted XP and star tokens with illustrated navigation. Generated illustrations were extracted from complete connected alpha silhouettes (including star tip and separated accents), with transparent safety padding, then optimized as WebP sprites. Piko is not based on an existing branded mascot. The Indonesian UI uses Bricolage Grotesque for headlines and Nunito for body text, readable type, substantial hit targets, clear selection and feedback, and no punitive countdown or heart-loss mechanics.

## Motion

Idle breathing, pose changes, a selectable mascot greeting, active path halo, pressed controls, progress bars, question transitions, count-piece entry, matching/ordering, feedback, celebration, reward claim and theme change. CSS transforms prioritize low-cost animation; reduced-motion settings and system preferences disable decorative animations and stagger delays. No music or protected sounds.

## Quality checks

- Standalone dependency install and production TypeScript/Vite build.
- Home, Explore, Lessons, Missions, Collection, Profile at 320, 360, 393, 768 and 1440 px in both themes.
- Choice, matching and order questions; correct/wrong feedback, hints, unlocks, repeat, points, badges, reward claims, profile editing, theme/motion preferences, and persistence, interrupted lesson recovery, and reset.
- Native touch/keyboard-friendly controls and dialog focus management. Generated illustrations are fitted without truncating their silhouettes.
- No network services or real student information; production deployment is static. Vite reports a size warning for the single entry because original WebP sprites are embedded to keep the gallery preview cache-safe; assets are optimized.
