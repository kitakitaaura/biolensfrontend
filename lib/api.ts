import axios from "axios";
import { analysisSchema, suggestionSchema, type BioAnalysis, type SearchSuggestion } from "./schemas";

const baseURL = (process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:8000").replace(/\/$/, "");

export async function fetchAnalysis(query: string): Promise<BioAnalysis> {
  const response = await axios.get(`${baseURL}/api/analyze`, { params: { q: query } });
  return analysisSchema.parse(response.data);
}

export async function fetchSuggestions(query: string): Promise<SearchSuggestion[]> {
  const response = await axios.get(`${baseURL}/api/suggest`, { params: { q: query } });
  return suggestionSchema.array().parse(response.data);
}
