import logger, { type LogLevelNames } from "loglevel";
import chalk from "chalk";

const LOG_LEVEL = process.env.LOG_LEVEL ?? "debug";

logger.setLevel(LOG_LEVEL as LogLevelNames);

const logWithTimestampAndLevel = (
  level: keyof typeof logger,
  ...args: any[]
) => {
  const timestamp = new Date().toISOString();

  let coloredLevel = "";

  switch (level) {
    case "trace":
      coloredLevel = chalk.gray(level);
      break;
    case "debug":
      coloredLevel = chalk.blue(level);
      break;
    case "info":
      coloredLevel = chalk.green(level);
      break;
    case "warn":
      coloredLevel = chalk.yellow(level);
      break;
    case "error":
      coloredLevel = chalk.red(level);
      break;
    default:
      coloredLevel = chalk.white(level);
  }

  const formattedArgs = [`${timestamp} [${coloredLevel}]: `, ...args];
  (logger as any)[level](...formattedArgs);
};

const timestampedLogger = {
  trace: (...args: any[]): any => logWithTimestampAndLevel("trace", ...args),
  debug: (...args: any[]) => logWithTimestampAndLevel("debug", ...args),
  info: (...args: any[]) => logWithTimestampAndLevel("info", ...args),
  warn: (...args: any[]) => logWithTimestampAndLevel("warn", ...args),
  error: (...args: any[]) => logWithTimestampAndLevel("error", ...args),
};

export default timestampedLogger;
