import {
	interpolate,
	spring,
	useCurrentFrame,
	useVideoConfig,
	AbsoluteFill,
	Sequence,
} from 'remotion';

const features = [
	{icon: '☤', title: 'Closed Learning Loop', desc: 'Agent-curated memory with periodic nudges. Creates skills from experience.'},
	{icon: '⚡', title: 'Any Model You Want', desc: 'Nous Portal, OpenRouter (200+), NovitaAI, Nemotron, GLM, Kimi, HuggingFace, OpenAI.'},
	{icon: '💬', title: 'Multi-Platform Gateway', desc: 'Telegram, Discord, Slack, WhatsApp, Signal, Email, CLI — all from one process.'},
	{icon: '🛠', title: '40+ Built-in Tools', desc: 'Shell, files, browser, image gen, TTS, MCP servers. Switch with `/model` — no code changes.'},
	{icon: '📅', title: 'Scheduled Automations', desc: 'Built-in cron scheduler. Daily reports, nightly backups, weekly audits in natural language.'},
	{icon: '🚀', title: 'Runs Anywhere', desc: '$5 VPS, GPU cluster, Docker, SSH, Singularity, Modal, Daytona — serverless hibernation.'},
];

export const FeaturesScene: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();

	return (
		<AbsoluteFill style={{
			background: 'linear-gradient(135deg, #0b0f1a 0%, #131a2e 100%)',
			padding: 80,
			color: 'white',
			fontFamily: 'system-ui, -apple-system, sans-serif',
		}}>
			<div style={{
				fontSize: 72,
				fontWeight: 800,
				marginBottom: 20,
				background: 'linear-gradient(90deg, #a78bfa, #22d3ee)',
				WebkitBackgroundClip: 'text',
				WebkitTextFillColor: 'transparent',
			}}>Features</div>
			<div style={{fontSize: 30, color: '#94a3b8', marginBottom: 60}}>
				Six reasons developers and researchers love Hermes Agent.
			</div>
			<div style={{
				display: 'grid',
				gridTemplateColumns: 'repeat(3, 1fr)',
				gap: 30,
			}}>
				{features.map((f, i) => {
					const start = i * 20;
					const s = spring({frame: frame - start, fps, config: {damping: 200}});
					return (
						<div key={f.title} style={{
							transform: `translateY(${interpolate(s, [0, 1], [40, 0])}px) scale(${interpolate(s, [0, 1], [0.9, 1])})`,
							opacity: s,
							background: 'linear-gradient(135deg, rgba(99,102,241,0.15), rgba(34,211,238,0.08))',
							border: '1px solid rgba(147,197,253,0.2)',
							borderRadius: 20,
							padding: 40,
							height: 220,
							display: 'flex',
							flexDirection: 'column',
							justifyContent: 'flex-start',
						}}>
							<div style={{fontSize: 56, marginBottom: 16}}>{f.icon}</div>
							<div style={{fontSize: 34, fontWeight: 700, marginBottom: 14, color: '#e0e7ff'}}>{f.title}</div>
							<div style={{fontSize: 22, color: '#94a3b8', lineHeight: 1.4}}>{f.desc}</div>
						</div>
					);
				})}
			</div>
		</AbsoluteFill>
	);
};
