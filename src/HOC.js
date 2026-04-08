import { useState } from "react";

/**
 * HOC (Higher Order Component) PATTERN
 *
 * This is an ALTERNATIVE to Render Props that solves the same problem.
 *
 * HOC is a function that:
 * 1. Takes a component as input (WrappedComponent)
 * 2. Adds logic/state to it
 * 3. Returns a new enhanced component
 *
 * How it differs from Render Props:
 * - Render Props: "Tell me HOW to render" (pass a function)
 * - HOC: "Here, I'll wrap your component" (pass a component)
 *
 * COMPARISON:
 *
 * Render Props way:
 *   <List items={data} render={(item) => <Item {...item} />} />
 *
 * HOC way:
 *   const EnhancedList = withToggles(ItemList);
 *   <EnhancedList items={data} />
 */
export default function withToggles(WrappedComponent) {
  // Return a new component that has toggle functionality
  return function List(props) {
    // In HOC, WE manage the state and logic
    const [isOpen, setIsOpen] = useState(true);
    const [isCollapsed, setIsCollapsed] = useState(false);

    const displayItems = isCollapsed ? props.items.slice(0, 3) : props.items;

    function toggleOpen() {
      setIsOpen((isOpen) => !isOpen);
      setIsCollapsed(false);
    }

    return (
      <div className="list-container">
        <div className="heading">
          <h2>{props.title}</h2>
          <button onClick={toggleOpen}>
            {isOpen ? <span>&or;</span> : <span>&and;</span>}
          </button>
        </div>
        {/* Pass the modified items to the wrapped component */}
        {isOpen && <WrappedComponent {...props} items={displayItems} />}

        <button onClick={() => setIsCollapsed((isCollapsed) => !isCollapsed)}>
          {isCollapsed ? `Show all ${props.items.length}` : "Show less"}
        </button>
      </div>
    );
  };
}
