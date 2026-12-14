/**
 * Runtime detection for the DSH 0.3.0-rc.1 subagent seam.
 */
export declare const supportedDshVersions = "0.3.0-rc.1";
export declare function hasStartActivation(subagents: object): boolean;
export declare function requireSubagentMethod(subagents: object, method: string): string;
