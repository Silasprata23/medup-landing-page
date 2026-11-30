import FeatureCard from "../../components/FeatureCard/FeatureCard";
import { features } from "../../data/features";
import "./FeaturesSection.css";

export default function FeaturesSection() {
	return (
		<section
			className="features section"
			id="funcionalidades"
			aria-labelledby="features-title"
		>
			<div className="container features-layout">
				<h2 id="features-title">O que você pode fazer com o MedUp</h2>
				{/* biome-ignore lint/a11y/noRedundantRoles: Safari removes list semantics with list-style: none. */}
				<ul className="feature-list" role="list">
					{features.map((feature) => (
						<FeatureCard key={feature.title} {...feature} />
					))}
				</ul>
			</div>
		</section>
	);
}
