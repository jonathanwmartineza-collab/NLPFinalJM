# What a repository README should hold (GitHub Docs)

- Source: About the repository README file - GitHub Docs — https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes (accessed 2026-11-30)
- Publisher: GitHub
- Licence: proprietary (publisher's terms) · Copy in repo: link only

Why this matters for technical-writer: "write a README a beginner can follow" is one of the agent's most common requests. GitHub's own docs list what a README usually covers, where GitHub looks for it, its size limit and how links inside it should be written.

## Key facts
- GitHub Docs says a README tells people why a project is useful, what they can do with it and how they can use it.
- GitHub Docs lists five things a README typically covers: what the project does, why it is useful, how users get started, where users get help, and who maintains and contributes to the project.
- GitHub Docs says a README is often the first item a visitor sees when visiting a repository.
- GitHub Docs says a README works alongside a licence, a citation file, contribution guidelines and a code of conduct to set expectations and manage contributions.
- GitHub automatically shows a README placed in the repository's hidden `.github` directory, the root directory or the `docs` directory.
- When a repository has several README files, GitHub picks the one to show in this order: `.github` directory first, then the root directory, then the `docs` directory.
- GitHub truncates any README content beyond 500 KiB when the README is viewed on GitHub.
- GitHub automatically builds a table of contents from section headings for any rendered Markdown file, including READMEs, shown under the Outline menu.
- GitHub creates an anchor for every heading in a rendered Markdown file, so readers can link directly to any section of a README.
- GitHub Docs recommends relative links and image paths for files inside the same repository, because absolute links may not work in clones; GitHub adjusts relative links to the current branch.
- In a GitHub README, a link starting with `/` is relative to the repository root, and `./` and `../` operands work as usual.
- GitHub Docs says Markdown link text must stay on a single line; link text broken across lines does not work.
- GitHub Docs says a README should contain only what developers need to get started using and contributing, and that longer documentation suits a wiki.

## How to apply it here
- Open a beginner README with one sentence on what the project does and who it is for, then a numbered "Get started" section.
- Keep the README short and link out (with relative links) to longer guides, the changelog and contribution notes.
- Use clear headings, because GitHub turns them into the outline and into linkable anchors for help answers.
