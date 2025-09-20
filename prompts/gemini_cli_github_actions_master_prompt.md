# Master Prompt: Gemini CLI to GitHub Actions Implementation

## Executive Summary

This prompt guides the implementation of a complete Gemini CLI automation workflow from local testing to GitHub Actions deployment. Based on the latest Gemini CLI capabilities (as of September 2025), we'll create a POC that can execute AI-powered tasks both locally and in CI/CD pipelines.

## Platform Compatibility

This guide provides commands and scripts for multiple platforms:
- **Unix/Linux/macOS**: Uses bash scripts and standard Unix commands
- **Windows**: Uses PowerShell scripts and Windows-compatible commands
- **GitHub Actions**: Platform-agnostic YAML workflows that run on Ubuntu runners

Choose the appropriate commands for your operating system. All GitHub Actions workflows will work regardless of your local development platform.

## Research Findings Summary

**Current Gemini CLI Status** (September 2025):
- ✅ **Non-interactive mode**: Available via `gemini -p "prompt"` or `gemini --prompt "prompt"`
- ✅ **Output formatting**: `--output-format json` for structured output
- ✅ **GitHub Actions support**: Official `google-github-actions/run-gemini-cli` action available
- ✅ **Tool execution**: Built-in tools (file ops, shell, web fetch) with permission controls
- ✅ **System commands**: Available via `--yolo-mode` or custom `--allowed-tools` settings
- ⚠️ **Authentication**: API key-based authentication works in headless environments
- ⚠️ **Custom commands**: Some issues with slash commands in non-interactive mode (being fixed)

## Phase 1: Local Setup and Testing

### 1.1 Install and Configure Gemini CLI

**Unix/Linux/macOS:**
```bash
# Install Gemini CLI
npm install -g @google/generative-ai-cli

# Alternative: Use the official installer
curl -sSL https://gemini-cli.dev/install.sh | bash

# Verify installation
gemini --version

# Configure with API key (get from Google AI Studio)
export GEMINI_API_KEY="your-api-key-here"

# Test basic functionality
gemini -p "What is the capital of France?"
```

**Windows PowerShell:**
```powershell
# Install Gemini CLI
npm install -g @google/generative-ai-cli

# Alternative: Use Chocolatey (if available)
# choco install gemini-cli

# Verify installation
gemini --version

# Configure with API key (get from Google AI Studio)
$env:GEMINI_API_KEY="your-api-key-here"

# Test basic functionality
gemini -p "What is the capital of France?"
```

### 1.2 Test Non-Interactive Mode Capabilities

**Unix/Linux/macOS - Create `test-gemini-local.sh`:**

```bash
#!/bin/bash
# test-gemini-local.sh

echo "=== Gemini CLI Local Tests ==="

# Test 1: Basic prompt execution
echo "Test 1: Basic non-interactive prompt"
gemini -p "What is 2+2?" --output-format json

# Test 2: File operations (with permission)
echo "Test 2: File operations"
gemini -p "Create a file called hello.txt with content 'Hello from Gemini CLI'" --yolo-mode

# Test 3: System command execution
echo "Test 3: System commands"
gemini -p "Run the command 'date' and show me the output" --yolo-mode

# Test 4: Reading project context
echo "Test 4: Project analysis"
gemini -p "Analyze the current directory structure and list all files" --include-all-files

# Test 5: Structured output for automation
echo "Test 5: JSON output format"
gemini -p "Count the number of files in this directory and return as JSON with format {file_count: number, file_list: string[]}" --output-format json

echo "=== Tests Complete ==="
```

**Windows PowerShell - Create `test-gemini-local.ps1`:**

```powershell
# test-gemini-local.ps1

Write-Host "=== Gemini CLI Local Tests ==="

# Test 1: Basic prompt execution
Write-Host "Test 1: Basic non-interactive prompt"
gemini -p "What is 2+2?" --output-format json

# Test 2: File operations (with permission)
Write-Host "Test 2: File operations"
gemini -p "Create a file called hello.txt with content 'Hello from Gemini CLI'" --yolo-mode

# Test 3: System command execution
Write-Host "Test 3: System commands"
gemini -p "Run the command 'Get-Date' and show me the output" --yolo-mode

# Test 4: Reading project context
Write-Host "Test 4: Project analysis"
gemini -p "Analyze the current directory structure and list all files" --include-all-files

# Test 5: Structured output for automation
Write-Host "Test 5: JSON output format"
gemini -p "Count the number of files in this directory and return as JSON with format {file_count: number, file_list: string[]}" --output-format json

Write-Host "=== Tests Complete ==="
```

### 1.3 Create Context Files for Your Project

Create `.gemini/settings.json`:

```json
{
  "model": "gemini-2.5-pro",
  "outputFormat": "json",
  "allowedTools": ["ReadFile", "WriteFile", "ListDirectory"],
  "contextFiles": ["GEMINI.md"],
  "sandbox": false
}
```

Create `GEMINI.md` in your project root:

```markdown
# Project Context: Job Hunt Repository

## Repository Purpose
This repository contains job application materials and automation tools for CV tailoring and application management.

## Key Directories
- `prompts/`: Contains AI prompts for various tasks
- `job-offers/`: Job descriptions and requirements
- `cv-versions/`: Tailored CV versions
- `.github/workflows/`: GitHub Actions automation

## Guidelines for AI Assistant
- When modifying CVs, maintain professional formatting
- Always backup original files before making changes
- Use structured output formats for automation compatibility
- Focus on relevance and keyword optimization for job descriptions
- Maintain consistency across all generated documents

## Coding Standards
- Use descriptive commit messages
- Follow markdown formatting conventions
- Include error handling in all scripts
- Document all workflow parameters
```

## Phase 2: Create Local POC Scripts

### 2.1 CV Tailoring Script

**Unix/Linux/macOS - Create `scripts/tailor-cv-local.sh`:**

```bash
#!/bin/bash
# scripts/tailor-cv-local.sh

JOB_OFFER_FILE="${1:-job-offers/example-job.md}"
CV_TEMPLATE="${2:-cv-templates/base-cv.md}"
OUTPUT_DIR="cv-versions"

echo "=== Local CV Tailoring with Gemini CLI ==="
echo "Job Offer: $JOB_OFFER_FILE"
echo "CV Template: $CV_TEMPLATE"

# Ensure output directory exists
mkdir -p "$OUTPUT_DIR"

# Create the tailoring prompt
PROMPT="
Please analyze the job description in $JOB_OFFER_FILE and tailor the CV in $CV_TEMPLATE accordingly.

Tasks:
1. Read and analyze the job requirements
2. Identify key skills and keywords from the job description
3. Modify the CV to emphasize relevant experience
4. Ensure all requirements are addressed
5. Create a tailored CV with filename based on the company/role

Return the result as JSON with this structure:
{
  \"analysis\": \"Brief analysis of job requirements\",
  \"key_skills\": [\"skill1\", \"skill2\"],
  \"cv_filename\": \"suggested-filename.md\",
  \"cv_content\": \"The complete tailored CV in markdown format\"
}
"

echo "Executing Gemini CLI for CV tailoring..."

# Execute with Gemini CLI
gemini -p "$PROMPT" \
  --output-format json \
  --include-all-files \
  --yolo-mode > "$OUTPUT_DIR/tailoring-result.json"

# Process the result
echo "Processing results..."
python3 -c "
import json
import sys

try:
    with open('$OUTPUT_DIR/tailoring-result.json', 'r') as f:
        result = json.load(f)
    
    # Extract CV content and save
    cv_content = result.get('cv_content', '')
    cv_filename = result.get('cv_filename', 'tailored-cv.md')
    
    with open('$OUTPUT_DIR/$cv_filename', 'w') as f:
        f.write(cv_content)
    
    print(f'✅ CV tailored successfully: $OUTPUT_DIR/{cv_filename}')
    print(f'Analysis: {result.get(\"analysis\", \"N/A\")}')
    print(f'Key skills: {result.get(\"key_skills\", [])}')
    
except Exception as e:
    print(f'❌ Error processing results: {e}')
    sys.exit(1)
"

echo "=== CV Tailoring Complete ==="
```

**Windows PowerShell - Create `scripts/tailor-cv-local.ps1`:**

```powershell
# scripts/tailor-cv-local.ps1
param(
    [string]$JobOfferFile = "job-offers/example-job.md",
    [string]$CvTemplate = "cv-templates/base-cv.md"
)

$OutputDir = "cv-versions"

Write-Host "=== Local CV Tailoring with Gemini CLI ==="
Write-Host "Job Offer: $JobOfferFile"
Write-Host "CV Template: $CvTemplate"

# Ensure output directory exists
if (!(Test-Path $OutputDir)) {
    New-Item -ItemType Directory -Path $OutputDir -Force
}

# Create the tailoring prompt
$Prompt = @"
Please analyze the job description in $JobOfferFile and tailor the CV in $CvTemplate accordingly.

Tasks:
1. Read and analyze the job requirements
2. Identify key skills and keywords from the job description
3. Modify the CV to emphasize relevant experience
4. Ensure all requirements are addressed
5. Create a tailored CV with filename based on the company/role

Return the result as JSON with this structure:
{
  "analysis": "Brief analysis of job requirements",
  "key_skills": ["skill1", "skill2"],
  "cv_filename": "suggested-filename.md",
  "cv_content": "The complete tailored CV in markdown format"
}
"@

Write-Host "Executing Gemini CLI for CV tailoring..."

# Execute with Gemini CLI
gemini -p $Prompt --output-format json --include-all-files --yolo-mode | Out-File -FilePath "$OutputDir/tailoring-result.json" -Encoding UTF8

# Process the result
Write-Host "Processing results..."
try {
    $result = Get-Content "$OutputDir/tailoring-result.json" | ConvertFrom-Json
    
    # Extract CV content and save
    $cvContent = $result.cv_content
    $cvFilename = if ($result.cv_filename) { $result.cv_filename } else { "tailored-cv.md" }
    
    $cvContent | Out-File -FilePath "$OutputDir/$cvFilename" -Encoding UTF8
    
    Write-Host "✅ CV tailored successfully: $OutputDir/$cvFilename" -ForegroundColor Green
    Write-Host "Analysis: $($result.analysis)"
    Write-Host "Key skills: $($result.key_skills -join ', ')"
}
catch {
    Write-Host "❌ Error processing results: $_" -ForegroundColor Red
    exit 1
}

Write-Host "=== CV Tailoring Complete ==="
```

### 2.2 Repository Analysis Script

**Unix/Linux/macOS - Create `scripts/analyze-repository.sh`:**

```bash
#!/bin/bash
# scripts/analyze-repository.sh

echo "=== Repository Analysis with Gemini CLI ==="

PROMPT="
Analyze this repository and provide insights:

1. Count and categorize all files
2. Identify the main purpose and structure
3. Find any TODO items or incomplete tasks
4. Suggest improvements or missing components
5. Check for best practices compliance

Return as JSON:
{
  \"file_summary\": {
    \"total_files\": number,
    \"by_type\": {\"md\": number, \"yml\": number, etc}
  },
  \"purpose\": \"Brief description\",
  \"todos_found\": [\"todo1\", \"todo2\"],
  \"suggestions\": [\"suggestion1\", \"suggestion2\"],
  \"health_score\": number between 1-10
}
"

# Execute analysis
gemini -p "$PROMPT" \
  --output-format json \
  --include-all-files > "reports/repo-analysis-$(date +%Y%m%d).json"

echo "Analysis saved to reports/repo-analysis-$(date +%Y%m%d).json"

# Display summary
python3 -c "
import json
try:
    with open('reports/repo-analysis-$(date +%Y%m%d).json', 'r') as f:
        analysis = json.load(f)
    print('Repository Health Score:', analysis.get('health_score', 'N/A'))
    print('Purpose:', analysis.get('purpose', 'N/A'))
    print('Total Files:', analysis.get('file_summary', {}).get('total_files', 'N/A'))
    print('TODOs Found:', len(analysis.get('todos_found', [])))
except Exception as e:
    print(f'Error reading analysis: {e}')
"
```

**Windows PowerShell - Create `scripts/analyze-repository.ps1`:**

```powershell
# scripts/analyze-repository.ps1

Write-Host "=== Repository Analysis with Gemini CLI ==="

$Prompt = @"
Analyze this repository and provide insights:

1. Count and categorize all files
2. Identify the main purpose and structure
3. Find any TODO items or incomplete tasks
4. Suggest improvements or missing components
5. Check for best practices compliance

Return as JSON:
{
  "file_summary": {
    "total_files": number,
    "by_type": {"md": number, "yml": number, etc}
  },
  "purpose": "Brief description",
  "todos_found": ["todo1", "todo2"],
  "suggestions": ["suggestion1", "suggestion2"],
  "health_score": number between 1-10
}
"@

# Ensure reports directory exists
if (!(Test-Path "reports")) {
    New-Item -ItemType Directory -Path "reports" -Force
}

$DateString = Get-Date -Format "yyyyMMdd"
$OutputFile = "reports/repo-analysis-$DateString.json"

# Execute analysis
gemini -p $Prompt --output-format json --include-all-files | Out-File -FilePath $OutputFile -Encoding UTF8

Write-Host "Analysis saved to $OutputFile"

# Display summary
try {
    $analysis = Get-Content $OutputFile | ConvertFrom-Json
    Write-Host "Repository Health Score: $($analysis.health_score)"
    Write-Host "Purpose: $($analysis.purpose)"
    Write-Host "Total Files: $($analysis.file_summary.total_files)"
    Write-Host "TODOs Found: $($analysis.todos_found.Count)"
}
catch {
    Write-Host "Error reading analysis: $_" -ForegroundColor Red
}
```

## Phase 3: Test with gh act (Local GitHub Actions Testing)

### 3.1 Install and Setup act

**macOS:**
```bash
brew install act
```

**Windows:**
```powershell
# Option 1: Using Chocolatey
choco install act-cli

# Option 2: Using Scoop
scoop install act

# Option 3: Using winget
winget install nektos.act

# Option 4: Manual installation
# Download from https://github.com/nektos/act/releases
# Extract to a folder in your PATH
```

**Linux:**
```bash
curl https://raw.githubusercontent.com/nektos/act/master/install.sh | sudo bash
```

**Test installation (all platforms):**
```bash
act --version
```

### 3.2 Create Basic Workflow for Testing

Create `.github/workflows/test-gemini-cli.yml`:

```yaml
name: Test Gemini CLI Integration

on:
  workflow_dispatch:
    inputs:
      prompt:
        description: 'Prompt to execute'
        required: true
        default: 'What is the current date and time?'
      job_offer_path:
        description: 'Path to job offer file'
        required: false
        default: ''

jobs:
  test-gemini:
    runs-on: ubuntu-latest
    
    steps:
      - name: Checkout repository
        uses: actions/checkout@v4
      
      - name: Test Basic Gemini CLI
        uses: google-github-actions/run-gemini-cli@v1
        with:
          google_api_key: ${{ secrets.GEMINI_API_KEY }}
          prompt: ${{ inputs.prompt }}
        id: gemini_test
      
      - name: Display Results
        run: |
          echo "=== Gemini CLI Output ==="
          echo "${{ steps.gemini_test.outputs.summary }}"
          
      - name: Save Output
        run: |
          mkdir -p outputs
          echo "${{ steps.gemini_test.outputs.summary }}" > outputs/gemini-output.txt
          
      - name: Upload Artifacts
        uses: actions/upload-artifact@v3
        with:
          name: gemini-test-output
          path: outputs/
```

### 3.3 Test Locally with act

**Create `.secrets` file for act testing:**

**Unix/Linux/macOS:**
```bash
echo "GEMINI_API_KEY=your-actual-api-key-here" > .secrets
```

**Windows PowerShell:**
```powershell
"GEMINI_API_KEY=your-actual-api-key-here" | Out-File -FilePath .secrets -Encoding ASCII
```

**Test the workflow (all platforms):**
```bash
# Test the basic workflow
act workflow_dispatch --secret-file .secrets

# Test with custom input
act workflow_dispatch --secret-file .secrets --input prompt="Analyze this repository structure and provide a summary"

# Debug mode
act workflow_dispatch --secret-file .secrets --verbose
```

**Windows-specific notes:**
- Ensure Docker Desktop is running (act requires Docker)
- Use PowerShell or Command Prompt to run act commands
- If you encounter path issues, use full paths to the .secrets file

## Phase 4: Advanced GitHub Actions Workflows

### 4.1 CV Tailoring Workflow

Create `.github/workflows/tailor-cv.yml`:

```yaml
name: AI-Powered CV Tailoring

on:
  workflow_dispatch:
    inputs:
      job_offer_file:
        description: 'Path to job offer file (e.g., job-offers/company-role.md)'
        required: true
      cv_template:
        description: 'CV template to use'
        required: false
        default: 'cv-templates/base-cv.md'
      create_pr:
        description: 'Create pull request with results'
        type: boolean
        default: true

jobs:
  tailor-cv:
    runs-on: ubuntu-latest
    
    steps:
      - name: Checkout repository
        uses: actions/checkout@v4
        
      - name: Validate Input Files
        run: |
          if [ ! -f "${{ inputs.job_offer_file }}" ]; then
            echo "❌ Job offer file not found: ${{ inputs.job_offer_file }}"
            exit 1
          fi
          
          if [ ! -f "${{ inputs.cv_template }}" ]; then
            echo "❌ CV template not found: ${{ inputs.cv_template }}"
            exit 1
          fi
          
          echo "✅ Input files validated"
      
      - name: Tailor CV with Gemini CLI
        uses: google-github-actions/run-gemini-cli@v1
        with:
          google_api_key: ${{ secrets.GEMINI_API_KEY }}
          prompt: |
            Please analyze the job description in ${{ inputs.job_offer_file }} and tailor the CV in ${{ inputs.cv_template }}.
            
            Process:
            1. Extract key requirements, skills, and keywords from the job offer
            2. Analyze the current CV template
            3. Tailor the CV to match job requirements
            4. Optimize for ATS scanning
            5. Maintain professional formatting
            
            Output the tailored CV in markdown format, followed by a brief analysis of changes made.
          settings: |
            {
              "allowedTools": ["ReadFile", "WriteFile", "ListDirectory"],
              "outputFormat": "text"
            }
        id: cv_tailoring
        
      - name: Process and Save Results
        run: |
          mkdir -p cv-versions
          
          # Extract job info for filename
          JOB_INFO=$(basename "${{ inputs.job_offer_file }}" .md)
          TIMESTAMP=$(date +"%Y%m%d_%H%M%S")
          CV_FILENAME="cv-versions/cv_${JOB_INFO}_${TIMESTAMP}.md"
          
          # Save the tailored CV
          echo "${{ steps.cv_tailoring.outputs.summary }}" > "$CV_FILENAME"
          
          # Create summary file
          cat > cv-versions/tailoring-summary-${TIMESTAMP}.md << EOF
          # CV Tailoring Summary
          
          **Date**: $(date)
          **Job Offer**: ${{ inputs.job_offer_file }}
          **Template Used**: ${{ inputs.cv_template }}
          **Output File**: $CV_FILENAME
          
          ## Analysis
          ${{ steps.cv_tailoring.outputs.summary }}
          EOF
          
          echo "CV_FILENAME=$CV_FILENAME" >> $GITHUB_ENV
          echo "SUMMARY_FILE=cv-versions/tailoring-summary-${TIMESTAMP}.md" >> $GITHUB_ENV
      
      - name: Create Pull Request
        if: ${{ inputs.create_pr }}
        uses: peter-evans/create-pull-request@v5
        with:
          token: ${{ secrets.GITHUB_TOKEN }}
          commit-message: "AI: Tailor CV for ${{ inputs.job_offer_file }}"
          branch: "ai-cv-tailoring/${{ github.run_id }}"
          title: "🤖 AI-Tailored CV: ${{ inputs.job_offer_file }}"
          body: |
            ## AI-Generated CV Tailoring
            
            This PR contains an AI-tailored CV based on the job requirements.
            
            **Job Offer**: `${{ inputs.job_offer_file }}`
            **Template**: `${{ inputs.cv_template }}`
            **Generated**: ${{ env.CV_FILENAME }}
            
            ### Files Changed
            - ✅ New tailored CV: `${{ env.CV_FILENAME }}`
            - 📊 Analysis summary: `${{ env.SUMMARY_FILE }}`
            
            **⚠️ Please review the generated content before merging!**
            
            Generated by: Gemini CLI GitHub Action
            Run ID: ${{ github.run_id }}
          
      - name: Upload Artifacts
        uses: actions/upload-artifact@v3
        with:
          name: tailored-cv-${{ github.run_id }}
          path: |
            cv-versions/
            ${{ env.CV_FILENAME }}
            ${{ env.SUMMARY_FILE }}
```

### 4.2 Automated Repository Maintenance

Create `.github/workflows/ai-maintenance.yml`:

```yaml
name: AI Repository Maintenance

on:
  schedule:
    - cron: '0 9 * * 1'  # Weekly on Monday at 9 AM
  workflow_dispatch:

jobs:
  analyze-and-improve:
    runs-on: ubuntu-latest
    
    steps:
      - name: Checkout repository
        uses: actions/checkout@v4
        
      - name: Repository Health Check
        uses: google-github-actions/run-gemini-cli@v1
        with:
          google_api_key: ${{ secrets.GEMINI_API_KEY }}
          prompt: |
            Perform a comprehensive repository health check:
            
            1. Analyze file organization and structure
            2. Check for outdated documentation
            3. Identify missing README files
            4. Find TODO comments and incomplete tasks
            5. Suggest workflow improvements
            6. Check for security best practices
            
            Provide actionable recommendations with priority levels.
          settings: |
            {
              "allowedTools": ["ReadFile", "ListDirectory", "SearchFiles"],
              "includeAllFiles": true
            }
        id: health_check
        
      - name: Generate Improvement Plan
        run: |
          mkdir -p reports
          
          cat > reports/weekly-health-report-$(date +%Y%m%d).md << EOF
          # Weekly Repository Health Report
          
          **Generated**: $(date)
          **GitHub Action Run**: ${{ github.run_id }}
          
          ## Analysis Results
          
          ${{ steps.health_check.outputs.summary }}
          
          ## Next Steps
          
          1. Review the recommendations above
          2. Create issues for high-priority items
          3. Update documentation as needed
          4. Schedule follow-up tasks
          
          ---
          *Generated automatically by Gemini CLI*
          EOF
          
      - name: Create Issue for High-Priority Items
        uses: google-github-actions/run-gemini-cli@v1
        with:
          google_api_key: ${{ secrets.GEMINI_API_KEY }}
          prompt: |
            Based on the health check results, create a GitHub issue body for high-priority improvements:
            
            ${{ steps.health_check.outputs.summary }}
            
            Format as a GitHub issue with:
            - Clear title
            - Problem description
            - Proposed solutions
            - Acceptance criteria
            - Priority labels
          
      - name: Upload Reports
        uses: actions/upload-artifact@v3
        with:
          name: weekly-health-report
          path: reports/
```

## Phase 5: Advanced Features and Expansion

### 5.1 Multi-Model Comparison

Create workflow that compares outputs from different AI models:

```yaml
name: Multi-Model CV Comparison

on:
  workflow_dispatch:
    inputs:
      job_offer_file:
        description: 'Job offer to analyze'
        required: true

jobs:
  compare-models:
    runs-on: ubuntu-latest
    strategy:
      matrix:
        model: ['gemini-2.5-pro', 'gemini-1.5-flash']
    
    steps:
      - uses: actions/checkout@v4
      
      - name: Generate CV with ${{ matrix.model }}
        uses: google-github-actions/run-gemini-cli@v1
        with:
          google_api_key: ${{ secrets.GEMINI_API_KEY }}
          prompt: "Tailor CV for job: ${{ inputs.job_offer_file }}"
          settings: |
            {
              "model": "${{ matrix.model }}"
            }
        id: cv_generation
        
      - name: Save Model Output
        run: |
          mkdir -p comparisons
          echo "${{ steps.cv_generation.outputs.summary }}" > "comparisons/cv-${{ matrix.model }}.md"
          
      - name: Upload Results
        uses: actions/upload-artifact@v3
        with:
          name: cv-comparison-${{ matrix.model }}
          path: comparisons/
```

### 5.2 Integration with External Tools

Example workflow that integrates with other tools:

```yaml
name: AI-Enhanced Code Quality

on:
  pull_request:
    paths:
      - '**.py'
      - '**.js'
      - '**.ts'

jobs:
  ai-code-review:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v4
        with:
          fetch-depth: 0
          
      - name: Get Changed Files
        id: changed-files
        run: |
          git diff --name-only ${{ github.event.before }} ${{ github.sha }} > changed_files.txt
          echo "files=$(cat changed_files.txt | tr '\n' ' ')" >> $GITHUB_OUTPUT
          
      - name: AI Code Review
        uses: google-github-actions/run-gemini-cli@v1
        with:
          google_api_key: ${{ secrets.GEMINI_API_KEY }}
          prompt: |
            Review the following changed files for:
            1. Code quality and best practices
            2. Potential bugs or security issues
            3. Performance optimizations
            4. Documentation needs
            
            Changed files: ${{ steps.changed-files.outputs.files }}
            
            Provide specific, actionable feedback.
        id: code_review
        
      - name: Post Review Comment
        uses: actions/github-script@v6
        with:
          script: |
            github.rest.issues.createComment({
              issue_number: context.issue.number,
              owner: context.repo.owner,
              repo: context.repo.repo,
              body: `## 🤖 AI Code Review\n\n${{ steps.code_review.outputs.summary }}\n\n*Generated by Gemini CLI*`
            })
```

## Phase 6: Monitoring and Optimization

### 6.1 Usage Tracking

Create a workflow to track AI usage and costs:

```yaml
name: AI Usage Analytics

on:
  schedule:
    - cron: '0 0 * * *'  # Daily
  workflow_dispatch:

jobs:
  track-usage:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v4
      
      - name: Analyze AI Usage
        uses: google-github-actions/run-gemini-cli@v1
        with:
          google_api_key: ${{ secrets.GEMINI_API_KEY }}
          prompt: |
            Analyze the recent GitHub Actions workflow runs to understand AI usage patterns:
            
            1. Count workflows using Gemini CLI
            2. Estimate token usage
            3. Identify optimization opportunities
            4. Generate usage report
            
            Focus on cost efficiency and performance.
        id: usage_analysis
        
      - name: Create Usage Report
        run: |
          mkdir -p analytics
          echo "${{ steps.usage_analysis.outputs.summary }}" > analytics/daily-usage-$(date +%Y%m%d).md
          
      - name: Upload Analytics
        uses: actions/upload-artifact@v3
        with:
          name: ai-usage-analytics
          path: analytics/
```

## Success Metrics and Testing

### Local Testing Checklist
- [ ] Gemini CLI installed and working with API key
- [ ] Basic non-interactive prompts execute successfully
- [ ] File operations work with appropriate permissions
- [ ] JSON output format provides structured data
- [ ] Context files (GEMINI.md) are recognized
- [ ] Custom commands work in non-interactive mode

### GitHub Actions Testing Checklist
- [ ] Basic workflow executes without errors
- [ ] API authentication works in GitHub environment
- [ ] Artifacts are generated and downloadable
- [ ] Pull requests are created with AI-generated content
- [ ] Workflow inputs are properly validated
- [ ] Error handling works for edge cases

### Production Readiness Checklist
- [ ] All secrets are properly configured
- [ ] Rate limiting is implemented
- [ ] Cost monitoring is in place
- [ ] Security best practices are followed
- [ ] Documentation is complete and accurate
- [ ] Backup and recovery procedures are defined

## Troubleshooting Guide

### Common Issues and Solutions

**1. Authentication Failures**

*Unix/Linux/macOS:*
```bash
# Check API key validity
gemini -p "test" --debug

# Verify environment variables
echo $GEMINI_API_KEY

# Test with different auth methods
export GOOGLE_GENAI_USE_VERTEXAI=true
```

*Windows PowerShell:*
```powershell
# Check API key validity
gemini -p "test" --debug

# Verify environment variables
echo $env:GEMINI_API_KEY

# Test with different auth methods
$env:GOOGLE_GENAI_USE_VERTEXAI = "true"
```

**2. Permission Errors**

*All platforms:*
```bash
# Use explicit tool permissions
gemini -p "create file" --allowed-tools WriteFile

# Enable debug mode for tool usage
gemini -p "test" --debug --yolo-mode
```

**3. Output Format Issues**

*Unix/Linux/macOS:*
```bash
# Force JSON output
gemini -p "query" --output-format json

# Validate JSON output
gemini -p "query" --output-format json | jq .
```

*Windows PowerShell:*
```powershell
# Force JSON output
gemini -p "query" --output-format json

# Validate JSON output (if jq is installed)
gemini -p "query" --output-format json | jq .

# Alternative: Use PowerShell to validate JSON
$output = gemini -p "query" --output-format json
$output | ConvertFrom-Json
```

## Next Steps and Future Enhancements

1. **Week 1**: Complete local setup and basic testing
2. **Week 2**: Implement and test basic GitHub Actions workflows
3. **Week 3**: Add advanced features (PR creation, multi-file processing)
4. **Week 4**: Implement monitoring, optimization, and documentation

### Future Possibilities
- Integration with other AI models for comparison
- Custom MCP servers for specialized tasks
- Automated job application pipeline
- AI-powered project documentation
- Intelligent code refactoring workflows
- Automated testing and quality assurance

## Implementation Command

To begin implementation:

**Unix/Linux/macOS:**
```bash
# Start with this command to begin the implementation
echo "I want to implement a complete Gemini CLI to GitHub Actions workflow based on the master prompt. Let's start by setting up Gemini CLI locally, testing basic functionality, then move to GitHub Actions integration with proper authentication and file handling capabilities."
```

**Windows PowerShell:**
```powershell
# Start with this command to begin the implementation
Write-Host "I want to implement a complete Gemini CLI to GitHub Actions workflow based on the master prompt. Let's start by setting up Gemini CLI locally, testing basic functionality, then move to GitHub Actions integration with proper authentication and file handling capabilities."
```

This master prompt consolidates all your original prompts while incorporating the latest Gemini CLI capabilities and best practices for GitHub Actions integration.