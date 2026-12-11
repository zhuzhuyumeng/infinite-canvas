export type ChannelVendorModel = {
    name: string;
    label: string;
    scriptId: string;
};

export type ChannelVendor = {
    id: string;
    name: string;
    /** 厂商官方服务地址，同一地址可填写密钥后配合内置调用脚本使用。 */
    baseUrl: string;
    /** 服务地址的域名后缀，用于识别当前渠道所属厂商。 */
    host: string;
    /** 厂商不提供视频模型列表时，可直接添加的常用视频模型。 */
    videoModels?: ChannelVendorModel[];
};

export const channelVendors: ChannelVendor[] = [
    {
        id: "aliyun-bailian",
        name: "阿里云百炼",
        baseUrl: "https://dashscope.aliyuncs.com/compatible-mode/v1",
        host: "aliyuncs.com",
        videoModels: [
            { name: "wan2.7-t2v", label: "万相 2.7 文生视频", scriptId: "wan-video" },
            { name: "wan2.7-i2v-2026-04-25", label: "万相 2.7 图生视频", scriptId: "wan-video" },
            { name: "wan2.7-r2v", label: "万相 2.7 参考生视频", scriptId: "wan-video" },
            { name: "wan3.0-video", label: "万相 3.0 视频", scriptId: "wan-video" },
        ],
    },
    { id: "volcengine-ark", name: "火山方舟", baseUrl: "https://ark.cn-beijing.volces.com", host: "volces.com" },
    { id: "kling", name: "可灵", baseUrl: "https://api.klingai.com", host: "klingai.com" },
    { id: "vidu", name: "Vidu", baseUrl: "https://api.vidu.cn", host: "vidu.cn" },
    { id: "minimax", name: "MiniMax", baseUrl: "https://api.minimaxi.com", host: "minimaxi.com" },
    { id: "xai", name: "xAI", baseUrl: "https://api.x.ai", host: "x.ai" },
    { id: "gemini", name: "Google Gemini", baseUrl: "https://generativelanguage.googleapis.com", host: "googleapis.com" },
];

/** 按服务地址识别厂商；地址无效或不是已知厂商时返回 undefined。 */
export function matchChannelVendor(baseUrl: string) {
    let hostname: string;
    try {
        hostname = new URL(baseUrl).hostname;
    } catch {
        return undefined;
    }
    return channelVendors.find((vendor) => hostname === vendor.host || hostname.endsWith(`.${vendor.host}`));
}
