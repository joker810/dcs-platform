/*
 * Copyright (c) HMI 2026 ALL RIGHTS RESERVED
 *
 * DCS
 */
import { ExtensionContribution } from "../extension/extension-contribution";

import { PluginManifest } from "./plugin-manifest";


export interface Plugin
{
    manifest: PluginManifest;

    contributions: ExtensionContribution<unknown>[];
}
