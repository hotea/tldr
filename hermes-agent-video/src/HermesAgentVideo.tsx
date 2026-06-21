import {
	interpolate,
	spring,
	useCurrentFrame,
	useVideoConfig,
	AbsoluteFill,
	Sequence,
	Series,
} from 'remotion';
import {
	linearTiming,
	TransitionSeries,
} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {wipe} from '@remotion/transitions/wipe';
import {IntroScene} from './scenes/IntroScene';
import {FeaturesScene} from './scenes/FeaturesScene';
import {InstallScene} from './scenes/InstallScene';
import {UsageScene} from './scenes/UsageScene';
import {PlatformsScene} from './scenes/PlatformsScene';
import {OutroScene} from './scenes/OutroScene';

export const HermesAgentVideo: React.FC = () => {
	return (
		<AbsoluteFill style={{background: '#0b0f1a'}}>
			<Series>
				<Series.Sequence durationInFrames={150}>
					<IntroScene />
				</Series.Sequence>
				<Series.Sequence durationInFrames={210}>
					<FeaturesScene />
				</Series.Sequence>
				<Series.Sequence durationInFrames={180}>
					<InstallScene />
				</Series.Sequence>
				<Series.Sequence durationInFrames={180}>
					<UsageScene />
				</Series.Sequence>
				<Series.Sequence durationInFrames={120}>
					<PlatformsScene />
				</Series.Sequence>
				<Series.Sequence durationInFrames={60}>
					<OutroScene />
				</Series.Sequence>
			</Series>
		</AbsoluteFill>
	);
};
