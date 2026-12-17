import { CircularProgress, Stack, Typography } from "@mui/material";

/**
 * @returns {React.JSX.Element}
 */
const LoadingSpinner = () => (
	<Stack
		sx={{
			height: "100vh",
			justifyContent: "center",
		}}
	>
		<Stack
			spacing={1}
			sx={{
				alignItems: "center",
				justifyContent: "center",
			}}
		>
			<CircularProgress />
			<Typography variant="h6">Loading...</Typography>
		</Stack>
	</Stack>
);

export default LoadingSpinner;
