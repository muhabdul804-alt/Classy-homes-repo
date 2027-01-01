import {handler} from './buyer-notification-worker.mjs';
// Runs one bounded job every five minutes; disabled unless the worker is enabled.
export const config={schedule:'*/5 * * * *'};
export default async function(){if(process.env.BUYER_NOTIFICATION_ENABLED!=='true'||!process.env.BUYER_NOTIFICATION_WORKER_SECRET)return;await handler({httpMethod:'POST',headers:{authorization:'Bearer '+process.env.BUYER_NOTIFICATION_WORKER_SECRET}});}
