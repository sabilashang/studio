---
name: animation-system
description: Use when adding transitions, gestures, springs, layout animations, or micro-interactions in React Native/Expo; when motion feels janky, inconsistent, or heavy on the JS thread.
---

## Purpose

Keep motion aligned with **premium-ui**: smooth, purposeful, hierarchy-supporting, not noisy.

## When to use

- Adding transitions, gestures, springs, layout animations, or micro-interactions in React Native/Expo.
- When motion feels janky, inconsistent, or heavy on the JS thread.

## Rules

- Prefer **Reanimated** + **Gesture Handler** for interactions that must run off the JS thread when the stack includes them.
- Use **springs** with consistent damping/stiffness tokens across the app; avoid one-off magic numbers unless documented.
- **Layout animations**: animate size/position changes that help users track continuity; avoid animating large lists unnecessarily.
- Measure jank on low-end devices when animating shadows, blurs, or large images.
- Reduce work during animation: minimize re-renders, memoize animated styles.
- Honor **reduced motion** when the platform/API exposes it; provide instant state change as fallback.

## Anti-patterns

- Animating large lists or heavy shadows without measuring impact.
- Gesture handlers that conflict with scroll views without explicit cancel/fail handling.
- Ignoring reduced-motion preferences.

## QA checklist

- [ ] No gesture conflicts with scroll views; cancel/fail states settle visually.
- [ ] Reduced motion path verified where applicable.
- [ ] Motion still reads clearly on a low-end device spot-check when feasible.
