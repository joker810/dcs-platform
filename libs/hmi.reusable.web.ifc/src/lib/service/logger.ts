/*
 * Copyright (c) HMI 2026 ALL RIGHTS RESERVED
 *
 * DCS
 */
export interface Logger
{
    info(message: string): void;

    warn(message: string): void;

    error(message: string): void;
}
