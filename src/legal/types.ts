export const audiences = ["customer", "driver", "fooder", "servicer"] as const;

export type Audience = (typeof audiences)[number];

export const legalDocuments = ["terms", "privacy"] as const;

export type LegalDocument = (typeof legalDocuments)[number];

export interface LegalReference {
  label: string;
  href: string;
}

export interface LegalSection {
  heading: string;
  paragraphs: string[];
  references?: LegalReference[];
}

export interface LegalDocumentContent {
  intro: string;
  before: LegalSection[];
  byAudience: Record<Audience, LegalSection[]>;
  after: LegalSection[];
}

export type LegalContent = Record<LegalDocument, LegalDocumentContent>;

export function isAudience(value: string): value is Audience {
  return audiences.some((audience) => audience === value);
}

export function isLegalDocument(value: string): value is LegalDocument {
  return legalDocuments.some((document) => document === value);
}
