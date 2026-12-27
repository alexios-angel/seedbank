# seedbank

Pick a seed, plant it, and a project grows: templates that build, test and check themselves from the
first minute.

| Seed | What grows |
| --- | --- |
| `python` | uv, ruff, ty, pytest |
| `rust` | cargo, clippy, rustfmt, clap |
| `python-rust` | A Rust crate, and a Python package around it: PyO3, maturin, uv |
| `web` | TypeScript or JavaScript, SCSS, and a page that is saved as HTML and as XHTML: bun, Vite |
| `java` | JDK 25, JUnit, Maven through its wrapper |
| `cpp` | A C library, a C++23 program and tests: CMake presets, Ninja, sanitizers |

Each one comes with:

- `./check`, the one script that both people and CI run,
- an ignore file from [the gitignore fork](https://github.com/alexios-angel/gitignore/tree/main/Projects),
- [kernel-style-hooks](https://github.com/alexios-angel/kernel-style-hooks) and
  [ai-coauthor-hook](https://github.com/alexios-angel/ai-coauthor-hook) on each commit,
- `AGENTS.md`, `.editorconfig`, `.gitattributes`, a licence (MIT) and GitHub Actions.

## Plant

```sh
gh repo clone alexios-angel/seedbank /tmp/seedbank -- --depth 1
/tmp/seedbank/plant python ~/code/my-tool
```

The project takes the folder's name, `my-tool` for the package and `my_tool` in code. Nothing is
committed yet, and git uses your own name and address.

## Tend

`./test` plants every kind under a short and a long name and runs its `./check`; `./test python rust`
does so for these two. Bring the ignore files up to date from the fork:

```sh
gh repo clone alexios-angel/gitignore /tmp/gitignore -- --depth 1
for seed in Python Rust Python-Rust Web Java; do
  cp "/tmp/gitignore/Projects/$seed.gitignore" "${seed,,}/.gitignore"
done
cp /tmp/gitignore/Projects/C-C++.gitignore cpp/.gitignore
```

[MIT](LICENSE)
