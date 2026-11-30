import { ArrowDownToLine } from "lucide-react";
import { APP_DOWNLOAD_URL } from "../../config/links";
import "./DownloadSection.css";

export default function DownloadSection() {
	const downloadAvailable = Boolean(
		APP_DOWNLOAD_URL && APP_DOWNLOAD_URL !== "#",
	);

	return (
		<section
			className="download-section section"
			id="download"
			aria-labelledby="download-title"
		>
			<div className="container download-layout">
				<h2 id="download-title">Conheça o aplicativo MedUp</h2>
				<div className="download-copy">
					<p>
						Explore as funcionalidades e conheça de perto a proposta do projeto.
					</p>
					{downloadAvailable ? (
						<a
							className="button button-light"
							href={APP_DOWNLOAD_URL}
							target="_blank"
							rel="noreferrer"
						>
							Baixar aplicativo <ArrowDownToLine size={18} aria-hidden="true" />
						</a>
					) : (
						<p className="download-hint">
							O link de download será disponibilizado pela equipe do projeto.
						</p>
					)}
				</div>
			</div>
		</section>
	);
}
