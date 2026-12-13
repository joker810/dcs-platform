/*
 * Copyright (c) HMI 2026 ALL RIGHTS RESERVED
 *
 * DCS
 */
import { Component, inject } from "@angular/core";
import { RouterLink } from "@angular/router";
import { ExtensionPoints, MenuItem } from "@hmi/reusable-web-ifc";
import { ExtensionRegistry } from "@hmi/reusable-web-imp";

/**
 *
 */
@Component({
    selector: "app-sidebar",
    imports: [RouterLink],
    templateUrl: "./sidebar.html",
    styleUrl: "./sidebar.css",
})
export class Sidebar
{
    extensionRegistry = inject(ExtensionRegistry);
    readonly menuItems = this.extensionRegistry.contributions<MenuItem>(ExtensionPoints.SIDEBAR);
}
