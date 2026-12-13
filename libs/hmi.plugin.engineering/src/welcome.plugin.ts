/*
 * Copyright (c) HMI 2026 ALL RIGHTS RESERVED
 *
 * DCS
 */
import { ExtensionContribution } from "@hmi/reusable-web-ifc";

import { WelcomeRouteContribution } from "./contributions/routes";
import { WelcomeSidebarContribution } from "./contributions/sidebar";

// Actual plugin contract this doesn't need to know how plugin loads.
export interface PluginDescriptor
{
    id: string;
}

interface Plugin
{
    manifest: PluginDescriptor;
    contributions: ExtensionContribution<unknown>[];
}

export const WelcomePlugin: Plugin = {
    manifest: {
        id: "welcome",
    },

    contributions: [WelcomeSidebarContribution, WelcomeRouteContribution],
};
