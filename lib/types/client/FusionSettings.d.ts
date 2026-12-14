import type * as React from 'react';
import type { PhysicalRoute } from '../contracts.js';
import type { SettingsCatalog } from '../host/settings.js';
export declare function ModelChoice({ role, route, catalog, onChange }: {
    role: 'Lead' | 'Sidekick' | 'compactor';
    route?: PhysicalRoute;
    catalog: SettingsCatalog;
    onChange(route: PhysicalRoute | undefined): void;
}): React.JSX.Element;
export declare function FusionSettings(): React.JSX.Element;
