import hospitalEquipment from "./hospital-equipment.webp";
import "./HeroVisual.css";

export default function HeroVisual() {
	return (
		<div className="hero-visual">
			<img
				className="hospital-equipment"
				src={hospitalEquipment}
				alt="Monitor cardíaco, maleta de primeiros socorros e estetoscópio"
				width={1080}
				height={1080}
			/>
		</div>
	);
}
