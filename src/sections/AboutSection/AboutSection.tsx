import { ArrowRight } from "lucide-react";
import hospitalProject from "./hospital-project.webp";
import "./AboutSection.css";

export default function AboutSection() {
	return (
		<section className="intro section" id="sobre" aria-labelledby="about-title">
			<div className="container intro-grid">
				<div className="intro-content">
					<h2 id="about-title">Sobre o MedUp</h2>
					<p>
						O MedUp nasceu para facilitar o acesso a informações sobre unidades
						de saúde. O projeto reúne dados e avaliações em um só lugar para que
						pacientes, familiares e responsáveis conheçam melhor as opções de
						atendimento.
					</p>
					<a className="text-link" href="#funcionalidades">
						Explore as funcionalidades{" "}
						<ArrowRight size={17} aria-hidden="true" />
					</a>
				</div>
				<figure className="intro-figure">
					<img
						src={hospitalProject}
						alt="Fachada de hospital com entrada coberta e acesso de pedestres"
						width={1200}
						height={900}
						loading="lazy"
						decoding="async"
					/>
					<figcaption>
						Perspectiva arquitetônica de um hospital fictício.
					</figcaption>
				</figure>
			</div>
		</section>
	);
}
