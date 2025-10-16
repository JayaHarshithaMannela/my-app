import React from "react";
import Dashboard from "./Dashboard";
import ProductCard from "./components/ProductCard";
import JobForm from "./components/JobForm"; // ✅ Add this import

function App() {
  const products = [
    { name: "Laptop", price: 50000, discount: 10 },
    { name: "Mouse", price: 500, discount: 0 },
    { name: "Keyboard", price: 1500, discount: 15 }
  ];

  return (
    <div style={{ padding: "20px" }}>
      {/* Dashboard Section */}
      <h1>Online Course Dashboard</h1>
      <Dashboard
        student="Rahul Sharma"
        courses={[
          { name: "React Fundamentals", progress: 85 },
          { name: "Node.js Basics", progress: 60 },
        ]}
      />

      <hr style={{ margin: "30px 0" }} />

      {/* Product Cards Section */}
      <h1>E-Commerce Product Cards</h1>
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {products.map((p, i) => (
          <ProductCard
            key={i}
            name={p.name}
            price={p.price}
            discount={p.discount}
          />
        ))}
      </div>

      <hr style={{ margin: "30px 0" }} />

      {/* Job Form Section */}
      <h1>Job Application Form</h1>
      <JobForm />
    </div>
  );
}

export default App;
