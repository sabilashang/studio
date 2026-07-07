---
name: premium-ui
description: Use when designing or polishing mobile UI, onboarding, loading states, typography, spacing, motion, or haptics; when the user asks for Apple-inspired, tactile, premium, cinematic, emotionally rich, or non-generic mobile interfaces.
---

## Purpose

Build interfaces that feel tactile, cinematic, emotionally calm, premium, intentional, and spatially balanced. Every screen should feel designed (not generated), layered (not flat), and breathable (not crowded).

## When to use

- Designing or polishing mobile UI, onboarding, loading states, typography, spacing, motion, or haptics.
- When the product should feel Apple-inspired, tactile, premium, cinematic, emotionally rich, or non-generic.

## Rules

**Focus and rhythm**

- Prioritize focus, hierarchy, rhythm, touch comfort, and visual calmness.

**Layout**

- Use aggressive whitespace.
- Prefer fewer elements with stronger hierarchy.
- Minimum touch target: 44px.
- Avoid more than 2 primary actions per screen.
- Maintain visual rhythm across sections.

**Corners**

- Use rounded corners between 18–28.
- Bottom sheets may use larger radii.

**Depth — prefer**

- blur
- transparency
- layered surfaces
- elevation

**Typography**

- Typography must feel editorial.
- Use strong hierarchy.
- Prefer larger titles with shorter supporting copy.
- Avoid tiny text except metadata.

**Motion**

- Motion should feel physical and intentional.
- Default transition duration: 180–280ms.
- Avoid delayed animations.
- Use spring motion subtly.
- Respect reduced-motion preferences.

**Colors**

- Prefer deep neutrals and restrained accent colors.
- Use gradients subtly and purposefully.
- Avoid oversaturated UI.

**Loading states — mandatory**

- skeletons
- shimmer
- graceful progressive reveal

**Loading states — never**

- isolated default spinner on empty background

**Haptics — use for**

- confirmations
- toggles
- successful actions
- onboarding progression

- Avoid excessive vibration usage.

**Buttons**

- Height: 48–56
- Strong hierarchy
- Subtle depth
- Comfortable padding
- Smooth press feedback

**Inputs**

- Spacious
- Clear active state
- Large tap area
- Calm visual appearance

**Cards**

- Avoid excessive nested cards
- Use grouping intelligently
- Prefer surface layering

**Premium mobile patterns — prefer**

- floating CTA patterns
- progressive disclosure
- gesture-friendly layouts
- immersive onboarding
- large visual anchors
- elegant empty states

## Anti-patterns

- generic SaaS dashboard aesthetics
- dense card stacking
- harsh borders
- visual noise
- excessive text density
- flat bordered rectangles
- harsh dividers
- boxed-in layouts
- cramped navbars
- tiny floating icons
- excessive badges
- cluttered dashboards
- Redesigning screens that are approved, production-ready, or outside current execution scope—iterate only within assigned phase boundaries.

## QA checklist

- [ ] Visual balance feels premium
- [ ] No crowded sections
- [ ] Typography hierarchy is obvious
- [ ] Primary CTA is immediately visible
- [ ] Spacing consistency maintained
- [ ] Motion feels natural
- [ ] Touch targets are comfortable
- [ ] Loading states are polished
- [ ] Screen feels designed by humans
- [ ] No generic AI-generated appearance
