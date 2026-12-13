/*
 * Copyright (c) HMI 2026 ALL RIGHTS RESERVED
 *
 * DCS
 */
import { Type } from "@angular/core";

export interface RouteContribution
{
    path: string;

    component: Type<unknown>;
}
