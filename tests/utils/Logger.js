import { create } from "node:domain";
import { createLogger, transports, format } from "winston";

const {combine, timestamp, label, printf} = format;

const myFormat = printf(({level, message, label, timestamp})=>{
    return `${timestamp} ${label} [${level}]: ${message}`;
});

export const logger = createLogger({
        level: 'info',
        format: combine(
            format.colorize(),
            label({label:'qa'}),
            timestamp({format: 'YYYY-MM-DD HH:mm:ss'}),
            myFormat
        ),
        transports:[
            new transports.Console(),
        ]
    });
