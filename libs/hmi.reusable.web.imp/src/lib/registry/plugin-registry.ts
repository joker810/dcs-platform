/*
 * Copyright (c) HMI 2026 ALL RIGHTS RESERVED
 *
 * DCS
 */
import { Injectable, signal } from "@angular/core";
import { PluginDescriptor, PluginRuntime, PluginState } from "@hmi/reusable-web-ifc";

/**
 *
 */
@Injectable({
    providedIn: "root",
})
export class PluginRegistry
{
    private readonly plugins = signal(new Map<string, PluginRuntime>());

    // pluginsSignal = this.plugins.asReadonly();

    /**
     *
     * @param runtime
     */
    register(runtime: PluginRuntime): void
    {
        this.plugins.update((map) =>
        {
            const copy = new Map(map);

            copy.set(runtime.descriptor.manifest.id, runtime);

            return copy;
        });
    }

    /**
     *
     * @param id
     */
    remove(id: string): void
    {
        this.plugins.update((map) =>
        {
            const copy = new Map(map);

            copy.delete(id);

            return copy;
        });
    }

    /**
     *
     * @param id
     */
    get(id: string): PluginRuntime | undefined
    {
        return this.plugins().get(id);
    }

    /**
     *
     */
    getActive(): PluginRuntime[]
    {
        return [...this.plugins().values()].filter((p) => p.descriptor.state === PluginState.ACTIVE);
    }

    /**
     *
     * @param id
     * @param state
     */
    setState(id: string, state: PluginState): void
    {
        this.updateDescriptor(id, (descriptor) => ({
            ...descriptor,
            state,
        }));
    }

    /**
     *
     * @param id
     */
    has(id: string): boolean
    {
        return this.plugins().has(id);
    }

    /**
     *
     */
    getAll(): PluginRuntime[]
    {
        return [...this.plugins().values()];
    }

    /**
     *
     * @param id
     * @param error
     */
    addError(id: string, error: string): void
    {
        this.updateDescriptor(id, (descriptor) => ({
            ...descriptor,
            errors: [...descriptor.errors, error],
        }));
    }

    /**
     *
     * @param id
     * @param duration
     */
    setStartupDuration(id: string, duration: number): void
    {
        this.updateDescriptor(id, (descriptor) => ({
            ...descriptor,
            startupDuration: duration,
        }));
    }

    // unregisterPlugin(id: string): void {

    //     this.plugins.update(map => {
    //         const copy = new Map(map);
    //         copy.delete(id);
    //         return copy;
    //     });

    // }

    /**
     *
     * @param id
     * @param updater
     */
    updateDescriptor(id: string, updater: (descriptor: PluginDescriptor) => PluginDescriptor): void
    {
        this.plugins.update((map) =>
        {
            const runtime = map.get(id);

            if (!runtime)
            {
                return map;
            }

            const copy = new Map(map);
            const updatedRuntime: PluginRuntime = {
                ...runtime,
                descriptor: updater(runtime.descriptor),
            };

            copy.set(id, updatedRuntime);
            return copy;
        });
    }
}
