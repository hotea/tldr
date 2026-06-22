import {
	interpolate,
	spring,
	useCurrentFrame,
	useVideoConfig,
	AbsoluteFill,
} from 'remotion';

const unixInstall = 'curl -fsSL https://hermes-agent.nousresearch.com/install.sh | bash';
const winInstall = 'iex (irm https://hermes-agent.nousresearch.com/install.ps1)';
const afterInstall = [
	'source ~/.bashrc',
	'hermes',
	'hermes setup --portal',
];

export const InstallScene: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();

	const titleIn = spring({frame: frame - 10, fps, config: {damping: 200}});
	const code1In = spring({frame: frame - 60, fps, config: {damping: 200}});
	const code2In = spring({frame: frame - 120, fps, config: {damping: 200}});
	const stepsIn = spring({frame: frame - 180, fps, config: {damping: 200}});

	return (
		<AbsoluteFill style={{
			background: 'linear-gradient(180deg, #0b0f1a 0%, #1a1033 100%)',
			padding: 80,
			color: 'white',
			fontFamily: 'Noto Sans SC, ui-monospace, SFMono-Regular, Menlo, monospace',
		}}>
			<div style={{
				opacity: titleIn,
				fontSize: 72,
				fontWeight: 800,
				marginBottom: 10,
				fontFamily: 'system-ui, sans-serif',
				background: 'linear-gradient(90deg, #a78bfa, #22d3ee)',
				WebkitBackgroundClip: 'text',
				WebkitTextFillColor: 'transparent',
			}}>快速安装</div>
			<div style={{
				opacity: titleIn,
				fontSize: 26,
				color: '#94a3b8',
				marginBottom: 50,
				fontFamily: 'system-ui, sans-serif',
			}}>两分钟从零开始第一次对话。</div>

			<div style={{
				opacity: code1In,
				transform: `translateX(${interpolate(code1In, [0, 1], [-40, 0])}px)`,
				marginBottom: 30,
			}}>
				<div style={{
					fontSize: 24,
					color: '#a78bfa',
					marginBottom: 12,
					fontFamily: 'system-ui, sans-serif',
					fontWeight: 600,
				}}>Linux · macOS · WSL2 · Termux</div>
				<div style={{
					background: '#030712',
					border: '1px solid #334155',
					borderRadius: 14,
					padding: '28px 36px',
					fontSize: 30,
					color: '#86efac',
					boxShadow: '0 10px 40px rgba(99,102,241,0.2)',
				}}>$ {unixInstall}</div>
			</div>

			<div style={{
				opacity: code2In,
				transform: `translateX(${interpolate(code2In, [0, 1], [-40, 0])}px)`,
				marginBottom: 40,
			}}>
				<div style={{
					fontSize: 24,
					color: '#a78bfa',
					marginBottom: 12,
					fontFamily: 'system-ui, sans-serif',
					fontWeight: 600,
				}}>Windows (PowerShell — native, no WSL required)</div>
				<div style={{
					background: '#030712',
					border: '1px solid #334155',
					borderRadius: 14,
					padding: '28px 36px',
					fontSize: 28,
					color: '#86efac',
					boxShadow: '0 10px 40px rgba(99,102,241,0.2)',
				}}>PS&gt; {winInstall}</div>
			</div>

			<div style={{
				opacity: stepsIn,
				transform: `translateY(${interpolate(stepsIn, [0, 1], [30, 0])}px)`,
			}}>
				<div style={{
					fontSize: 24,
					color: '#22d3ee',
					marginBottom: 16,
					fontFamily: 'system-ui, sans-serif',
					fontWeight: 600,
				}}>安装后 — 几秒钟开始聊天</div>
				<div style={{
					display: 'flex',
					gap: 20,
				}}>
					{afterInstall.map((cmd, i) => (
						<div key={cmd} style={{
							background: '#030712',
							border: '1px solid #334155',
							borderRadius: 12,
							padding: '22px 30px',
							fontSize: 26,
							color: '#fcd34d',
							flex: 1,
						}}>
							<div style={{fontSize: 18, color: '#64748b', marginBottom: 8, fontFamily: 'system-ui, sans-serif'}}>步骤 {i + 1}</div>
							{cmd}
						</div>
					))}
				</div>
			</div>
		</AbsoluteFill>
	);
};
