import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import MenuIcon from "@mui/icons-material/Menu";
import {
	AppBar,
	alpha,
	Box,
	Button,
	Container,
	Drawer,
	IconButton,
	MenuItem,
	styled,
	Toolbar,
} from "@mui/material";
import { useState } from "react";
import { useNavigate } from "react-router";

import ColorModeIconDropdown from "../theme/ColorModeIconDropdown";

const StyledToolbar = styled(Toolbar)(({ theme }) => ({
	alignItems: "center",
	backdropFilter: "blur(24px)",
	backgroundColor: theme.vars
		? `rgba(${theme.vars.palette.background.defaultChannel} / 0.4)`
		: alpha(theme.palette.background.default, 0.4),
	borderBottom: "1px solid",
	borderColor: (theme.vars || theme).palette.divider,
	borderRadius: `calc(${theme.shape.borderRadius}px + 8px)`,
	boxShadow: (theme.vars || theme).shadows[1],
	display: "flex",
	flexShrink: 0,
	justifyContent: "space-between",
	padding: "8px 12px",
}));

export default function NavBar() {
	const [open, setOpen] = useState(false);

	const navigate = useNavigate();

	const toggleDrawer = (newOpen) => () => {
		setOpen(newOpen);
	};

	return (
		<AppBar
			enableColorOnDark
			position="fixed"
			sx={{
				backgroundImage: "none",
				bgcolor: "transparent",
				boxShadow: 0,
				mt: "calc(var(--template-frame-height, 0px) + 14px)",
			}}
		>
			<Container maxWidth="lg">
				<StyledToolbar disableGutters>
					<Box sx={{ alignItems: "center", display: "flex", flexGrow: 1, px: 0 }}>
						<Box sx={{ display: { sm: "flex", xs: "none" } }}>
							<Button
								color="info"
								onClick={() => navigate("ship-components")}
								size="small"
								variant="text"
							>
								Ship Components
							</Button>
							{/* <Button variant="text" color="info" size="small">
                Testimonials
              </Button>
              <Button variant="text" color="info" size="small">
                Highlights
              </Button>
              <Button variant="text" color="info" size="small">
                Pricing
              </Button> */}
							{/* <Button
                variant="text"
                color="info"
                size="small"
                sx={{ minWidth: 0 }}
              >
                FAQ
              </Button>
              <Button
                variant="text"
                color="info"
                size="small"
                sx={{ minWidth: 0 }}
              >
                Blog
              </Button> */}
						</Box>
					</Box>
					<Box
						sx={{
							alignItems: "center",
							display: { sm: "flex", xs: "none" },
							gap: 1,
						}}
					>
						{/* <Button color="primary" variant="text" size="small">
              Sign in
            </Button>
            <Button color="primary" variant="contained" size="small">
              Sign up
            </Button> */}
						<ColorModeIconDropdown />
					</Box>
					<Box sx={{ display: { sm: "none", xs: "flex" }, gap: 1 }}>
						<ColorModeIconDropdown size="medium" />
						<IconButton aria-label="Menu button" onClick={toggleDrawer(true)}>
							<MenuIcon />
						</IconButton>
						<Drawer
							anchor="top"
							onClose={toggleDrawer(false)}
							open={open}
							PaperProps={{
								sx: {
									top: "var(--template-frame-height, 0px)",
								},
							}}
						>
							<Box sx={{ backgroundColor: "background.default", p: 2 }}>
								<Box
									sx={{
										display: "flex",
										justifyContent: "flex-end",
									}}
								>
									<IconButton onClick={toggleDrawer(false)}>
										<CloseRoundedIcon />
									</IconButton>
								</Box>
								<MenuItem onClick={() => navigate("ship-components")}>Ship Components</MenuItem>
								{/* <MenuItem>Testimonials</MenuItem> */}
								{/* <MenuItem>Highlights</MenuItem> */}
								{/* <MenuItem>Pricing</MenuItem> */}
								{/* <MenuItem>FAQ</MenuItem> */}
								{/* <MenuItem>Blog</MenuItem> */}
								{/* <Divider sx={{ my: 3 }} /> */}
								{/* <MenuItem>
                  <Button color="primary" variant="contained" fullWidth>
                    Sign up
                  </Button>
                </MenuItem>
                <MenuItem>
                  <Button color="primary" variant="outlined" fullWidth>
                    Sign in
                  </Button>
                </MenuItem> */}
							</Box>
						</Drawer>
					</Box>
				</StyledToolbar>
			</Container>
		</AppBar>
	);
}
