---
title: Policy Diff Engine
subtitle: Comparing Policy Documents Over Time, Grouped by Department
description: Architected and mentored a junior developer through building a backend that compares policy documents over time, groups changes by department, and ships deltas as PDF reports
category: Enterprise Development
heroTitle: Policy Diff Engine
heroSubtitle: Architecture Guidance and Mentorship
technologies:
  - Python
  - Document Diffing
  - PDF Generation
  - Azure
duration: Vizius engagement, 2025-2026
status: completed
challenge: "A client needed a way to track how policy documents changed over time: which specific provisions changed, grouped in a way that mattered to the department responsible for each policy area. The engineer building it needed architectural guidance more than a finished spec."
solution: I gave architecture and design mentorship to a junior developer building the diff engine's backend. We settled the approach for comparing policy document versions, grouping detected changes by department, and generating PDF delta reports, and the junior engineer owned the implementation.
results: The junior developer shipped a working policy diff engine that compares document versions, groups the resulting changes by department, and generates PDF delta reports. The architecture held up as the engineer implemented it independently.
techStack: Python for the comparison and reporting logic, a document-diffing approach tuned for policy-document structure, PDF generation for the delta reports, and Azure for hosting.
architecture: "A comparison pipeline that treats a policy document as structured content. It diffs at the provision level, so a change report reads \"Section 4.2 changed\" and avoids an unreadable line-by-line text diff. It then groups the resulting changes by the department each policy area belongs to before generating the PDF report."
lessons: The most valuable work on this project was the set of architecture decisions that kept a junior developer from building a generic diff tool that would have produced unreadable output. Mentorship on the "why" of an approach, along with the "what," let someone else ship it correctly without me in the loop for every decision.
---

# Policy Diff Engine

## Project Overview

This engagement was architecture and mentorship. I helped a junior developer design and build a backend that compares policy documents over time and reports the changes in a way that is useful to the people who have to act on them.

## The Challenge

- **Naive Diffing Produces Noise**: A generic line-by-line text diff on a policy document is close to unreadable, and reformatting alone can make it look as if everything changed
- **Department Relevance**: Changes needed to be grouped by the department whose policy area they belonged to, and an undifferentiated list would not serve
- **Junior Developer, Senior Problem**: The engineer building this needed architectural direction on how to approach the comparison problem, along with a spec to implement

## Technical Solution

### Structure-Aware Comparison
The architecture compared the document at the level of its actual structure, sections and provisions. A detected change reads as "this specific provision changed" and spares the reader a wall of reformatted text.

### Department-Grouped Reporting
Changes are grouped by the department responsible for the relevant policy area before the report is generated. A reader gets a report for their part of the organization and skips the entire document's changelog.

### Mentorship-Led Implementation
My role was architecture and design guidance: the comparison approach, the grouping logic, and the report structure. The junior developer owned and shipped the implementation.

## Results and Impact

- A working diff engine that produces department-relevant, readable change reports from document versions
- A junior developer who shipped it independently, with the architecture holding up under real implementation
- A repeatable comparison approach that generalizes to policy documents beyond the first set it was built for

## Key Learnings

Some of the highest-leverage work is architecture and mentorship, and none of it is code I write myself. The diff engine's value came from deciding *how* to compare documents (by structure, as sections and provisions) before any implementation started. Getting that decision right up front let someone else build it correctly.
