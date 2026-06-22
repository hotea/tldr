import {Composition} from 'remotion';
import {HermesAgentVideo} from './HermesAgentVideo';

export const Root: React.FC = () => {
	return (
		<>
			<Composition
				id="HermesAgentVideo"
				component={HermesAgentVideo}
				durationInFrames={1800}
				fps={30}
				width={1920}
				height={1080}
				defaultProps={{}}
			/>
		</>
	);
};
