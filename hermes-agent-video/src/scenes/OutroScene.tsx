import {
	interpolate,
	spring,
	useCurrentFrame,
	useVideoConfig,
	AbsoluteFill,
} from 'remotion';

export const OutroScene: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();

	const titleIn = spring({frame: frame - 5, fps, config: {damping: 200}});

	return (
		<AbsoluteFill style={{
			background: 'radial-gradient(800px 600px at 50% 50%, rgba(99, 102, 241, 0.6), transparent 60%), #0b0f1a',
			justifyContent: 'center',
			alignItems: 'center',
			flexDirection: 'column',
			color: 'white',
			fontFamily: 'Noto Sans SC, system-ui, -apple-system, sans-serif',
		}}>
			<div style={{
				opacity: titleIn,
				transform: `translateY(${interpolate(titleIn, [0, 1], [30, 0])}px)`,
				fontSize: 160,
				fontWeight: 900,
				letterSpacing: -4,
				background: 'linear-gradient(180deg, #a78bfa 0%, #22d3ee 100%)',
				WebkitBackgroundClip: 'text',
				WebkitTextFillColor: 'transparent',
				marginBottom: 20,
			}}>立即体验 ☤</div>
			<div style={{opacity: titleIn, fontSize: 48, color: '#cbd5e1', marginBottom: 80}}>
				github.com/NousResearch/hermes-agent
			</div>
			<div style={{opacity: titleIn, fontSize: 30, color: '#94a3b8'}}>
				hermes-agent.nousresearch.com
			</div>
		</AbsoluteFill>
	);
};
