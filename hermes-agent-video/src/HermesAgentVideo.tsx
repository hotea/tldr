import {
	AbsoluteFill,
	Series,
} from 'remotion';
import {IntroScene} from './scenes/IntroScene';
import {FeaturesScene} from './scenes/FeaturesScene';
import {InstallScene} from './scenes/InstallScene';
import {UsageScene} from './scenes/UsageScene';
import {PlatformsScene} from './scenes/PlatformsScene';
import {OutroScene} from './scenes/OutroScene';

// Use system-installed Noto Sans CJK SC font (fonts-noto-cjk package)
const FONT_FAMILY = '"Noto Sans CJK SC", "Noto Sans SC", sans-serif';

export const HermesAgentVideo: React.FC = () => {
	return (
		<AbsoluteFill style={{background: '#0b0f1a', fontFamily: FONT_FAMILY}}>
			<Series>
				<Series.Sequence durationInFrames={300}>
					<IntroScene fontFamily={FONT_FAMILY} />
				</Series.Sequence>
				<Series.Sequence durationInFrames={420}>
					<FeaturesScene fontFamily={FONT_FAMILY} />
				</Series.Sequence>
				<Series.Sequence durationInFrames={360}>
					<InstallScene fontFamily={FONT_FAMILY} />
				</Series.Sequence>
				<Series.Sequence durationInFrames={360}>
					<UsageScene fontFamily={FONT_FAMILY} />
				</Series.Sequence>
				<Series.Sequence durationInFrames={240}>
					<PlatformsScene fontFamily={FONT_FAMILY} />
				</Series.Sequence>
				<Series.Sequence durationInFrames={120}>
					<OutroScene fontFamily={FONT_FAMILY} />
				</Series.Sequence>
			</Series>
		</AbsoluteFill>
	);
};
