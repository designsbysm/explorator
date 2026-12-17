import type { Metadata } from "next";
import { Open_Sans } from "next/font/google";
import "@/app/globals.css";

const openSans = Open_Sans({
	subsets: ["latin"],
});

export const metadata: Metadata = {
	description:
		"I'm Scott A. Matthews, a freelance creative problem solver, specializing in website design/websites and graphic design.",
	title: {
		default: "Scott A. Matthews :: Freelance Creative Problem Solver",
		template: "%s :: Scott A. Matthews",
	},
};

const Layout = ({ children }: LayoutProps<"/">) => (
	<html className={`${openSans.className} h-full antialiased`} lang="en">
		<body>
			<div>{children}</div>
		</body>
	</html>
);

export default Layout;
