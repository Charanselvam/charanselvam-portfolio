import type { CaseStudy } from './types';
import { thirdpartyIntegrationMarketplace } from './thirdparty-integration-marketplace';

/** Case studies keyed by project slug. Attached to projects in lib/content.ts. */
export const CASE_STUDIES: Record<string, CaseStudy> = {
  'thirdparty-integration-marketplace': thirdpartyIntegrationMarketplace,
};
