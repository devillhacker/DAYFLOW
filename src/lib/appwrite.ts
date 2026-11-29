import { Client } from 'appwrite'
// شناسهٔ پروژه و آدرس API عمومی‌اند (محرمانه نیستند). هرگز API Key سروری را اینجا نگذار.
const client = new Client().setEndpoint('https://nyc.cloud.appwrite.io/v1').setProject('6b0bcb630026d9522bc4')
export { client }
// یک‌بار هنگام شروع برنامه اجرا می‌شود تا اتصال در کنسول Appwrite تأیید شود.
;(client as unknown as { ping?: () => Promise<string> }).ping?.()
  .then(() => console.info('Appwrite ping OK'))
  .catch(e => console.warn('Appwrite ping failed', e))
