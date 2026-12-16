
import { Routes, Route, Navigate } from "react-router-dom";

import CustomerLayout from "../layouts/CustomerLayout";

import Overview from "../pages/customer/Overview";
import ProductAnalyzer from "../pages/customer/ProductAnalyzer";
import CSVUpload from "../pages/customer/CSVUpload";

const AppRoutes = () => {
  return (
    <Routes>

      <Route path="/" element={<Navigate to="/customer/overview" replace />} />

      <Route path="/customer" element={<CustomerLayout />}>

        <Route
          index
          element={<Navigate to="overview" replace />}
        />

        <Route
          path="overview"
          element={<Overview />}
        />

        <Route
          path="product-analyzer"
          element={<ProductAnalyzer />}
        />

        <Route
          path="csv-upload"
          element={<CSVUpload />}
        />

      </Route>

      <Route
        path="*"
        element={<Navigate to="/customer/overview" replace />}
      />

    </Routes>
  );
};

export default AppRoutes;
