---
name: product-discovery
description: Turn an explicitly requested portfolio change into a bounded, evidence-backed product brief before design or implementation. Use when the request is ambiguous, spans multiple user-visible behaviors, or asks to define/rethink a V2 capability.
---

# Product Discovery

## Purpose
Clarify the user problem, scope, and evidence for a portfolio change without inventing requirements or starting implementation prematurely.

## Inputs
- User request and stated outcomes, constraints, audience, or deadline.
- Relevant current application behavior and content, as evidence rather than assumed V2 requirements.
- Approved design-system artifacts, if present.
- Existing decisions or user approvals available in conversation or repository.

## Workflow
1. Restate the user-visible outcome and identify what is explicitly in scope.
2. Inspect only relevant current code, content, and project guidance. Separate verified facts from assumptions and stale documentation.
3. Identify affected audiences, key tasks, success signals, edge cases, and dependencies that materially shape scope.
4. Resolve unknowns from repository/session evidence where possible; ask only when an unresolved choice changes behavior or design direction.
5. Produce a concise brief with goals, non-goals, constraints, acceptance criteria, and open decisions. Do not implement unless already authorized.

## Expected output
A short, reviewable product brief. For a small, clear request, provide it inline and proceed only within stated scope. For larger work, identify decisions requiring user input.

## Validation and quality criteria
- Every requirement traces to the user request, an approved decision, or verified current behavior explicitly retained by the user.
- Assumptions are labeled; personal facts, metrics, and behavior are not fabricated.
- Acceptance criteria describe observable outcomes and relevant failure or empty states.
- Scope is implementable and non-goals prevent feature creep.

## Approval boundaries
- Ask before treating a proposed feature, user-facing copy, personal claim, or product direction as decided when not specified.
- Ask before materially expanding scope or replacing existing functionality.
- Inspection and drafting need no approval; do not implement an unapproved proposal.
