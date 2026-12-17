import DarkModeIcon from "@mui/icons-material/DarkModeRounded";
import LightModeIcon from "@mui/icons-material/LightModeRounded";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import { useColorScheme } from "@mui/material/styles";
import * as React from "react";

// export default function ColorModeIconDropdown(props: IconButtonOwnProps) {
export default function ColorModeIconDropdown(props) {
	const { mode, systemMode, setMode } = useColorScheme();
	// const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
	const [anchorEl, setAnchorEl] = React.useState(null);
	const open = Boolean(anchorEl);
	// const handleClick = (event: React.MouseEvent<HTMLElement>) => {
	const handleClick = (event) => {
		setAnchorEl(event.currentTarget);
	};
	const handleClose = () => {
		setAnchorEl(null);
	};
	// const handleMode = (targetMode: "system" | "light" | "dark") => () => {
	const handleMode = (targetMode) => () => {
		setMode(targetMode);
		handleClose();
	};
	if (!mode) {
		return (
			<Box
				data-screenshot="toggle-mode"
				sx={(theme) => ({
					border: "1px solid",
					borderColor: (theme.vars || theme).palette.divider,
					borderRadius: (theme.vars || theme).shape.borderRadius,
					display: "inline-flex",
					height: "2.25rem",
					verticalAlign: "bottom",
					width: "2.25rem",
				})}
			/>
		);
	}
	// const resolvedMode = (systemMode || mode) as "light" | "dark";
	const resolvedMode = systemMode || mode;
	const icon = {
		dark: <DarkModeIcon />,
		light: <LightModeIcon />,
	}[resolvedMode];
	return (
		<React.Fragment>
			<IconButton
				aria-controls={open ? "color-scheme-menu" : undefined}
				aria-expanded={open ? "true" : undefined}
				aria-haspopup="true"
				data-screenshot="toggle-mode"
				disableRipple
				onClick={handleClick}
				size="small"
				{...props}
			>
				{icon}
			</IconButton>
			<Menu
				anchorEl={anchorEl}
				anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
				id="account-menu"
				onClick={handleClose}
				onClose={handleClose}
				open={open}
				slotProps={{
					paper: {
						elevation: 0,
						sx: {
							my: "4px",
						},
						variant: "outlined",
					},
				}}
				transformOrigin={{ horizontal: "right", vertical: "top" }}
			>
				<MenuItem onClick={handleMode("system")} selected={mode === "system"}>
					System
				</MenuItem>
				<MenuItem onClick={handleMode("light")} selected={mode === "light"}>
					Light
				</MenuItem>
				<MenuItem onClick={handleMode("dark")} selected={mode === "dark"}>
					Dark
				</MenuItem>
			</Menu>
		</React.Fragment>
	);
}
