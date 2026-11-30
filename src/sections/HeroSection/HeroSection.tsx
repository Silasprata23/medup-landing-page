import { ArrowDown, ArrowRight } from "lucide-react";
import HeroVisual from "../../components/HeroVisual/HeroVisual";
import "./HeroSection.css";

export default function HeroSection() {
	return (
		<section className="hero" id="inicio" aria-labelledby="hero-title">
			<div className="container hero-grid">
				<div className="hero-copy">
					<h1 id="hero-title">
						Sua saúde.
						<br />
						<em>Sua escolha.</em>
						<br />
						Sua voz.
					</h1>
					<p>
						O MedUp reúne informações sobre hospitais e avaliações de quem já
						passou por eles para ajudar você a escolher onde buscar atendimento.
					</p>
					<div className="hero-actions">
						<a className="button button-primary" href="#download">
							Conheça o aplicativo <ArrowRight size={18} aria-hidden="true" />
						</a>
						<a className="text-link" href="#sobre">
							Sobre o projeto <ArrowDown size={17} aria-hidden="true" />
						</a>
					</div>
				</div>
				<HeroVisual />
			</div>
		</section>
	);
}
