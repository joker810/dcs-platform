/*
 * Copyright (c) HMI 2026 ALL RIGHTS RESERVED
 *
 * DCS
 */
import { HmiLogger, LogContext } from "@hmi/reusable-web-ifc";

/**
 *
 */
export class ConsoleHmiLogger implements HmiLogger
{
    /**
     *
     * @param category
     */
    constructor(private readonly category: string)
    {}

    /**
     *
     * @param message
     * @param context
     */
    debug(message: string, context?: LogContext): void
    {
        console.debug(this.format(message), context ?? {});
    }

    /**
     *
     * @param message
     * @param context
     */
    info(message: string, context?: LogContext): void
    {
        console.info(this.format(message), context ?? {});
    }

    /**
     *
     * @param message
     * @param context
     */
    warn(message: string, context?: LogContext): void
    {
        console.warn(this.format(message), context ?? {});
    }

    /**
     *
     * @param message
     * @param context
     */
    error(message: string, context?: LogContext): void
    {
        console.error(this.format(message), context ?? {});
    }

    /**
     *
     * @param message
     * @param context
     */
    fatal(message: string, context?: LogContext): void
    {
        console.error("[FATAL]", this.format(message), context ?? {});
    }

    private format(message: string): string
    {
        return `[${this.category}] ${message}`;
    }
}
