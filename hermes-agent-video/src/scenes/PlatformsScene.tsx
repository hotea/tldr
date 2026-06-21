import {
	interpolate,
	spring,
	useCurrentFrame,
	useVideoConfig,
	AbsoluteFill,
} from 'remotion';

const platforms = [
	'Linux', 'macOS', 'WSL2', 'Termux',
	'Windows (native)', 'Docker', 'SSH', 'Singularity',
	'Modal', 'Daytona',
	'Telegram', 'Discord', 'Slack', 'WhatsApp', 'Signal', 'Email',
];

export const PlatformsScene: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();

	const titleIn = spring({frame: frame - 5, fps, config: {damping: 200}});

	return (
		<AbsoluteFill style={{
			background: 'linear-gradient(135deg, #1a1033 0%, #0b0f1a 100%)',
			padding: 80,
			color: 'white',
			fontFamily: 'system-ui, -apple-system, sans-serif',
		}}>
			<div style={{
				opacity: titleIn,
				fontSize: 72,
				fontWeight: 800,
				marginBottom: 10,
				background: 'linear-gradient(90deg, #a78bfa, #22d3ee)',
				WebkitBackgroundClip: 'text',
				WebkitTextFillColor: 'transparent',
			}}>Run Anywhere</div>
			<div style={{fontSize: 26, color: '#94a3b8', marginBottom: 50, opacity: titleIn}}>
				Six terminal backends · six messaging platforms · any model.
			</div>

			<div style={{
				display: 'grid',
				gridTemplateColumns: 'repeat(4, 1fr)',
				gap: 20,
			}}>
				{platforms.map((p, i) => {
					const s = spring({frame: frame - (i * 5 + 10), fps, config: {damping: 200}});
					return (
						<div key={p} style={{
							opacity: s,
							transform: `scale(${interpolate(s, [0, 1], [0.85, 1])})`,
							background: 'linear-gradient(135deg, rgba(167,139,250,0.15), rgba(34,211,238,0.10))',
							border: '1px solid rgba(147,197,253,0.25)',
							borderRadius: 14,
							padding: '28px 20px',
							textAlign: 'center',
							fontSize: 26,
							fontWeight: 600,
							color: '#e0e7ff',
						}}>{p}</div>
					);
				})}
			</div>
		</AbsoluteFill>
	);
};
