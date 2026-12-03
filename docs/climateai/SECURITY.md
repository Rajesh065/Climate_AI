# Add ClimateAI Security Review Guidelines

## Purpose

Document security considerations for future application development.

## Project Context

This guide documents the ClimateAI application. The project uses Next.js App Router, React, TypeScript, and Tailwind CSS. Its existing interface includes sustainability dashboards, carbon tracking, renewable energy, AI insights, reporting, settings, and informational pages.

## Guidance

- Recommend validating all user-controlled input.
- Explain safe handling of environment variables and secrets.
- Recommend keeping dependencies updated.
- Document the need for authorization checks before adding organization data access.
- Recommend reviewing external integrations and avoiding sensitive data in logs.

## Review Checklist

- [ ] Confirm the guidance matches the current application implementation.
- [ ] Review relevant routes and shared components before changing behavior.
- [ ] Keep sample or illustrative values distinct from verified operational data.
- [ ] Validate changes with the project's available lint and build scripts.
- [ ] Update this document when the related implementation changes.

## Scope and Limitations

This document describes development and usage considerations. It does not claim that integrations, persistence, external certifications, regulatory compliance, or production model services exist unless they are independently implemented and verified in the application.

