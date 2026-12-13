/*
 * Copyright (c) HMI 2026 ALL RIGHTS RESERVED
 *
 * DCS
 */
import { initFederation } from "@angular-architects/native-federation";

initFederation(
    {},
    {
        hostRemoteEntry: { url: "./remoteEntry.json" },
    },
)
    .catch((err) => console.error(err))
    .then((_) => import("./bootstrap"))
    .catch((err) => console.error(err));
