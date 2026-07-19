import { NavLink, useNavigate } from "react-router";
import { Container } from "./Container";
import { AuthContext } from "../../context/AuthContext";
import { useContext, useState } from "react";
import { HiMenuAlt3 } from "react-icons/hi";
import Button from "../ui/Button";
import { cn } from "../../utils/cn";
import { RxCross1 } from "react-icons/rx";
import { FaMoon } from "react-icons/fa";

const navItemsByRole = {
	anonymous: [
		{ label: "Home", to: "/" },
		{ label: "Movies", to: "/movies" },
		{ label: "Login", to: "/login" },
		{ label: "Register", to: "/register" },
	],
	CUSTOMER: [
		{ label: "Home", to: "/" },
		{ label: "Movies", to: "/movies" },
		{ label: "Profile", to: "/profile" },
	],
	MANAGER: [
		{ label: "Home", to: "/" },
		{ label: "Manage", to: "/manage" },
	],
};

export function Header({ className = "", ...props }) {
	const { user, logout } = useContext(AuthContext);
	const role = user?.roleName ?? user?.role;
	const navItems = navItemsByRole[role] ?? navItemsByRole.anonymous;

	const navigate = useNavigate();

	const [isNavOpen, setIsNavOpen] = useState(false);

	return (
		<header
			className={`bg-origin text-text-origin border-b border-origin-subtle sticky top-0 z-50 ${className}`}
			{...props}
		>
			<Container className="flex items-center justify-between h-16 gap-4">
				<div
					className="flex items-center gap-2 font-bold text-lg select-none cursor-pointer"
					onClick={() => navigate("/")}
				>
					<FaMoon></FaMoon>
					<span>Movies</span>
				</div>

				<nav className="hidden lg:flex gap-5">
					{navItems.map((item) => (
						<NavLink
							key={item.to}
							to={item.to}
							className={<Button variant="underlink"></Button>}
							end={item.to === "/"}
						>
							{item.label}
						</NavLink>
					))}
				</nav>

				{user && (
					<div className="flex items-center gap-3">
						<span className="text-sm text-stone-600 hidden sm:block">
							<Button variant="none" onClick={() => navigate("/profile")}>
								{user.fullName ?? user.email}
							</Button>
						</span>
						<button
							onClick={logout}
							className="hidden sm:block cursor-pointer text-sm font-medium px-3 py-1.5 rounded-lg border border-stone-300 text-stone-600 hover:bg-red-50 hover:text-red-600 hover:border-red-300 transition-colors"
						>
							Logout
						</button>
					</div>
				)}

				<Button
					variant="none"
					className="text-lg lg:hidden inline-block hover:border-white border border-origin p-2 rounded-md"
					onClick={() => setIsNavOpen(true)}
				>
					<HiMenuAlt3 />
				</Button>

				<div
					className={cn(
						"text-text-origin fixed h-screen w-screen top-0 bottom-0 overflow-y-scroll",
						"bg-bg-surface/70 backdrop-blur-sm transition-[left] duration-300",
						isNavOpen ? "left-0" : "left-full",
					)}
				>
					<div className="flex flex-col p-10 mt-5 gap-2 max-w-125 m-auto relative">
						{navItems.map((item) => (
							<NavLink
								key={item.to}
								to={item.to}
								className={({ isActive }) =>
									cn(
										"cursor-pointer items-center justify-center text-lg font-medium outline-none text-nowrap",
										"bg-origin my-1.5 ps-3 pr-1.5 text-text-origin transition-colors duration-300 border-l-3",
										isActive
											? "border-l-white"
											: "border-l-transparent hover:border-l-white",
									)
								}
								onClick={() => setIsNavOpen(false)}
								end={item.to === "/"}
							>
								{item.label}
							</NavLink>
						))}

						{user && (
							<div className="ps-5 mt-10 flex flex-col items-start gap-3">
								<span className="text-base text-text-origin">
									{user.fullName ?? user.email}
								</span>
								<Button variant="primary" className="text-sm" onClick={logout}>Logout</Button>
							</div>
						)}
						<Button
							variant="none"
							className="hover:border-origin p-2 aspect-square bg-transparent cursor-pointer absolute top-2 right-5"
							onClick={() => setIsNavOpen(false)}
						>
							<RxCross1 className="text-xl text-text-origin" />
						</Button>
					</div>
				</div>
			</Container>
		</header>
	);
}
