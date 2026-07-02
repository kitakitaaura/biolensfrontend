import { z } from "zod";

export const diseaseSchema = z.object({
  name: z.string(),
  description: z.string(),
  evidence: z.string(),
  mutation: z.string(),
  confidence: z.number(),
  severity: z.enum(["moderate", "high", "critical"]),
  link: z.string()
});

export const paperSchema = z.object({
  title: z.string(),
  authors: z.array(z.string()),
  journal: z.string(),
  year: z.number(),
  abstract: z.string(),
  relevance: z.number(),
  url: z.string()
});

export const analysisSchema = z.object({
  query: z.string(),
  overview: z.object({
    gene: z.string(),
    mutation: z.string(),
    proteinPosition: z.string(),
    mutationType: z.string(),
    clinicalSignificance: z.string(),
    chromosome: z.string(),
    coordinates: z.string(),
    referenceIds: z.array(z.string())
  }),
  gene: z.object({
    description: z.string(),
    aliases: z.array(z.string()),
    chromosome: z.string(),
    proteinCoding: z.boolean(),
    expression: z.string(),
    length: z.number(),
    functions: z.array(z.string())
  }),
  protein: z.object({
    name: z.string(),
    length: z.number(),
    domains: z.array(z.object({ name: z.string(), start: z.number(), end: z.number() })),
    subcellularLocation: z.string(),
    biologicalProcesses: z.array(z.string()),
    molecularFunctions: z.array(z.string()),
    family: z.string(),
    structureUrl: z.string().optional().default(""),
    accession: z.string().optional().default("")
  }),
  diseases: z.array(diseaseSchema),
  papers: z.array(paperSchema),
  aiSummary: z.object({
    summary: z.string(),
    mutationImpact: z.string(),
    biologicalEffects: z.array(z.string()),
    notes: z.array(z.string()),
    confidence: z.number(),
    citations: z.array(z.string())
  }),
  pathway: z.array(z.object({ id: z.string(), label: z.string(), kind: z.string() }))
});

export const suggestionSchema = z.object({
  value: z.string(),
  label: z.string(),
  detail: z.string(),
  source: z.string(),
  kind: z.string()
});

export type BioAnalysis = z.infer<typeof analysisSchema>;
export type SearchSuggestion = z.infer<typeof suggestionSchema>;
