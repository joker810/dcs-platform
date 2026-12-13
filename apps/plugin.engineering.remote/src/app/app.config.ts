/*
 * Copyright (c) HMI 2026 ALL RIGHTS RESERVED
 *
 * DCS
 */
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from "@angular/core";

export const appConfig: ApplicationConfig = {
    providers: [provideBrowserGlobalErrorListeners()],
};
