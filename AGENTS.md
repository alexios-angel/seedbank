# Instructions for AI assistants

- To start a project from a template, see the README. This file is about changing the templates.
- Each folder is a template, and `common/` goes into every project. `seed-ling`, `seed_ling` and
  `SEED_LING` stand for the project's name; `plant` replaces them.
- `plant` takes the last commit, so commit first. Then run `./test` with the kinds that changed.
- A template must pass its own `./check` with a short name and a long one: formatters wrap lines by
  their length, lock files are sorted by name, and in a name of one word `seed-ling` and `seed_ling`
  become the same.

The rules for commits are those in [common/AGENTS.md](common/AGENTS.md).
