# Progressive disclosure and staged disclosure

- Source: Progressive Disclosure — https://www.nngroup.com/articles/progressive-disclosure/ (accessed 2026-11-30)
- Publisher: Nielsen Norman Group (published 3 December 2006)
- Licence: proprietary (publisher's terms) · Copy in repo: link only

Why this matters for ux-architect: the agent uses progressive disclosure to decide what goes on a screen now and what goes behind a control. This article defines progressive and staged disclosure, gives a limit on the number of levels and says how to decide what goes first.

## Key facts
- Progressive disclosure shows people a small set of the most important options first and offers a larger set of specialised options only on request, so most people finish their task without the extra complexity.
- The classic progressive disclosure example is a print dialog with a few core settings and an advanced button for secondary options such as scaling or reverse page order.
- Staged disclosure is a variant where people move through a linear sequence of steps with a subset of options at each step; wizards are the standard example.
- Progressive disclosure is hierarchical (people visit secondary features and usually return) and mainly helps learnability; staged disclosure is linear and mainly helps simplicity, because each step has one clear purpose.
- Staged disclosure works well when a task splits into distinct steps with little interaction between them, and poorly when steps depend on each other and people must keep switching back and forth.
- The first requirement of progressive disclosure is to put frequently needed features up front and keep the initial display uncrowded and free of confusing features.
- The second requirement of progressive disclosure is an obvious path to secondary features: a clearly visible, well-labelled control with strong information scent.
- To decide what belongs up front, the progressive disclosure article recommends task analysis and field studies, frequency-of-use statistics, web analytics combined with usability testing, and instrumenting code to log feature use.
- The progressive disclosure article recommends two levels as the maximum; designs with three or more levels usually have poor usability because people get lost moving between them.
- If three or more levels seem necessary, the article says to simplify first, or else group advanced features into logical chunks so people check only one place, using card sorting and user testing to confirm.
- Offering multiple routes to the same secondary options generally defeats the purpose of progressive disclosure, unless every route is clearly labelled.
- The progressive disclosure article says the pattern improves three of the five usability components: learnability, efficiency of use and error rate.
- In the article's hotel booking example, a single screen worked for comparing rooms, prices and dates, but including address and payment fields caused errors; a two-screen design with payment moved to the second screen was judged better than one screen or five screens.

## How to apply it here
- For each screen, list features by frequency of use; keep the frequent ones visible and put the rest behind one clearly labelled "More options" or "Advanced" control.
- Never nest disclosure more than two levels deep in a wireframe.
- Use a staged (wizard) flow only when steps are independent; keep comparison tasks on one screen.
