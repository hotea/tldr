import {
	interpolate,
	spring,
	useCurrentFrame,
	useVideoConfig,
	AbsoluteFill,
} from 'remotion';

const commands = [
	{cmd: 'hermes', desc: '启动交互式终端界面。'},
	{cmd: 'hermes model', desc: '选择你的 LLM 服务商和模型。'},
	{cmd: 'hermes tools', desc: '启用或禁用工具集。'},
	{cmd: 'hermes gateway', desc: '启动消息网关 (Telegram、Discord、Slack...)。'},
	{cmd: 'hermes setup', desc: '运行完整设置向导 — 配置所有内容。'},
	{cmd: 'hermes setup --portal', desc: '一键命令。Nous Portal 提供模型+网页搜索+图片生成+语音合成+云端浏览器。'},
	{cmd: 'hermes update', desc: '更新到最新版本。'},
	{cmd: 'hermes doctor', desc: '诊断问题并验证安装。'},
];

export const UsageScene: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();

	return (
		<AbsoluteFill style={{
			background: 'linear-gradient(180deg, #0b0f1a 0%, #0f172a 100%)',
			padding: 80,
			color: 'white',
			fontFamily: 'Noto Sans SC, system-ui, -apple-system, sans-serif',
		}}>
			<div style={{
				fontSize: 72,
				fontWeight: 800,
				marginBottom: 10,
				background: 'linear-gradient(90deg, #a78bfa, #22d3ee)',
				WebkitBackgroundClip: 'text',
				WebkitTextFillColor: 'transparent',
			}}>开始使用</div>
			<div style={{fontSize: 26, color: '#94a3b8', marginBottom: 50}}>
				一切都通过命令行控制。
			</div>

			<div style={{
				display: 'flex',
				flexDirection: 'column',
				gap: 16,
			}}>
				{commands.map((c, i) => {
					const s = spring({frame: frame - (i * 24 + 20), fps, config: {damping: 200}});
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
