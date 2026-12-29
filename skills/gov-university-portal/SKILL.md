---
name: gov-university-portal
description: Use when building Vietnamese University Student Portals, credit timetables, GPA transcripts, tuition estimators, and faculty directories with Gov UI.
---

# University Portal & Credit Training Patterns

1. Set `<GovProvider defaultTheme="university">` for academic navy `#0F3D7A` left-striped cards and clean `#F4F7FC` canvas.
2. Combine `<AcademicScheduleGrid />`, `<StudentTranscriptTable />` (MOET 10-point → letter grade → 4.0 GPA scale), `<FeeScheduleTable />`, `<DepartmentDirectory />`, and `<AiAgentCard />`.
3. Always format Student IDs, course codes (`INT3306`), credits, GPAs (`3.63`), and tuition VND with `.gov-tabular`.
