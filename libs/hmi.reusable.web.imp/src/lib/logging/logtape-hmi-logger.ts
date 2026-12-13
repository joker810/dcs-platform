/*
 * Copyright (c) HMI 2026 ALL RIGHTS RESERVED
 *
 * DCS
 */
import { HmiLogger, LogContext } from "@hmi/reusable-web-ifc";
import { getLogger } from "@logtape/logtape";

/**
 *
 */
export class LogTapeHmiLogger implements HmiLogger
{
    private readonly logger;

    /**
     *
     * @param category
     */
    constructor(category: string)
    {
        this.logger = getLogger(category);
    }

    /**
     *
     * @param message
     * @param context
     */
    debug(message: string, context?: LogContext): void
    {
        this.logger.debug(message, context ?? {});
    }

    /**
     *
     * @param message
     * @param context
     */
    info(message: string, context?: LogContext): void
    {
        this.logger.info(message, context ?? {});
    }

    /**
     *
     * @param message
     * @param context
     */
    warn(message: string, context?: LogContext): void
    {
        this.logger.warn(message, context ?? {});
    }

    /**
     *
     * @param message
     * @param context
     */
    error(message: string, context?: LogContext): void
    {
        this.logger.error(message, context ?? {});
    }

    /**
     *
     * @param message
     * @param context
     */
    fatal(message: string, context?: LogContext): void
    {
        this.logger.fatal(message, context ?? {});
    }
}
