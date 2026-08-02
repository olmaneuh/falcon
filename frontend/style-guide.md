# **FALCON Brand & UI Style Guide**

**Project:** FALCON (Financial Analysis Copilot for Organizations)

**Client:** Olman Ureña

**Version:** 1.0.0

## **1\. Core Design Philosophy**

The FALCON interface and brand are built on a strictly **minimalistic design** foundation. For a tool tasked with parsing dense, high-stakes financial data, visual clutter is a liability. Every UI element, color choice, and typographical scale must serve a distinct functional purpose.

* **Zero Clutter:** Omit heavy drop shadows, unnecessary borders, and decorative graphics.  
* **Whitespace as Structure:** Rely on generous padding and margins to create a visual hierarchy rather than relying on structural lines.  
* **Data-First:** The interface must disappear, allowing the parsed financial data and verifiable citations to remain the focal point.

## **2\. Color Palette**

Color is used deliberately to establish hierarchy, indicate interactive states, and communicate confidence scores.

### **Primary Brand Colors**

| Swatch | Color Name | Hex Code | Usage |
| :---- | :---- | :---- | :---- |
| 🟦 | **Institutional Navy** | \#1A2B4C | Primary brand color, sidebar backgrounds, core typography, logo mark. |
| 🟨 | **Yield Gold** | \#D4AF37 | Primary accent. CTA buttons, active states, direct document extraction highlights. |
| ⬜ | **Parchment White** | \#FDFCFB | Main application background. Softened to reduce eye strain during deep reading. |

### **Utility & UI Colors**

| Swatch | Color Name | Hex Code | Usage |
| :---- | :---- | :---- | :---- |
| ⬛ | **Primary Text** | \#0F172A | Standard body copy and data outputs. |
| 🔲 | **Audit Gray** | \#64748B | Secondary text, structural metadata (page numbers, filenames), subtle table borders. |
| 🟩 | **Confidence Green** | \#10B981 | Success states, verified GAAP metric extractions, "High" confidence indicators. |
| 🟥 | **Refusal Red** | \#EF4444 | Error states, "Information not found" fallback warnings. |

## **3\. Typography**

FALCON utilizes a dual-typeface system to balance conversational readability with the strict alignment required for financial modeling.

### **UI & Narrative Text**

* **Font Family:** Inter (or Geist)  
* **Weights:** Regular (400), Medium (500), SemiBold (600)  
* **Usage:** Application interface, sidebar navigation, conversational Q\&A output, and Intelligence Brief summaries.

### **Numeric Data & Tables**

* **Font Family:** JetBrains Mono  
* **Weights:** Regular (400)  
* **Usage:** Financial tables, serialized Docling outputs, exact string matches, and citation coordinates. Ensures decimals and basis points align flawlessly.

## **4\. UI Component Guidelines (shadcn/ui)**

FALCON's Next.js frontend utilizes shadcn/ui components customized to fit the minimalistic aesthetic.

* **Buttons:** Flat, solid colors (Institutional Navy for primary, Parchment White with an Audit Gray border for secondary). No rounded pills; use a subtle rounded-md (4px to 6px) radius for a sharp, enterprise feel.  
* **Tables:** Minimalist grid lines. Horizontal borders only (border-b border-slate-200), omitting vertical column dividers to keep the data breathing. Apply a very faint hover state (bg-slate-50) to rows.  
* **Cards & Panels:** Use flat, 1px borders (border-slate-200) instead of elevation shadows.  
* **Citation Drawer:** The Citation Explorer utilizes a slide-out Sheet component. The overlay should be a stark, opaque white to completely cover the underlying content, focusing the analyst's attention entirely on the raw vector chunk and its metadata.

## **5\. Delineation of Information**

To guarantee trust, the UI must visually separate FALCON's generated intelligence from raw company data.

* **FALCON Synthesis:** Rendered in standard Primary Text (\#0F172A).  
* **Grounded Extractions:** Rendered in Audit Gray (\#64748B), indented by 1rem, and marked with a 2px solid Yield Gold (\#D4AF37) left-border to indicate a direct, verifiable quote from the source document.  
* **Citations:** Rendered as inline, clickable pill-tags (bg-slate-100 text-slate-600 hover:bg-slate-200) that immediately trigger the Citation Explorer drawer.
