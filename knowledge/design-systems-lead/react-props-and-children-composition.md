# React props and children: the basis of composable components

- Source: Passing Props to a Component — https://react.dev/learn/passing-props-to-a-component (accessed 2026-11-30)
- Publisher: React (react.dev, Meta Open Source)
- Licence: unconfirmed (licence not stated on the page as read) · Copy in repo: link only

Why this matters for design-systems-lead: the design system prefers composition (Card, Card.Header, Card.Body) over one component with many boolean props. React's own guidance on props, defaults, spreading and the children prop is the foundation for that API style.

## Key facts
- In React, components communicate through props: a parent passes information to a child as props, and props can hold any JavaScript value, including objects, arrays and functions.
- A React component function receives a single argument, the props object; destructuring it, as in function Avatar({ person, size }), reads individual props.
- A React prop default is set in the destructuring, as in size = 100, and is used only when the prop is missing or passed as undefined.
- A React prop default is not used when the prop is passed as null or 0; only a missing or undefined value falls back to the default.
- React's JSX spread syntax, as in Avatar {...props}, forwards all props to a child without listing them.
- React's docs advise using prop spreading with restraint; spreading in every other component often means the components should be split and given children as JSX instead.
- When JSX is nested inside a component tag, React passes that nested content to the parent component in a prop called children.
- React describes a component with a children prop as having a hole that its parent can fill with arbitrary JSX, and says children is often used for visual wrappers such as panels and grids.
- A React wrapper component such as Card does not need to know what is rendered inside its children, which makes it reusable across many contents.
- React props are immutable, read-only snapshots: every render receives a new props object, and a component must not change its own props.
- When a React component needs to respond to user input, it uses state rather than modifying props; the parent passes new props when data changes.
- React props let parent and child components be reasoned about independently: a parent can change the values it passes without knowing how the child uses them.

## How to apply it here
- Prefer slot-style composition with children (for example a Card that renders a header, body and footer passed as children) over adding a new boolean prop for each layout variation.
- Give each component prop a documented default in its spec, and remember that null and 0 do not trigger the default.
- Limit prop spreading to thin wrappers that forward native attributes (such as aria-* props on a Button) to the underlying element.
