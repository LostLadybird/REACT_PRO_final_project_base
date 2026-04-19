import { createBrowserRouter } from 'react-router-dom';
import { CartPage } from '../../../pages/CartPage';
import { FavoritesPage } from '../../../pages/FavoritesPage';
import { HomePage } from '../../../pages/HomePage';
import { NotFoundPage } from '../../../pages/NotFoundPage';
import { ProductPage } from '../../../pages/ProductPage';
import { ProfilePage } from '../../../pages/ProfilePage';
import { SignInPage } from '../../../pages/SignInPage';
import { SignUpPage } from '../../../pages/SignUpPage';
import { App } from '../../App';
import { RoutePath } from '../types';
import { CreateProductForm } from '../../../widgets/CreateProductForm';

export const router = createBrowserRouter([
	{
		path: RoutePath.home,
		element: <App />,
		children: [
			{
				index: true,
				element: <HomePage />,
			},
			{
				path: RoutePath.favorites,
				element: <FavoritesPage />,
			},
			{
				path: RoutePath.products,
				element: <ProductPage />,
			},
			{
				path: RoutePath.profile,
				element: <ProfilePage />,
			},
			{
				path: RoutePath.cart,
				element: <CartPage />,
			},
			{
				path: RoutePath.signup,
				element: <SignUpPage />,
			},
			{
				path: RoutePath.signin,
				element: <SignInPage />,
			},
			{
				path: RoutePath.create_product,
				element: <CreateProductForm />,
			},
			// last route
			{
				path: RoutePath.not_found,
				element: <NotFoundPage />,
			},
		],
	},
]);
