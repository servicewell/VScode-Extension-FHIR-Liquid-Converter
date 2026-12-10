import { IPlatformData } from './platform-data';

export class LinuxPlatformData implements IPlatformData {
	public readonly orasExecCmd = 'oras-linux';
	public readonly openFolderCmd = 'xdg-open';
	public readonly defaultWorkspaceFile = '';
}
