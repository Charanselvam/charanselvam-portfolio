import type { CaseStudy } from './types';
import { aiDocumentExtractor } from './ai-document-extractor';
import { agenticCarrierIntegrationBuilder } from './agentic-carrier-integration-builder';
import { carrierOnboardingWorkbench } from './carrier-onboarding-workbench';
import { jsonataExpressionToolkit } from './jsonata-expression-toolkit';
import { pdfRagChatbot } from './pdf-rag-chatbot';
import { thirdpartyIntegrationMarketplace } from './thirdparty-integration-marketplace';

/** Case studies keyed by project slug. Attached to projects in lib/content.ts. */
export const CASE_STUDIES: Record<string, CaseStudy> = {
  'thirdparty-integration-marketplace': thirdpartyIntegrationMarketplace,
  'carrier-onboarding-workbench': carrierOnboardingWorkbench,
  'jsonata-expression-toolkit': jsonataExpressionToolkit,
  'agentic-carrier-integration-builder': agenticCarrierIntegrationBuilder,
  'ai-document-extractor': aiDocumentExtractor,
  'pdf-rag-chatbot': pdfRagChatbot,
};
