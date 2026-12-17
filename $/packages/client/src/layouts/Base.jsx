import { Container } from "@mui/material";
import { Outlet } from "react-router";

/**
 * @returns {React.JSX.Element}
 */
const BaseLayout = () => (
	<Container component="main" maxWidth="lg" sx={{ py: 3 }}>
		<Outlet />
	</Container>
);

export default BaseLayout;
