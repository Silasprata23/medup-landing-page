import Header from "./components/Header/Header";
import HeroSection from "./sections/HeroSection/HeroSection";
import AboutSection from "./sections/AboutSection/AboutSection";
import FeaturesSection from "./sections/FeaturesSection/FeaturesSection";
import DownloadSection from "./sections/DownloadSection/DownloadSection";
import FeedbackSection from "./sections/FeedbackSection/FeedbackSection";
import Footer from "./components/Footer/Footer";

export default function App() {
	return (
		<>
			<a className="skip-link" href="#conteudo">Ir para o conteúdo</a>
			<Header />
			<main id="conteudo" tabIndex={-1}>
				<HeroSection />
				<AboutSection />
				<FeaturesSection />
				<DownloadSection />
				<FeedbackSection />
			</main>
			<Footer />
		</>
	);
}
