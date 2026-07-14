# Obsidian Vault — vault/

This folder is an Obsidian-style vault for your intern prep and revision notes. It intentionally keeps study materials separate from the repository's `skills/` directories so your notes and personal study resources don't mix with code or skill metadata.

How to use

- Clone the repo locally (if you haven't):
  git clone https://github.com/Kuro-06/SkillAgents.git

- Open the vault in Obsidian: Open Obsidian → "Open folder as vault" → choose the `vault/` folder inside the repo.

- Recommended subfolders (create as you need):
  - notes/ — topic summaries and long-form notes
  - templates/ — note templates (e.g., study-note.md, interview-question.md)
  - flashcards/ — atomic Q/A for spaced repetition (Anki export friendly)
  - daily/ — daily notes / journaling
  - resources/ — saved links, PDFs, cheatsheets
  - projects/ — small practice projects and writeups

- Keep this vault focused on study content. Do NOT add or move any `skills/` entries into this folder. Skills belong under `skills/` per repo conventions.

Why this exists

- Obsidian stores a lot of local state (workspace, plugins, attachments). This scaffold includes a small .gitignore so you don't accidentally commit local Obsidian state.
- The repo will continue to hold the code-oriented `skills/` tree. The vault is a separate authoring surface you can open in Obsidian.

Linking and tooling

- If you want to (re)link repository skill folders into your local Claude/Agents skills directories, run the repo script (this is unrelated to the vault):

  scripts/link-skills.sh

- The vault is intentionally not symlinked by that script. If you want a local copy of some skill docs in your Obsidian vault, add a short link file (note) that points to the skill's SKILL.md rather than copying files.

What I added

- A small scaffold with guidance and templates so you can open `vault/` in Obsidian immediately.

If you'd like, I can:
- create more templates (interview-question, algorithm-walkthrough, system-design-template)
- add a spaced-repetition flashcard exporter or example cards
- import any existing notes you have into the vault structure

Tell me what templates or categories you'd like first and I'll add them into `vault/`.