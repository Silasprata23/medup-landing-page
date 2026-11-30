import { useEffect, useRef, useState } from "react";
import { ArrowDown, Menu, X } from "lucide-react";
import Brand from "../Brand/Brand";
import "./Header.css";

export default function Header() {
	const [menuOpen, setMenuOpen] = useState(false);
	const menuToggle = useRef<HTMLButtonElement>(null);

	useEffect(() => {
		if (!menuOpen) return;

		function closeOnEscape(event: KeyboardEvent) {
			if (event.key === "Escape" && menuToggle.current?.offsetWidth) {
				setMenuOpen(false);
				menuToggle.current.focus();
			}
		}

		function closeOnNavigation(event: MouseEvent) {
			if (event.target instanceof Element && event.target.closest(".site-header a[href^='#']")) {
				setMenuOpen(false);
			}
		}

		document.addEventListener("keydown", closeOnEscape);
		document.addEventListener("click", closeOnNavigation);
		return () => {
			document.removeEventListener("keydown", closeOnEscape);
			document.removeEventListener("click", closeOnNavigation);
		};
	}, [menuOpen]);

	return (
		<header className="site-header">
			<div className="container nav-wrap">
				<Brand />

				<button
					ref={menuToggle}
					type="button"
					className="menu-toggle"
					onClick={() => setMenuOpen((open) => !open)}
					aria-expanded={menuOpen}
					aria-controls="main-navigation"
					aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
				>
					{menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
				</button>

				<nav id="main-navigation" aria-label="Navegação principal" className={menuOpen ? "nav-links open" : "nav-links"}>
					<a href="#sobre">Sobre o MedUp</a>
					<a href="#funcionalidades">Funcionalidades</a>
					<a href="#avaliacao">Avalie o projeto</a>
					<a className="nav-cta" href="#download">
						Baixar aplicativo <ArrowDown size={17} aria-hidden="true" />
					</a>
				</nav>
			</div>
		</header>
	);
}
