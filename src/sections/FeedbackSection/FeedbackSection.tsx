import { ArrowUpRight } from "lucide-react";
import { PRESENTATION_FEEDBACK_URL } from "../../config/links";
import "./FeedbackSection.css";

export default function FeedbackSection() {
	const feedbackAvailable = Boolean(
		PRESENTATION_FEEDBACK_URL && PRESENTATION_FEEDBACK_URL !== "#",
	);

	return (
		<section
			className="feedback section"
			id="avaliacao"
			aria-labelledby="feedback-title"
		>
			<div className="container feedback-grid">
				<div className="feedback-copy">
					<h2 id="feedback-title">Avalie a apresentação</h2>
					<p>
						Você conheceu a apresentação do MedUp? Conte o que achou e ajude a
						equipe a melhorar o projeto.
					</p>
				</div>
				{feedbackAvailable ? (
					<a
						className="text-link"
						href={PRESENTATION_FEEDBACK_URL}
						target="_blank"
						rel="noreferrer"
					>
						Abrir formulário de avaliação{" "}
						<ArrowUpRight size={18} aria-hidden="true" />
					</a>
				) : (
					<p className="feedback-hint">
						O formulário de avaliação ainda não está disponível.
					</p>
				)}
			</div>
		</section>
	);
}
