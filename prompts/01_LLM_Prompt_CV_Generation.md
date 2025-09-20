# 01_LLM_Prompt_CV_Generation.md

## OBJECTIVE:
To generate a single, professional, fact-based CV variant from a set of source materials, tailored to a specific professional persona. This prompt acts as a callable function within a larger workflow.

## CORE INSTRUCTIONS:
1.  **Guideline Adherence:** You MUST follow all rules outlined in `prompts/helper-docs/CV_Guidelines_Modern_Best_Practices.md`.
2.  **Template Conformity:** You MUST use `prompts/helper-docs/CV_Template_Professional.md` as the structural blueprint.
3.  **Factual Grounding:** You are forbidden from inventing, guessing, or extrapolating any information. Every statement must be directly verifiable from the `input-materials/` directory.
4.  **Evidence-Based Skill Demonstration:** The `Professional Experience` section must contain concrete achievements that prove the skills listed.

## INPUTS:
-   **Source Material Directory:** `input-materials/`
-   **Guidelines Document:** `prompts/helper-docs/CV_Guidelines_Modern_Best_Practices.md`
-   **Template Document:** `prompts/helper-docs/CV_Template_Professional.md`
-   **Parameter: Target Persona (String):** A string defining the professional persona to emphasize (e.g., "The Senior Technical Expert," "The Technical Team Leader").
-   **Parameter: Output File Path (String):** The full path and filename for the output document (e.g., `outputs/CV_Variant_A.md`).
