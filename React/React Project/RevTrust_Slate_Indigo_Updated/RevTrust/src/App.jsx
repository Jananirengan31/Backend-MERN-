import AppRoutes from './routes/AppRoutes';
import { AuthProvider } from './context/AuthContext';
import { ReviewProvider } from './context/ReviewContext';
import { ProductProvider } from './context/ProductContext';

export default function App() {
  return (
    <AuthProvider>
      <ProductProvider>
        <ReviewProvider>
          <AppRoutes />
        </ReviewProvider>
      </ProductProvider>
    </AuthProvider>
  );
}
