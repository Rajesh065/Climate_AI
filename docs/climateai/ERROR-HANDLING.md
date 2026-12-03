# Document ClimateAI Error Handling Practices

## Purpose

Describe error handling expectations for forms, routes, and future data integrations.

## Project Context

This guide documents the ClimateAI application. The project uses Next.js App Router, React, TypeScript, and Tailwind CSS. Its existing interface includes sustainability dashboards, carbon tracking, renewable energy, AI insights, reporting, settings, and informational pages.

## Guidance

- Recommend clear validation messages for invalid user input.
- Explain how loading, empty, success, and error states should be distinguished.
- Recommend safe handling of failed external requests.
- Document avoiding exposure of internal errors or secrets to users.
- Recommend logging enough context for diagnosis without sensitive information.

## Review Checklist

- [ ] Confirm the guidance matches the current application implementation.
- [ ] Review relevant routes and shared components before changing behavior.
- [ ] Keep sample or illustrative values distinct from verified operational data.
- [ ] Validate changes with the project's available lint and build scripts.
- [ ] Update this document when the related implementation changes.

## Scope and Limitations

This document describes development and usage considerations. It does not claim that integrations, persistence, external certifications, regulatory compliance, or production model services exist unless they are independently implemented and verified in the application.

