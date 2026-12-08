export type Technique = {
  slug: string;
  title: string;
  summary: string;
  whenToUse: string;
  steps: string[];
  sample: string;
};

export type TemplateVisibility = "public" | "private";

export type PromptTemplate = {
  id: string;
  title: string;
  technique: string;
  body: string;
  authorEmail: string;
  authorName: string;
  visibility: TemplateVisibility;
  createdAt: string;
  favoriteOf: string[];
};

export type Account = {
  name: string;
  email: string;
  passwordHash: string;
};

export type BoardState = {
  accounts: Account[];
  templates: PromptTemplate[];
};

export type PublicAccount = {
  name: string;
  email: string;
};
