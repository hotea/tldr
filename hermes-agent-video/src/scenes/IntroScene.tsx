import {
	interpolate,
	spring,
	useCurrentFrame,
	useVideoConfig,
	AbsoluteFill,
} from 'remotion';

export const IntroScene: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();

	const titleIn = spring({frame: frame - 40, fps, config: {damping: 200}});
	const subtitleIn = spring({frame: frame - 100, fps, config: {damping: 200}});
	const taglineIn = spring({frame: frame - 160, fps, config: {damping: 200}});
	const tagsIn = spring({frame: frame - 200, fps, config: {damping: 200}});

	const bgGlow = interpolate(frame, [0, 300], [0.4, 0.8]);

	return (
		<AbsoluteFill style={{
			background: `radial-gradient(1200px 800px at 50% 50%, rgba(99, 102, 241, ${bgGlow}), transparent 60%), linear-gradient(135deg, #0b0f1a 0%, #1a1033 50%, #0b0f1a 100%)`,
			justifyContent: 'center',
			alignItems: 'center',
			flexDirection: 'column',
			color: 'white',
			fontFamily: 'Noto Sans SC, system-ui, -apple-system, sans-serif',
		}}>
			<div style={{
				transform: `translateY(${interpolate(titleIn, [0, 1], [30, 0])}px)`,
				opacity: titleIn,
				fontSize: 200,
				fontWeight: 900,
				letterSpacing: -6,
				background: 'linear-gradient(180deg, #a78bfa 0%, #6366f1 50%, #22d3ee 100%)',
				WebkitBackgroundClip: 'text',
				WebkitTextFillColor: 'transparent',
				marginBottom: 20,
			}}>
				Hermes Agent ☤
			</div>
			<div style={{
				transform: `translateY(${interpolate(subtitleIn, [0, 1], [20, 0])}px)`,
				opacity: subtitleIn,
				fontSize: 64,
				fontWeight: 600,
				color: '#e0e7ff',
				marginBottom: 40,
			}}>
				自我进化的 AI 智能体
			</div>
			<div style={{
				transform: `translateY(${interpolate(taglineIn, [0, 1], [20, 0])}px)`,
				opacity: taglineIn,
				fontSize: 34,
				color: '#94a3b8',
				maxWidth: 1400,
				textAlign: 'center',
				lineHeight: 1.5,
			}}>
				Nous Research 出品 · 技能系统 · 记忆能力 · MCP协议 · 跨平台运行
			</div>
			<div style={{
				position: 'absolute',
				bottom: 80,
				display: 'flex',
				gap: 40,
				opacity: tagsIn,
			}}>
				{['Python', 'TypeScript', 'MCP', '技能', '定时任务', '消息网关'].map((tag, i) => (
					<div key={tag} style={{
						padding: '16px 36px',
						border: '2px solid rgba(147, 197, 253, 0.3)',
						borderRadius: 14,
						fontSize: 26,
						color: '#93c5fd',
						background: 'rgba(30, 41, 59, 0.4)',
						backdropFilter: 'blur(8px)',
					}}>{tag}</div>
				))}
			</div>
		</AbsoluteFill>
	);
};
