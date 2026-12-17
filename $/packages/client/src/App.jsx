import { CssBaseline, StyledEngineProvider, ThemeProvider } from "@mui/material";
import { BrowserRouter } from "react-router";
import AppRoutes from "@/components/AppRoutes";
// import { DarkTheme, LightTheme } from "@/theme/~~index";
import { theme } from "@/theme";

/**
 * @returns {React.JSX.Element}
 */
const App = () => (
	<StyledEngineProvider injectFirst>
		<ThemeProvider disableTransitionOnChange theme={theme}>
			<CssBaseline enableColorScheme />
			<BrowserRouter>
				<AppRoutes />
			</BrowserRouter>
		</ThemeProvider>
	</StyledEngineProvider>
);

export default App;
