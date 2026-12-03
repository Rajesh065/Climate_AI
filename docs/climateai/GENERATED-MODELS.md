# Document ClimateAI Generated Model Library

## Purpose

Explain the organization and maintenance considerations for generated TypeScript modules.

## Project Context

This guide documents the ClimateAI application. The project uses Next.js App Router, React, TypeScript, and Tailwind CSS. Its existing interface includes sustainability dashboards, carbon tracking, renewable energy, AI insights, reporting, settings, and informational pages.

## Guidance

- Document the src/lib/generated directory.
- Describe the climateModel, forecast, optimizer, and constants module filename families.
- Explain why generated files should be treated differently from hand-maintained code.
- Recommend identifying the generation process before editing generated output.
- Recommend type checking and regression testing after model-library changes.

## Review Checklist

- [ ] Confirm the guidance matches the current application implementation.
- [ ] Review relevant routes and shared components before changing behavior.
- [ ] Keep sample or illustrative values distinct from verified operational data.
- [ ] Validate changes with the project's available lint and build scripts.
- [ ] Update this document when the related implementation changes.

## Scope and Limitations

This document describes development and usage considerations. It does not claim that integrations, persistence, external certifications, regulatory compliance, or production model services exist unless they are independently implemented and verified in the application.

