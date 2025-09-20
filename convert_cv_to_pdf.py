#!/usr/bin/env python3
"""
CV Markdown to PDF Converter

This script converts a Markdown CV file to PDF using pandoc.
It automatically generates the output PDF filename based on the input Markdown file.

Usage:
    python convert_cv_to_pdf.py <markdown_file_path>

Example:
    python convert_cv_to_pdf.py outputs/Piotr_Laszkiewicz_CV-java-focused.md
    python convert_cv_to_pdf.py outputs/Piotr_Laszkiewicz_CV.md
"""

import sys
import subprocess
import os
from pathlib import Path

def convert_md_to_pdf(md_file_path):
    """
    Convert a Markdown file to PDF using pandoc.
    
    Args:
        md_file_path (str): Path to the input Markdown file
        
    Returns:
        bool: True if conversion successful, False otherwise
    """
    # Convert to Path object for easier manipulation
    md_path = Path(md_file_path)
    
    # Check if the input file exists
    if not md_path.exists():
        print(f"Error: Input file '{md_file_path}' does not exist.")
        return False
    
    # Check if the input file has .md extension
    if md_path.suffix.lower() != '.md':
        print(f"Warning: Input file '{md_file_path}' does not have .md extension.")
    
    # Generate output PDF filename
    pdf_path = md_path.with_suffix('.pdf')
    
    # Pandoc command with proper margins
    pandoc_cmd = [
        'pandoc',
        str(md_path),
        '-o', str(pdf_path),
        '-V', 'geometry:margin=20mm'
    ]
    
    print(f"Converting '{md_path}' to '{pdf_path}'...")
    print(f"Running command: {' '.join(pandoc_cmd)}")
    
    try:
        # Run pandoc command
        result = subprocess.run(pandoc_cmd, 
                              capture_output=True, 
                              text=True, 
                              check=True)
        
        # Check if PDF was created
        if pdf_path.exists():
            file_size = pdf_path.stat().st_size
            print(f"✅ Success! PDF created: {pdf_path}")
            print(f"📄 File size: {file_size:,} bytes ({file_size/1024:.1f} KB)")
            return True
        else:
            print(f"❌ Error: PDF file was not created.")
            return False
            
    except subprocess.CalledProcessError as e:
        print(f"❌ Error running pandoc:")
        print(f"   Return code: {e.returncode}")
        if e.stdout:
            print(f"   Output: {e.stdout}")
        if e.stderr:
            print(f"   Error: {e.stderr}")
        return False
    
    except FileNotFoundError:
        print("❌ Error: pandoc is not installed or not found in PATH.")
        print("   Please install pandoc: https://pandoc.org/installing.html")
        return False
    
    except Exception as e:
        print(f"❌ Unexpected error: {e}")
        return False

def main():
    """Main function to handle command line arguments and run conversion."""
    
    # Check command line arguments
    if len(sys.argv) != 2:
        print("Usage: python convert_cv_to_pdf.py <markdown_file_path>")
        print("\nExamples:")
        print("  python convert_cv_to_pdf.py outputs/Piotr_Laszkiewicz_CV-java-focused.md")
        print("  python convert_cv_to_pdf.py outputs/Piotr_Laszkiewicz_CV.md")
        sys.exit(1)
    
    md_file_path = sys.argv[1]
    
    print("🔄 CV Markdown to PDF Converter")
    print("=" * 40)
    
    # Convert the file
    success = convert_md_to_pdf(md_file_path)
    
    if success:
        print("\n✨ Conversion completed successfully!")
        sys.exit(0)
    else:
        print("\n💥 Conversion failed!")
        sys.exit(1)

if __name__ == "__main__":
    main()


