import { ArrowUp } from "lucide-react";
import Brand from "../Brand/Brand";
import "./Footer.css";

export default function Footer() {
	return (
		<footer className="footer">
			<div className="container footer-content">
				<Brand footer />
				<p>© {new Date().getFullYear()} MedUp. Projeto acadêmico.</p>
				<a href="#inicio" className="back-top">
					Voltar ao topo <ArrowUp size={16} aria-hidden="true" />
				</a>
			</div>
		</footer>
	);
}
