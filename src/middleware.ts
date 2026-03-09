import createMiddleware from 'next-intl/middleware';
// 如果 ./i18n/routing 文件不存在，可临时定义一个最小路由配置
// 请根据实际项目结构调整为正确的路径或创建对应文件
import {routing} from './i18n/routing'; // 若仍报错，请确认该模块是否存在并导出 routing
 
export default createMiddleware(routing);
 
export const config = {
  // Match only internationalized pathnames
  matcher: ['/', '/(zh|en)/:path*']
};
