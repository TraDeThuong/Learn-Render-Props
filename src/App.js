import { useState } from "react";
import { faker } from "@faker-js/faker";
import "./styles.css";
import withToggles from "./HOC";

// Generate 20 fake products for demo
const products = Array.from({ length: 20 }, () => {
  return {
    productName: faker.commerce.productName(),
    description: faker.commerce.productDescription(),
    price: faker.commerce.price(),
  };
});

// Generate 15 fake companies for demo
const companies = Array.from({ length: 15 }, () => {
  return {
    companyName: faker.company.name(),
    phrase: faker.company.catchPhrase(),
  };
});

// Component to display a single product
// This component ONLY cares about displaying product data
function ProductItem({ product }) {
  return (
    <li className="product">
      <p className="product-name">{product.productName}</p>
      <p className="product-price">${product.price}</p>
      <p className="product-description">{product.description}</p>
    </li>
  );
}

// Component to display a single company
// This component manages its own visibility state
function CompanyItem({ company, defaultVisibility }) {
  const [isVisible, setIsVisisble] = useState(defaultVisibility);

  return (
    <li
      className="company"
      onMouseEnter={() => setIsVisisble(true)}
      onMouseLeave={() => setIsVisisble(false)}
    >
      <p className="company-name">{company.companyName}</p>
      {isVisible && (
        <p className="company-phrase">
          <strong>About:</strong> {company.phrase}
        </p>
      )}
    </li>
  );
}

/**
 * LIST COMPONENT - DEMONSTRATES RENDER PROPS PATTERN ✨
 *
 * This component shows how Render Props work:
 * Instead of caring HOW to display items, it receives a FUNCTION
 * that tells it HOW to display each item.
 *
 * Props:
 * - title: The heading for the list
 * - items: Array of data to display
 * - render: A FUNCTION that receives an item and returns JSX
 *   Example: (item) => <ItemComponent item={item} />
 */
function List({ title, items, render }) {
  // Manage open/closed state
  const [isOpen, setIsOpen] = useState(true);

  // Manage collapsed state (show only first 3 items)
  const [isCollapsed, setIsCollapsed] = useState(false);

  // Determine which items to show based on collapsed state
  const displayItems = isCollapsed ? items.slice(0, 3) : items;

  // Toggle the open/closed state
  function toggleOpen() {
    setIsOpen((isOpen) => !isOpen);
    setIsCollapsed(false); // Reset collapsed when toggling
  }

  return (
    <div className="list-container">
      <div className="heading">
        <h2>{title}</h2>
        <button onClick={toggleOpen}>
          {isOpen ? <span>&or;</span> : <span>&and;</span>}
        </button>
      </div>

      {isOpen && (
        <ul className="list">
          {/* THE KEY PART - RENDER PROP IN ACTION!
              For each item in displayItems, call the render function
              The render function returns JSX for how to display that item
              Example:
              - Item: { productName: "Widget", price: "$10" }
              - render(item) returns: <ProductItem product={item} />
          */}
          {displayItems.map(render)}
        </ul>
      )}

      {/* Toggle between showing all items and showing only 3 */}
      <button onClick={() => setIsCollapsed((isCollapsed) => !isCollapsed)}>
        {isCollapsed ? `Show all ${items.length}` : "Show less"}
      </button>
    </div>
  );
}

export default function App() {
  return (
    <div>
      <h1>Render Props Demo</h1>

      <div className="col-2">
        {/* 
          EXAMPLE 1: Using List with Products
          
          The List component is reusable! We pass:
          1. title: What to call this list
          2. items: The data to display (products array)
          3. render: A FUNCTION that describes how to display each product
          
          When List renders, it will call this render function for EACH product:
          render(product1) → <ProductItem key="..." product={product1} />
          render(product2) → <ProductItem key="..." product={product2} />
          ... and so on
        */}
        <List
          title="Products"
          items={products}
          render={(product) => (
            <ProductItem key={product.productName} product={product} />
          )}
        />

        {/* 
          EXAMPLE 2: Using the SAME List component with Companies
          
          Notice we're using the exact same List component!
          The only difference is:
          1. Different title
          2. Different items (companies instead of products)
          3. Different render function (uses CompanyItem instead of ProductItem)
          
          This shows the power of Render Props - one component, many use cases!
        */}
        <List
          title="Companies"
          items={companies}
          render={(company) => (
            <CompanyItem
              key={company.companyName}
              company={company}
              defaultVisibility={false}
            />
          )}
        />
      </div>
    </div>
  );
}

