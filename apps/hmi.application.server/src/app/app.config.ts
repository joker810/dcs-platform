/*
 * Copyright (c) HMI 2026 ALL RIGHTS RESERVED
 *
 * DCS
 */
import { ApplicationConfig, inject, provideBrowserGlobalErrorListeners } from "@angular/core";
import { provideAppInitializer } from "@angular/core";
import { provideRouter } from "@angular/router";
import { PLUGIN_LOADER } from "@hmi/reusable-web-ifc";
import { PLUGIN_SOURCE, HMI_LOGGER_TOKEN, createHmiLogger } from "@hmi/reusable-web-imp";

import { routes } from "./app.routes";
import { PlatformBootstrapService } from "./core/startup/platform-bootstrap.service";
import { NativeFederationPluginLoader } from "./plugin/loader/nativeFederation-plugin-loader";
import { JsonPluginSource } from "./plugin/source/json-plugin-source";


export const appConfig: ApplicationConfig = {
    providers: [
        provideBrowserGlobalErrorListeners(),
        provideRouter(routes),
        provideAppInitializer(() =>
        {
            const bootstrapService = inject(PlatformBootstrapService);
            return bootstrapService.initialize();
        }),
        {
            provide: PLUGIN_SOURCE,
            useClass: JsonPluginSource,
        },
        {
            provide: PLUGIN_LOADER,
            useClass: NativeFederationPluginLoader,
        },
        {
            provide: HMI_LOGGER_TOKEN,
            useFactory: () => createHmiLogger("hmi.application.server"),
        },
    ],
};
