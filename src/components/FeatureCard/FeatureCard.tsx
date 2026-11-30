import type { LucideIcon } from "lucide-react";
import "./FeatureCard.css";

type FeatureCardProps = {
	icon: LucideIcon;
	title: string;
	description: string;
};

export default function FeatureCard({ icon: Icon, title, description }: FeatureCardProps) {
	return (
		<li className="feature-card">
			<Icon size={24} strokeWidth={1.6} aria-hidden="true" />
			<div>
				<h3>{title}</h3>
				<p>{description}</p>
			</div>
		</li>
	);
}
