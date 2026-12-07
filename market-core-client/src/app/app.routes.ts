import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { adminGuard } from './core/guards/admin.guard';

export const routes: Routes = [
  {
    path: '',
    title: '',
    data: { seo: { description: 'Shop curated products from trusted sellers on MarketCore. Browse categories, secure checkout and real-time order tracking.' } },
    loadComponent: () => import('./features/home/home.component').then(m => m.HomeComponent)
  },
  {
    path: 'auth/login',
    title: 'Log In',
    data: { seo: { description: 'Log in to your MarketCore account to manage your cart and orders.', noindex: true } },
    loadComponent: () => import('./features/auth/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'auth/register',
    title: 'Create Account',
    data: { seo: { description: 'Create a free MarketCore account to shop, track orders in real time and leave product reviews.', noindex: true } },
    loadComponent: () => import('./features/auth/register/register.component').then(m => m.RegisterComponent)
  },
  {
    path: 'auth/verify-email',
    title: 'Verify Email',
    data: { seo: { noindex: true } },
    loadComponent: () => import('./features/auth/verify-email/verify-email.component').then(m => m.VerifyEmailComponent)
  },
  {
    path: 'auth/forgot-password',
    title: 'Forgot Password',
    data: { seo: { noindex: true } },
    loadComponent: () => import('./features/auth/forgot-password/forgot-password.component').then(m => m.ForgotPasswordComponent)
  },
  {
    path: 'auth/reset-password',
    title: 'Reset Password',
    data: { seo: { noindex: true } },
    loadComponent: () => import('./features/auth/reset-password/reset-password.component').then(m => m.ResetPasswordComponent)
  },
  {
    path: 'products',
    title: 'All Products',
    data: { seo: { description: 'Browse all products on MarketCore: filter by category, search by name and compare prices from trusted sellers.' } },
    loadComponent: () => import('./features/products/product-list/product-list.component').then(m => m.ProductListComponent)
  },
  {
    path: 'products/create',
    title: 'Add Product',
    data: { seo: { noindex: true } },
    loadComponent: () => import('./features/products/create-product/create-product.component').then(m => m.CreateProductComponent),
    canActivate: [adminGuard]
  },
  {
    path: 'products/:id',
    title: 'Product',
    loadComponent: () => import('./features/products/product-detail/product-detail.component').then(m => m.ProductDetailComponent)
  },
  {
    path: 'cart',
    title: 'Shopping Cart',
    data: { seo: { noindex: true } },
    loadComponent: () => import('./features/cart/cart.component').then(m => m.CartComponent),
    canActivate: [authGuard]
  },
  {
    path: 'checkout',
    title: 'Checkout',
    data: { seo: { noindex: true } },
    loadComponent: () => import('./features/orders/checkout/checkout.component').then(m => m.CheckoutComponent),
    canActivate: [authGuard]
  },
  {
    path: 'orders',
    title: 'My Orders',
    data: { seo: { noindex: true } },
    loadComponent: () => import('./features/orders/order-list/order-list.component').then(m => m.OrderListComponent),
    canActivate: [authGuard]
  },
  {
    path: 'orders/:id',
    title: 'Order Details',
    data: { seo: { noindex: true } },
    loadComponent: () => import('./features/orders/order-detail/order-detail.component').then(m => m.OrderDetailComponent),
    canActivate: [authGuard]
  },
  {
    path: 'categories',
    title: 'Manage Categories',
    data: { seo: { noindex: true } },
    loadComponent: () => import('./features/categories/categories.component').then(m => m.CategoriesComponent),
    canActivate: [authGuard]
  },
  {
    path: 'admin',
    title: 'Admin Dashboard',
    data: { seo: { noindex: true } },
    loadComponent: () => import('./features/admin/admin-dashboard.component').then(m => m.AdminDashboardComponent),
    canActivate: [adminGuard]
  },
  {
    path: 'profile',
    title: 'My Profile',
    data: { seo: { noindex: true } },
    loadComponent: () => import('./features/profile/profile.component').then(m => m.ProfileComponent),
    canActivate: [authGuard]
  },
  {
    path: '**',
    title: 'Page Not Found',
    data: { seo: { noindex: true } },
    loadComponent: () => import('./features/not-found/not-found.component').then(m => m.NotFoundComponent)
  }
];
