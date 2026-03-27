import React from "react";
import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="p-5">
      <h2 className="text-2xl font-bold mb-5">Dashboard</h2>

      <ul className="space-y-3">
        <li><Link to="/">Ecommerce</Link></li>
        <li><Link to="/orders">Orders</Link></li>
        <li><Link to="/employees">Employees</Link></li>
        <li><Link to="/customers">Customers</Link></li>
        <li><Link to="/kanban">Kanban</Link></li>
        <li><Link to="/editor">Editor</Link></li>
        <li><Link to="/calendar">Calendar</Link></li>
        <li><Link to="/colorpicker">Color Picker</Link></li>
        <li><Link to="/stacked">Stacked Chart</Link></li>
        <li><Link to="/pie">Pie Chart</Link></li>
        <li><Link to="/line">Line Chart</Link></li>
        <li><Link to="/bar">Bar Chart</Link></li>
      </ul>
    </div>
  );
};

export default Sidebar;