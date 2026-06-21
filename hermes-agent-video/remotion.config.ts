import {Config} from '@remotion/cli/config';

Config.setVideoImageFormat('jpeg');
Config.setOverwriteOutput(true);
Config.setChromiumDisableWebSecurity(true);
Config.setBrowserExecutable(
	'/tmp/chrome-extracted/chrome-headless-shell-linux64/chrome-headless-shell',
);
