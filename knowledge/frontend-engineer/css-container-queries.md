# CSS container size and style queries

- Source: Using container size and style queries (MDN CSS guide) — https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_size_and_style_queries (accessed 2026-11-30)
- Publisher: Mozilla (MDN Web Docs)
- Licence: CC-BY-SA-2.5 (or any later version; code samples CC0), per MDN's attribution and licensing page · Copy in repo: link only

Why this matters for frontend-engineer: responsive components (cards, pricing plans, panels) often need to adapt to the space they are placed in rather than the whole viewport; container queries do that without JavaScript.

## Key facts
- CSS container queries apply styles to elements inside a container based on that container's features, while media queries use the viewport; @container shares media query syntax and logical operators.
- MDN lists five kinds of CSS container queries: size, style, name-only, scroll-state and anchored.
- A CSS size query needs a container with container-type set to size or inline-size (or the container shorthand); without it the size query never matches.
- The CSS container-type default is normal, which does not create a size container but still allows the element to be a style container and a target of name-only queries.
- Declaring a CSS size container adds size containment, which MDN calls a performance necessity and which prevents infinite loops where descendants change the container's size.
- CSS container size queries can test width, height, inline-size, block-size, aspect-ratio and orientation, including range syntax such as @container (10em <= width <= 20em).
- Without a container name, an @container query matches the nearest ancestor that is a container; container-name accepts a list of case-sensitive names, and a named query only matches containers with that name.
- Setting container-name: none removes names but does not stop an element acting as a container; to opt out, MDN suggests a name that no query uses.
- CSS container style queries use style() and evaluate the container's computed styles; any element can be a style container and no container-type is needed.
- CSS container style queries currently only support custom properties; style queries for regular properties such as font-weight are not yet supported in any browser.
- A valueless style query like style(--theme) is always true for an unregistered custom property that is set, but for a property registered with @property it is true only when the value differs from initial-value.
- In CSS style queries, plain syntax style(--n: 3) compares token strings and does not evaluate calc(), while range syntax style(--n = 3) evaluates both sides numerically.
- MDN warns not to apply queried styles to the element that carries the query, because it may cause an infinite loop.

## How to apply it here
- Make each reusable card or panel wrapper an inline-size container and write its breakpoints with @container, so it works in sidebars and full-width layouts alike.
- Use style queries on custom properties (for example a --variant token) for theme variants instead of extra classes.
