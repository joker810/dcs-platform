/*
 * Copyright (c) HMI 2026 ALL RIGHTS RESERVED
 *
 * DCS
 */
import { InjectionToken } from "@angular/core";

import { Plugin } from "../plugin";
import { PluginManifest } from "../plugin-manifest";

export interface PluginLoader
{
    load(manifest: PluginManifest): Promise<Plugin>;
}

export const PLUGIN_LOADER = new InjectionToken<PluginLoader>("PLUGIN_LOADER");
