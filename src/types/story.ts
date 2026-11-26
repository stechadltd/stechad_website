export type StoryZoneId = 'diagnosis' | 'security-vault' | 'cloud-core' | 'emea-bridge';

export interface StoryChapter {
  chapterNumber: number;
  zone: StoryZoneId;
  eyebrow: string;
  title: string;
  narrative: string;
  solutionHighlight: string;
  focusServiceSlug: string;
  focusServiceTitle: string;
  visualCueLabel: string;
}

export interface StoryOutcomeStat {
  metric: string;
  label: string;
}

export interface GeneratedServiceStory {
  storyTitle: string;
  executivePitch: string;
  industryLabel: string;
  regionLabel: string;
  matchedSectorSlug: string;
  matchedCaseStudySlug: string;
  recommendedServiceSlugs: string[];
  projectedOutcomes: StoryOutcomeStat[];
  chapters: StoryChapter[];
  generatedBy: 'gemini-4-hydrogen' | 'blueprint-preset';
}

export interface StoryGenerationRequest {
  industry: string;
  companySize: string;
  region: string;
  challenge: string;
  visitorGoal?: string;
}

export interface StoryQaRequest {
  question: string;
  storyContext: {
    storyTitle: string;
    industryLabel: string;
    regionLabel: string;
  };
}

export interface StoryQaResponse {
  answer: string;
  targetZone: StoryZoneId;
  suggestedServiceSlug: string;
  suggestedServiceTitle: string;
  suggestedCtaLabel: string;
}
