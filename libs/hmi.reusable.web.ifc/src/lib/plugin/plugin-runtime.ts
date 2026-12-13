/*
 * Copyright (c) HMI 2026 ALL RIGHTS RESERVED
 *
 * DCS
 */
import { Plugin } from "./plugin";
import { PluginDescriptor } from "./plugin-descriptor";

export interface PluginRuntime
{
    descriptor: PluginDescriptor;

    plugin: Plugin;
}
