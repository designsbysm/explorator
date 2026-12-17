import { Navigate, Route, Routes } from "react-router";

import BaseLayout from "@/layouts/Base";
import ShipComponents from "@/pages/ShipComponents";
import Test from "@/pages/Test";

const AppRoutes = () => (
	<Routes>
		<Route element={<BaseLayout />} path="/">
			{/* <Route path="ship-components" element={<ShipComponents />} /> */}
			<Route element={<Test />} path="test" />
			<Route element={<ShipComponents />} index />
		</Route>
		<Route element={<Navigate to="/" />} path="*" />
	</Routes>
);

export default AppRoutes;
