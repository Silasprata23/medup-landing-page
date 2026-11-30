import Logo from "../Logo/Logo";
import "./Brand.css";

type BrandProps = { footer?: boolean };

export default function Brand({ footer = false }: BrandProps) {
	return (
		<a
			className={footer ? "brand brand-footer" : "brand"}
			href="#inicio"
			aria-label="MedUp, início"
		>
			<span className="brand-mark">
				<Logo />
			</span>
			<span>
				Med<span>Up</span>
			</span>
		</a>
	);
}
