import {
	interpolate,
	spring,
	useCurrentFrame,
	useVideoConfig,
	AbsoluteFill,
	Sequence,
} from 'remotion';

const features = [
	{icon: '☤', title: '闭环学习系统', desc: '智能体自主管理记忆，定期回顾，从经验中自动创建技能。'},
	{icon: '⚡', title: '支持任意模型', desc: 'Nous Portal、OpenRouter (200+模型)、NovitaAI、Nemotron、GLM、Kimi、HuggingFace、OpenAI。'},
	{icon: '💬', title: '多平台网关', desc: 'Telegram、Discord、Slack、WhatsApp、Signal、邮箱、命令行 — 统一进程管理。'},
	{icon: '🛠', title: '40+ 内置工具', desc: 'Shell、文件操作、浏览器、图片生成、语音合成、MCP服务。使用 `/model` 切换，无需改代码。'},
	{icon: '📅', title: '定时自动化', desc: '内置 cron 调度器。日报、夜备份、周审计 — 全部用自然语言配置。'},
	{icon: '🚀', title: '随处运行', desc: '5美元 VPS、GPU集群、Docker、SSH、Singularity、Modal、Daytona — 闲置时几乎零成本。'},
];

export const FeaturesScene: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();

	return (
		<AbsoluteFill style={{
			background: 'linear-gradient(135deg, #0b0f1a 0%, #131a2e 100%)',
			padding: 80,
			color: 'white',
			fontFamily: 'Noto Sans SC, system-ui, -apple-system, sans-serif',
		}}>
			<div style={{
				fontSize: 72,
				fontWeight: 800,
				marginBottom: 20,
				background: 'linear-gradient(90deg, #a78bfa, #22d3ee)',
				WebkitBackgroundClip: 'text',
				WebkitTextFillColor: 'transparent',
			}}>核心功能</div>
			<div style={{fontSize: 30, color: '#94a3b8', marginBottom: 60}}>
				开发者和研究者喜爱 Hermes Agent 的六大理由。
			</div>
			<div style={{
				display: 'grid',
				gridTemplateColumns: 'repeat(3, 1fr)',
				gap: 30,
			}}>
				{features.map((f, i) => {
					const start = i * 40;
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
