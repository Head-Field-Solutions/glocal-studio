import React, { useEffect, useRef, useState, useContext } from "react";
import { Link , useLocation, useNavigate } from 'react-router-dom';
import {
	Grid2 as Grid,
	AppBar,
	Popper,
	Paper,
	Fade
} from '@mui/material';
import { gsap } from "gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";

import { useDevice } from '@/context/DeviceContext';
import { ContactFormContext } from '@/context/ContactFormContext';

import { routes } from "@/utils/routesPath";

import logo from "@/assets/images/logo.webp";

import MegaMenu from "./MegaMenu";
import Menu from "./Menu";
import LinkButton from "./LinkButton";

import * as styles from "./Header.module.scss";

// Register the ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

function Header() {
	const { isMobile } = useDevice();
	const { pathname } = useLocation();
	const { toggleContactForm } = useContext(ContactFormContext);

	const navigate = useNavigate();

	const navBar = useRef(null);
	const anchorEl = useRef(null);
	const scrollTriggerRef = useRef(null);
	const hideAnimRef = useRef(null);
	const menuOpenRef = useRef(false);
	const timeoutRef = useRef(null);

	const [menuOpen, setMenuOpen] = useState(false);

	useEffect(() => {
		menuOpenRef.current = menuOpen;
	}, [menuOpen]);

	const handleMenuEnter = () => {
		if (timeoutRef.current) {
			clearTimeout(timeoutRef.current);
		}
		setMenuOpen(true);
	};

	const handleMenuLeave = () => {
		if (timeoutRef.current) {
			clearTimeout(timeoutRef.current);
		}
		timeoutRef.current = setTimeout(() => {
			setMenuOpen(false);
		}, 250);
	};

	const handleMenuClose = () => {
		if (timeoutRef.current) {
			clearTimeout(timeoutRef.current);
		}
		setMenuOpen(false);
	};

	useEffect(() => {
		const nav = navBar.current;
		if (!nav) return;

		let lastScrollY = typeof window !== 'undefined' ? window.scrollY : 0;
		let isHidden = false;

		const showHeader = () => {
			if (!isHidden) return;
			isHidden = false;
			gsap.to(nav, {
				yPercent: 0,
				duration: 0.35,
				ease: "power2.out",
				overwrite: "auto"
			});
		};

		const hideHeader = () => {
			if (isHidden || menuOpenRef.current) return;
			isHidden = true;
			gsap.to(nav, {
				yPercent: -120,
				duration: 0.35,
				ease: "power2.out",
				overwrite: "auto"
			});
		};

		const handleScroll = () => {
			if (menuOpenRef.current) return;
			const currentScrollY = window.scrollY;

			// Always show at top of page
			if (currentScrollY <= 50) {
				showHeader();
				lastScrollY = currentScrollY;
				return;
			}

			const diff = currentScrollY - lastScrollY;

			// Threshold of 8px to filter out micro-jitters
			if (diff < -8) {
				// Scrolling UP
				showHeader();
			} else if (diff > 8) {
				// Scrolling DOWN
				hideHeader();
			}

			lastScrollY = currentScrollY;
		};

		window.addEventListener("scroll", handleScroll, { passive: true });

		return () => {
			window.removeEventListener("scroll", handleScroll);
			if (timeoutRef.current) {
				clearTimeout(timeoutRef.current);
			}
		};
	}, []);

	// Reset scroll and show navbar on route change
	useEffect(() => {
		if (navBar.current) {
			gsap.set(navBar.current, { yPercent: 0 });
		}
	}, [pathname]);

	useEffect(() => {
		handleMenuClose();
	}, [pathname]);

	const handleLogoClick = () => {
		navigate("/");
	};

	return (
		<AppBar position="fixed" ref={navBar}>
			<Grid container size={12} alignItems="center" className={styles.topSection}>
				<Grid
					size={{
						xs: 6,
						sm: 6,
						md: 2,
						lg: 2
					}}
					className={styles.logoContainer}
				>
					<div>
						<Link
							to={routes.home.href}
							data-replace={routes.home.label}
						>
							<img
								src={logo}
								className={styles.logo}
								alt="Glocal Studio"
								onClick={handleLogoClick}
								role="none"
							/>
						</Link>
					</div>
				</Grid>
				{
					isMobile ? (
						<Grid
							size={{
								xs: 6,
								sm: 6,
								md: 0,
								lg: 0
							}}
							justifyContent="flex-end"
							container
						>
							<Menu />
						</Grid>
					) : (
						<>
							<Grid
								size={{
									xs: 0,
									sm: 0,
									md: 8,
									lg: 8
								}}
							>
								<div className={styles.navBar}>
									<Link
										to={routes.home.href}
										data-replace={routes.home.label}
										className={styles.headerLink}
										onMouseEnter={handleMenuClose}
									>
										<span>{routes.home.label}</span>
									</Link>
									<Link
										to={routes.about.href}
										data-replace={routes.about.label}
										className={styles.headerLink}
										onMouseEnter={handleMenuClose}
									>
										<span>{routes.about.label}</span>
									</Link>
									<Link
										to={routes.services.href}
										data-replace={routes.services.label}
										className={styles.headerLink}
										onMouseEnter={handleMenuEnter}
										onMouseLeave={handleMenuLeave}
										onClick={handleMenuClose}
										ref={anchorEl}
									>
										<span>{routes.services.label}</span>
									</Link>
									<Link
										to={routes.portfolio.href}
										data-replace={routes.portfolio.label}
										className={styles.headerLink}
										onMouseEnter={handleMenuClose}
									>
										<span>{routes.portfolio.label}</span>
									</Link>
									<Link
										to={routes["contact-us"].href}
										data-replace={routes["contact-us"].label}
										className={styles.headerLink}
										onMouseEnter={handleMenuClose}
									>
										<span>{routes["contact-us"].label}</span>
									</Link>
								</div>
							</Grid>
							<Grid
								size={{
									xs: 0,
									sm: 0,
									md: 2,
									lg: 2
								}}
								justifyItems="flex-end"
								className={styles.getInTouchButtonWrapper}
							>
								<LinkButton
									className={styles.getInTouchButton}
									wrapperStyle={{ marginRight: 0 }}
									onClick={() => toggleContactForm(true)}
									style={{ "--button-bg": "#060010", "--button-text-color":  "#f3f2ee" }}
								>
									let's get started
								</LinkButton>
							</Grid>
							<Popper
								id="services-mega-menu"
								open={menuOpen}
								anchorEl={navBar.current}
								placement="bottom"
								transition
								style={{ zIndex: 1200 }}
							>
								{({ TransitionProps }) => (
									<Fade {...TransitionProps} timeout={200}>
										<Paper
											className={styles.menuPopover}
											onMouseEnter={handleMenuEnter}
											onMouseLeave={handleMenuLeave}
										>
											<MegaMenu onClose={handleMenuClose} />
										</Paper>
									</Fade>
								)}
							</Popper>
						</>
					)
				}
			</Grid>
		</AppBar>
	);
}

export default Header;
