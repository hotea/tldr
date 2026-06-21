import {
	interpolate,
	spring,
	useCurrentFrame,
	useVideoConfig,
	AbsoluteFill,
} from 'remotion';

const commands = [
	{cmd: 'hermes', desc: 'Start the interactive terminal UI.'},
	{cmd: 'hermes model', desc: 'Pick your LLM provider and model.'},
	{cmd: 'hermes tools', desc: 'Enable or disable tool sets.'},
	{cmd: 'hermes gateway', desc: 'Start the messaging gateway (Telegram, Discord, Slack, …).'},
	{cmd: 'hermes setup', desc: 'Run the full setup wizard — configures everything.'},
	{cmd: 'hermes setup --portal', desc: 'One command. Nous Portal for model + web search + image gen + TTS + cloud browser.'},
	{cmd: 'hermes update', desc: 'Update to the latest version.'},
	{cmd: 'hermes doctor', desc: 'Diagnose issues and verify the install.'},
];

export const UsageScene: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();

	return (
		<AbsoluteFill style={{
			background: 'linear-gradient(180deg, #0b0f1a 0%, #0f172a 100%)',
			padding: 80,
			color: 'white',
			fontFamily: 'system-ui, -apple-system, sans-serif',
		}}>
			<div style={{
				fontSize: 72,
				fontWeight: 800,
				marginBottom: 10,
				background: 'linear-gradient(90deg, #a78bfa, #22d3ee)',
				WebkitBackgroundClip: 'text',
				WebkitTextFillColor: 'transparent',
			}}>Getting Started</div>
			<div style={{fontSize: 26, color: '#94a3b8', marginBottom: 50}}>
				Everything controlled from the command line.
			</div>

			<div style={{
				display: 'flex',
				flexDirection: 'column',
				gap: 16,
			}}>
				{commands.map((c, i) => {
					const s = spring({frame: frame - (i * 12 + 10), fps, config: {damping: 200}});
					return (
						<div key={c.cmd} style={{
							opacity: s,
							transform: `translateX(${interpolate(s, [0, 1], [-60, 0])}px)`,
							display: 'flex',
							alignItems: 'center',
							background: 'rgba(30,41,59,0.6)',
							border: '1px solid rgba(147,197,253,0.2)',
							borderRadius: 14,
							padding: '22px 30px',
						}}>
							<div style={{
								fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
								fontSize: 28,
								color: '#86efac',
								minWidth: 380,
								fontWeight: 600,
							}}>$ {c.cmd}</div>
							<div style={{
								fontSize: 24,
								color: '#cbd5e1',
								marginLeft: 30,
							}}>{c.desc}</div>
						</div>
					);
				})}
			</div>
		</AbsoluteFill>
	);
};
