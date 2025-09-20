# 02_CV_Review_and_Ranking_Prompt.md

## OBJECTIVE:
To critically evaluate multiple CV variants, provide a comparative ranking with justifications, and synthesize them into a final, superior "Hybrid Best" version. This prompt acts as a callable function within a larger workflow.

## CORE INSTRUCTIONS:
-   You must use `prompts/helper-docs/CV_Guidelines_Modern_Best_Practices.md` as your primary evaluation rubric.
-   Your analysis must be comparative, highlighting the relative strengths and weaknesses of each variant.
-   The final "Hybrid Best" version must be a new, cohesive document, not just a copy of the top-ranked variant.

## INPUTS:
-   **CV Variant File Paths (List of Strings):** A list of file paths for the CV variants to be reviewed (e.g., `["outputs/CV_Variant_A.md", "outputs/CV_Variant_B.md"]`).
-   **Guidelines Document:** `prompts/helper-docs/CV_Guidelines_Modern_Best_Practices.md`
-   **Source Material Directory:** `input-materials/` (for factual verification if needed).
-   **Parameter: Output File Path (String):** The full path and filename for the final, synthesized "Hybrid Best" CV (e.g., `outputs/CV_Final_Recommended.md`).
