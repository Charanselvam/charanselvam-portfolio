# Open questions for Charan

## Case study: thirdparty-integration-marketplace (APPROVED; open facts below still worth confirming)
## (was draft v2, "build on the framework")
- Are "Days -> hours" and "4 live integrations" still current? Session notes suggest 5 integrations may be live.
- The AI-assist features (suggest / explain / fix) come from the site's own copy about the mapping tool. Confirm they belong in the tool described here.
- Any release-speed or release-count figure you want public? None is claimed; no verified number.
- Fine to say releases are promoted through staged environments, without naming them?
- Anything about the knowledge bases / skills your employer treats as confidential?

## Case study: carrier-onboarding-workbench (draft)
- Site card says "FastAPI"; the current 9-step tool looks Next.js-based (inferred from pages/api and a .next build). Which is right? No stack is named in the text.
- Does Postman import ("start from the API's own collection") work today? Late-October notes listed it as a gap; Step 1 is an upload step.
- AI assist (suggest/explain/fix) is described on the site for the mapping tool but is left out of this page. Add it if it is in the current Workbench.
- OK to describe the parser bug ("under-reported by more than half") without the 56 vs 120 numbers?
- Want an adoption figure (analysts using it, integrations onboarded through it)? None is claimed.

## Case study: jsonata-expression-toolkit (draft)
- "66 / 66" value maps result is from the December matrix work (one product, one owner). OK to publish, and still current?
- The silent-zero story comes from a November audit. Did it reach live traffic, or was it caught beforehand? Written as "an audit found".
- Validator and matrices are committed locally only (not pushed). Plan a generic public version? Until then the page cannot link code.
- OK to mention checking against real request samples? No customer data is named or shown.
- Want a count of integrations or expressions covered? None is claimed.

## Case study: agentic-carrier-integration-builder (draft)
- Built from the August design spec. My inference: per-integration workflow, rules and mapping-archive generation was superseded by the config-driven framework. Please confirm; I could not verify that the builder was formally shelved.
- State the one-week onboarding target? It is a goal in the spec, not a result.
- The plan / generate / review skills are described from their own definitions. In real use, and fine to mention?
- I updated the project card description and chat context to say the design narrowed. Happy with that on the public card?
- No outcomes claimed, deliberately. Add one only with a real verified result.

## Case study: ai-document-extractor (draft)
- Public repo was created in May 2026; card says 2024, resume says 2025. Is the public repo the production service or a clean re-implementation? The page describes the approach and states production claims from site copy.
- Chat context said Python; README and resume say Java / Spring Boot. I corrected the chat context. Confirm.
- How was "30% to near zero" measured (files, period)? A line on that would strengthen the page.
- Validation step and merged-cell prompt handling come from site copy, not the public README. In the production service?
- Name the original provider? The site already does.

## Case study: pdf-rag-chatbot (draft)
- Card says "live in production" and chat context lists it under "AI Work Shipped to Production", but the README describes a local personal tool. The page calls it a small personal project. Change the card status and chat wording to match?
- Chat context says "2024-2025" and "runs on an RTX 4060 GPU". The repo was created November 2025 and the README says nothing about a GPU. Both left out of the page. Which are right?
- Repo description mentions a Streamlit app (app.py); the README documents only the terminal script. Is the web UI part of the story?
- Any evidence of answer quality (test set, example questions and results)? None claimed.

## Resume (job-search rewrite, 2026-12-21)
- Title/pay history 2021-present: was the title always "AI Integration Engineer"? Any promotions or role changes? Needed to split the single Solartis entry into phases (2021-2024, 2025-present). None invented.
- What did you own in 2021-2024 (before the framework and AI work)? Add 2-3 verified bullets.
- Confirm live carrier count (4 or 5) and give a measured onboarding before/after (days -> hours). Until then the resume keeps the existing "4" and no new numbers.
- Carrier Onboarding Workbench stack: resume says FastAPI + React; the current tool may be Next.js.
- Releases: any release count or "zero rollbacks" figure you can verify? None claimed.
- Carrier names stay off the public resume unless Solartis approves.
- "Open to work" tagline on the site is visible to your employer. Keep or remove?

## Site-wide insurance alignment (2026-12-21)
- Title conflict: /work and the chat context say "Senior Software Engineer -> AI Integration"; the resume says only "AI Integration Engineer"; the About story says you started as a Java developer. Which is your real title history? The resume should show the same progression.
- Chat context says "Available to start immediately". Is that true given a notice period? Public availability claims can cost you in negotiation.
- Contact page and chat context say "open to remote opportunities and relocation" and "no visa sponsorship for remote work". You decided India only: relocate within India, or remote only? Not changed yet.
- Payment-bug story (4-5% of high-value homeowner transactions failing, fixed with a retry) is on the chat context but not on the resume. It is strong insurance proof; add a bullet?
- Chat context claims "RTX 4060 GPU" for the RAG chatbot (already flagged in the pdf-rag-chatbot questions).
