const BASE_URL = import.meta.env.VITE_APP_BASE_URL || '';
const INTF_AUTH_CODE = 'uap';
const INTF_AUTH_SECRET = 'f1ca00e8-cb3b-0a70-9f07-9777b95388fd';

interface RequestOptions {
    url: string;               // 示例: 'user/list' 或 'bms/user/list'
    method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
    data?: any;
    header?: Record<string, string>;
    hideLoading?: boolean;
    contextPath?: string;      // 显式指定模块标识，示例: 'bms' 或 'fc'
}

class Request {
    private ajaxTimes = 0;
    async request<T = any>(options: RequestOptions): Promise<T> {
        let { 
            url, 
            method = 'POST', 
            data = {}, 
            header = {}, 
            hideLoading = false,
            contextPath 
        } = options;

        // --- 1. 自动解析与构建 Service 标识 ---
        // 逻辑：如果 options 传了 contextPath 则优先使用；否则截取 url 的第一部分
        const urlSegments = url.split('/').filter(Boolean); // 过滤掉空字符串
        const autoService = urlSegments.length > 1 ? urlSegments[0] : 'fc';
        const service = contextPath || autoService;

        // --- 2. 注入业务参数 (service 字段) ---
        if (typeof data === 'object' && data !== null) {
            data = { ...data, service };
        }

        // --- 3. 构建最终 URL ---
        let purePath = url;
        if (url.startsWith(service + '/')) {
            purePath = url;
        } else {
            const formattedUrl = url.startsWith('/') ? url.substring(1) : url;
            purePath = `${service}/${formattedUrl}`;
        }

        // 最终拼接 BASE_URL
        const finalUrl = BASE_URL 
            ? `${BASE_URL.replace(/\/$/, '')}/${purePath}` 
            : `/${purePath}`;

        // --- 4. 获取存储的身份凭证 ---
        const accessToken = uni.getStorageSync('uapAccessToken') || null;
        const refreshToken = uni.getStorageSync('uapRefreshToken') || null;

        // --- 5. 显示加载动画 ---
        if (!hideLoading) {
            this.ajaxTimes++;
            uni.showLoading({ title: '加载中...', mask: true });
        }

        return new Promise((resolve, reject) => {
            uni.request({
                url: finalUrl,
                method,
                data,
                header: {
                    'intfAuthCode': INTF_AUTH_CODE,
                    'intfAuthSecret': INTF_AUTH_SECRET,
                    'uapAccessToken': accessToken,
                    'uapRefreshToken': refreshToken,
                    ...header 
                },
                success: (res) => {
                    // 业务逻辑处理
                    if (res.statusCode === 200) {
                        // 如果后端有统一响应体，这里可以进一步解构，例如 resolve(res.data.data)
                        resolve(res.data as T);
                    } else if (res.statusCode === 401) {
                        uni.showToast({ title: '登录已过期', icon: 'none' });
                        // 延迟跳转，防止 Toast 闪现
                        setTimeout(() => uni.reLaunch({ url: '/pages/login/login' }), 1000);
                        reject(res);
                    } else {
                        const errorMsg = (res.data as any)?.message || (res.data as any)?.msg || '请求异常';
                        uni.showToast({ title: errorMsg, icon: 'none' });
                        reject(res);
                    }
                },
                fail: (err) => {
                    uni.showToast({ title: '网络连接失败', icon: 'none' });
                    reject(err);
                },
                complete: () => {
                    if (!hideLoading) {
                        this.ajaxTimes--;
                        if (this.ajaxTimes <= 0) {
                            uni.hideLoading();
                            this.ajaxTimes = 0;
                        }
                    }
                }
            });
        });
    }
}

export const $http = new Request();