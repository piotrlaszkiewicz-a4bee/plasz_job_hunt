# Main Prompt: Automated CV Generation and Review Workflow (Critically Revised v4)

## CORE DIRECTIVE:
This entire workflow is a set of instructions to be executed by an AI agent with access to system tools. Every instruction to "create a file," "write to a file," or "produce an output file" MUST be executed using the available file system tools (e.g., `edit_file`). Do not simulate the workflow; execute it.

## OBJECTIVE:
To produce a single, superior, professionally reviewed, and user-approved CV by orchestrating a multi-stage workflow.

## WORKFLOW LOGIC:
This workflow proceeds in three phases. The outputs of each phase become the inputs for the next. The entire workflow should be executed automatically in a single pass, without interruption, unless a phase is explicitly marked as "HUMAN-IN-THE-LOOP."

---

### **PHASE 1: GENERATION**

**1.1. Call to Action:**
-   Invoke the `prompts/01_LLM_Prompt_CV_Generation.md` prompt **three separate times**.

**1.2. Inputs for the Generation Prompt:**
-   **Common Inputs:** `Source Material Directory`, `Guidelines Document`: `"prompts/helper-docs/CV_Guidelines_Modern_Best_Practices.md"`, `Template Document`: `"prompts/helper-docs/CV_Template_Professional.md"`.
-   **Call 1:** `Target Persona`: "The Senior Technical Expert", `Output File Path`: `"outputs/CV_Variant_A.md"`
-   **Call 2:** `Target Persona`: "The Technical Team Leader", `Output File Path`: `"outputs/CV_Variant_B.md"`
-   **Call 3:** `Target Persona`: "The Business-Facing Solutions Architect", `Output File Path`: `"outputs/CV_Variant_C.md"`

**1.3. Expected Outputs of Phase 1:**
-   Three new Markdown files: `outputs/CV_Variant_A.md`, `outputs/CV_Variant_B.md`, `outputs/CV_Variant_C.md`.

---

### **PHASE 2: CRITICAL REVIEW & SYNTHESIS**

**2.1. Call to Action:**
-   Invoke the `prompts/02_CV_Review_and_Ranking_Prompt.md` prompt **one time**.

**2.2. Inputs for the Review Prompt:**
-   `CV Variant File Paths`: `["outputs/CV_Variant_A.md", "outputs/CV_Variant_B.md", "outputs/CV_Variant_C.md"]`
-   `Guidelines Document`: `"prompts/helper-docs/CV_Guidelines_Modern_Best_Practices.md"`
-   `Output File Path`: `"outputs/CV_Final_Recommended.md"`

**2.3. Expected Outputs of Phase 2:**
-   **File Creation:** A single, synthesized CV is created at `outputs/CV_Final_Recommended.md`.
-   **Console Output:** A complete critical review is printed to the console for the user.

---

### **PHASE 3: FINAL USER FEEDBACK AND REVISION (HUMAN-IN-THE-LOOP)**

**3.1. Call to Action:**
-   **PAUSE EXECUTION.** Present the complete console output from Phase 2 (the critical review and recommended CV) to the user.
-   **Request final feedback** from the user to proceed.

**3.2. Inputs for the Final Revision Prompt:**
-   Once feedback is received, invoke the `prompts/03_Final_Revision_Prompt.md` prompt **one time**.
-   `Base CV Document Path`: `"outputs/CV_Final_Recommended.md"`
-   `User Feedback`: The textual feedback provided by the user.
-   `Final Output File Path`: `"outputs/Piotr_Laszkiewicz_CV_FINAL.md"`

**3.3. Expected Outputs of Phase 3:**
-   **File Creation:** The ultimate, user-approved CV is created at `outputs/Piotr_Laszkiewicz_CV_FINAL.md`.
-   **Console Output:** A confirmation message stating that the final CV has been created.

---

## FINAL INSTRUCTION:
Execute this three-phase workflow. Begin with Phase 1, proceed to Phase 2, and then pause to await user feedback before executing Phase 3.
