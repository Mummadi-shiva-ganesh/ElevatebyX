from datetime import date
from pathlib import Path

from docx import Document
from docx.enum.section import WD_SECTION
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_CELL_VERTICAL_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Inches, Pt, RGBColor


OUT = Path("outputs/vibe_coding_blog_key_context.docx")
SOURCE_URL = "https://www.armghan.me/blog/build-apps-faster-with-vibe-coding"


def set_cell_shading(cell, fill):
    tc_pr = cell._tc.get_or_add_tcPr()
    shd = tc_pr.find(qn("w:shd"))
    if shd is None:
        shd = OxmlElement("w:shd")
        tc_pr.append(shd)
    shd.set(qn("w:fill"), fill)


def set_cell_text(cell, text, bold=False, color=None):
    cell.text = ""
    p = cell.paragraphs[0]
    p.alignment = WD_ALIGN_PARAGRAPH.LEFT
    run = p.add_run(text)
    run.bold = bold
    run.font.size = Pt(9.5)
    if color:
        run.font.color.rgb = RGBColor.from_string(color)


def add_heading(doc, text, level=1):
    p = doc.add_paragraph()
    p.style = f"Heading {level}"
    run = p.add_run(text)
    return p


def add_bullets(doc, items):
    for item in items:
        p = doc.add_paragraph(style="List Bullet")
        p.paragraph_format.space_after = Pt(2)
        p.add_run(item)


def add_table(doc, headers, rows, widths=None):
    table = doc.add_table(rows=1, cols=len(headers))
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    table.style = "Table Grid"
    hdr = table.rows[0].cells
    for i, h in enumerate(headers):
        set_cell_shading(hdr[i], "1F2937")
        set_cell_text(hdr[i], h, bold=True, color="FFFFFF")
        hdr[i].vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.CENTER
    for row in rows:
        cells = table.add_row().cells
        for i, value in enumerate(row):
            set_cell_text(cells[i], value)
            cells[i].vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.CENTER
    if widths:
        for row in table.rows:
            for i, width in enumerate(widths):
                row.cells[i].width = Inches(width)
    doc.add_paragraph()
    return table


def add_callout(doc, title, body):
    table = doc.add_table(rows=1, cols=1)
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    cell = table.cell(0, 0)
    set_cell_shading(cell, "EFF6FF")
    cell.text = ""
    p = cell.paragraphs[0]
    p.paragraph_format.left_indent = Inches(0.06)
    p.paragraph_format.right_indent = Inches(0.06)
    run = p.add_run(title + ": ")
    run.bold = True
    run.font.color.rgb = RGBColor(30, 64, 175)
    run.font.size = Pt(10.5)
    body_run = p.add_run(body)
    body_run.font.size = Pt(10.5)
    doc.add_paragraph()


doc = Document()
section = doc.sections[0]
section.top_margin = Inches(0.7)
section.bottom_margin = Inches(0.7)
section.left_margin = Inches(0.75)
section.right_margin = Inches(0.75)

styles = doc.styles
styles["Normal"].font.name = "Aptos"
styles["Normal"].font.size = Pt(10.5)
styles["Normal"].paragraph_format.space_after = Pt(6)
for level, size, color in [(1, 16, "111827"), (2, 13, "1F2937"), (3, 11.5, "374151")]:
    style = styles[f"Heading {level}"]
    style.font.name = "Aptos Display"
    style.font.size = Pt(size)
    style.font.bold = True
    style.font.color.rgb = RGBColor.from_string(color)
    style.paragraph_format.space_before = Pt(12 if level == 1 else 8)
    style.paragraph_format.space_after = Pt(5)

title = doc.add_paragraph()
title.alignment = WD_ALIGN_PARAGRAPH.CENTER
r = title.add_run("Key Context: Build Apps Faster with Vibe Coding")
r.bold = True
r.font.size = Pt(22)
r.font.color.rgb = RGBColor(17, 24, 39)

subtitle = doc.add_paragraph()
subtitle.alignment = WD_ALIGN_PARAGRAPH.CENTER
r = subtitle.add_run("Analysis of Dr. Hammad Armghan's practical playbook")
r.font.size = Pt(12)
r.font.color.rgb = RGBColor(75, 85, 99)

meta = doc.add_paragraph()
meta.alignment = WD_ALIGN_PARAGRAPH.CENTER
r = meta.add_run("Source published: February 12, 2026 | Analysis date: May 8, 2026")
r.font.size = Pt(9.5)
r.font.color.rgb = RGBColor(107, 114, 128)

src = doc.add_paragraph()
src.alignment = WD_ALIGN_PARAGRAPH.CENTER
r = src.add_run("Source: ")
r.bold = True
link = src.add_run(SOURCE_URL)
link.font.color.rgb = RGBColor(37, 99, 235)
link.underline = True

doc.add_paragraph()
add_callout(
    doc,
    "Core thesis",
    "Vibe coding is most useful as a disciplined build workflow, not as a one-shot prompt. "
    "The human supplies product judgment, context, scope, and review; AI accelerates the implementation middle."
)

add_heading(doc, "Executive Context", 1)
add_bullets(doc, [
    "The post frames vibe coding as a way to compress the path from idea to a working version through context, tool choice, and tight iteration.",
    "It applies beyond simple websites: dashboards, internal tools, MVPs, CRUD apps, AI wrappers, client work, and frontend-heavy prototypes.",
    "The author repeatedly separates speed from blind trust. Faster building still depends on human taste, product decisions, testing, and final polish.",
    "The article's practical value is its operating model: prepare context, choose the right tool for the job, build in small loops, and verify section by section."
])

add_heading(doc, "Operating Model", 1)
add_table(
    doc,
    ["Stage", "Human Role", "AI Role", "Checkpoint"],
    [
        ["Idea", "Define user, problem, scope, priorities, and taste.", "Help pressure-test the idea and suggest a lean v1.", "Is the smallest useful version clear?"],
        ["Context", "Collect product notes, references, constraints, screenshots, docs, and real copy.", "Use context as working memory for better implementation.", "Can an agent act without guessing?"],
        ["Build", "Route work to the right model or coding agent.", "Scaffold, edit files, wire components, and iterate quickly.", "Does each section behave correctly?"],
        ["Review", "Decide severity, tradeoffs, and product quality.", "Find likely bugs, layout gaps, broken states, and weak copy.", "Are interactions, states, and responsiveness verified?"],
        ["Polish", "Refine UX, edge cases, correctness, and feel.", "Accelerate small fixes and wording iterations.", "Would a real user trust and understand it?"],
    ],
    widths=[1.0, 2.1, 2.1, 1.9],
)

add_heading(doc, "Recommended Workflow", 1)
add_bullets(doc, [
    "Start with planning, not code: use a strong planning model to clarify scope, v1 features, success criteria, and risks.",
    "Create a clean project folder with prompt notes, environment assumptions, screenshots, API references, schema notes, and sample content.",
    "Give the coding agent the whole context pack before implementation, so it can follow constraints instead of inventing generic output.",
    "Build in small, testable loops. Review structure first, then data flow, responsive behavior, copy, and final QA.",
    "Move out of idea mode once the direction is good enough. The article treats implementation feedback as part of discovery."
])

add_heading(doc, "Context Pack Checklist", 1)
add_table(
    doc,
    ["Context Type", "What to Include", "Why It Matters"],
    [
        ["Product", "Goal, target user, core features, success criteria.", "Prevents attractive but irrelevant output."],
        ["Visual", "Screenshots, design references, interaction examples.", "Improves layout, hierarchy, and product taste."],
        ["Technical", "Stack, API docs, schema notes, package limits, env needs.", "Reduces incorrect assumptions and broken wiring."],
        ["Content", "Real labels, copy, sample records, empty and error states.", "Makes the first build closer to usable."],
        ["Quality", "Mobile rules, accessibility, performance, no dead buttons.", "Turns vague polish into testable requirements."],
    ],
    widths=[1.3, 3.0, 2.5],
)

add_heading(doc, "Tool Routing", 1)
add_table(
    doc,
    ["Job", "Best Fit", "Reason"],
    [
        ["Scope product", "Claude or ChatGPT", "Good for concept shaping, tradeoffs, and v1 planning."],
        ["Generate UI direction", "v0, Lovable, Bolt, design references", "Fast visual starting points and prototype momentum."],
        ["Implement in repo", "Codex, Claude Code, Cursor", "Repo-aware file edits and multi-file implementation."],
        ["Debug feature", "Coding agent with project context", "Needs direct access to code, errors, and verification steps."],
        ["Polish UX copy", "ChatGPT or Claude", "Fast language iteration and clearer microcopy."],
        ["Final QA", "Human plus AI reviewer", "AI catches patterns; human decides product priority."],
    ],
    widths=[1.4, 2.3, 3.2],
)

add_heading(doc, "Prompt Patterns", 1)
add_bullets(doc, [
    "Planning prompt: ask for scope clarification, minimum v1, fastest stack, and required implementation context.",
    "Implementation prompt: ask for the smallest correct change, reuse of existing patterns, explicit assumptions, and local verification steps.",
    "QA prompt: ask for broken links, dead buttons, spacing issues, mobile layout problems, accessibility, contrast, incorrect information, and weak copy.",
    "The key is operational specificity: prompts should define inputs, constraints, expected states, and the quality bar."
])

add_heading(doc, "QA Bar", 1)
add_table(
    doc,
    ["Area", "Verify"],
    [
        ["Functionality", "Links, buttons, forms, auth flows, loading states, empty states, and error states."],
        ["Visual quality", "Spacing, typography, contrast, visual hierarchy, and consistency."],
        ["Responsiveness", "Desktop, tablet, phone, and no horizontal overflow."],
        ["Accuracy", "Labels, pricing, copy, API responses, and content correctness."],
        ["Performance", "Image weight, bundle bloat, and obvious blocking work."],
    ],
    widths=[1.4, 5.2],
)

add_heading(doc, "Common Failure Modes", 1)
add_table(
    doc,
    ["Failure Mode", "Practical Fix"],
    [
        ["Generic output from vague prompts", "Provide real references, constraints, and examples."],
        ["Overbuilt v1", "Cut scope to the minimum useful version."],
        ["Wrong tool for the job", "Switch tools by task instead of forcing one model to do everything."],
        ["Uncontrolled revisions", "Review one section or behavior at a time."],
        ["Endless planning", "Move into implementation earlier and learn through feedback."],
        ["Blind trust in generated code", "Verify every meaningful interaction before calling it done."],
    ],
    widths=[2.4, 4.3],
)

add_heading(doc, "Key Takeaways", 1)
add_bullets(doc, [
    "The article's strongest recommendation is context-first building: better inputs produce better AI output.",
    "Vibe coding changes where human effort matters. Less time goes into syntax and scaffolding; more responsibility shifts to scope, context, review, and judgment.",
    "Speed comes from loop quality, not from a perfect initial prompt. The first output should be treated as a draft.",
    "Section-by-section review is the control mechanism that keeps fast AI work from turning into an unverified mess.",
    "The method is broadly useful for practical app work, especially when a builder needs to move from idea to usable v1 quickly."
])

add_heading(doc, "Bottom Line", 1)
p = doc.add_paragraph()
p.add_run(
    "The blog post argues for a mature version of vibe coding: use AI as a fast collaborator, "
    "not as a substitute for product judgment. The repeatable playbook is simple: gather strong context, "
    "route each task to the right tool, build in small loops, and test before polishing."
)

doc.core_properties.title = "Key Context: Build Apps Faster with Vibe Coding"
doc.core_properties.author = "OpenAI Codex"
doc.core_properties.subject = "Analysis of Hammad Armghan blog post"
doc.core_properties.keywords = "vibe coding, AI app development, context engineering, QA, workflow"

OUT.parent.mkdir(parents=True, exist_ok=True)
doc.save(OUT)
print(OUT.resolve())
