export interface ProcessStep {
  title: string;
  description: string;
}

export const processSteps: ProcessStep[] = [
  {
    title: "Understand",
    description:
      "Clarify the problem, the users, and the constraints before writing code.",
  },
  {
    title: "Design",
    description:
      "Map the data flow, database schema, and API contracts before implementation.",
  },
  {
    title: "Build",
    description:
      "Implement frontend and backend in small, testable increments.",
  },
  {
    title: "Integrate",
    description:
      "Connect the interface, API, database, and any external systems.",
  },
  {
    title: "Test",
    description:
      "Verify core flows, handle edge cases, and fix what breaks.",
  },
  {
    title: "Deploy",
    description:
      "Ship the application, observe how it behaves, and iterate from there.",
  },
];
