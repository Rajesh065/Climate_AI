# Add ClimateAI Frontend Performance Guidelines

## Purpose

Define practical performance checks for the Next.js frontend.

## Project Context

This guide documents the ClimateAI application. The project uses Next.js App Router, React, TypeScript, and Tailwind CSS. Its existing interface includes sustainability dashboards, carbon tracking, renewable energy, AI insights, reporting, settings, and informational pages.

## Guidance

- Recommend measuring route loading and interaction responsiveness.
- Explain the value of limiting unnecessary client-side JavaScript.
- Recommend reviewing large generated modules and import patterns.
- Document image, font, and CSS loading considerations.
- Recommend running production builds and checking browser performance.

## Review Checklist

- [ ] Confirm the guidance matches the current application implementation.
- [ ] Review relevant routes and shared components before changing behavior.
- [ ] Keep sample or illustrative values distinct from verified operational data.
- [ ] Validate changes with the project's available lint and build scripts.
- [ ] Update this document when the related implementation changes.

## Scope and Limitations

This document describes development and usage considerations. It does not claim that integrations, persistence, external certifications, regulatory compliance, or production model services exist unless they are independently implemented and verified in the application.

