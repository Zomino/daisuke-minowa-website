import { withPayload } from "@payloadcms/next/withPayload";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  agentRules: false,
  // Vercel の無料枠では、最適化した画像をキャッシュに書き込める回数に上限がある。
  images: {
    qualities: [75, 90],
    // 作る幅を、表示に必要なものだけにする。
    deviceSizes: [640, 1080, 1920, 3840],
    imageSizes: [384],
    // 写真は入れ直すと URL が変わるので、長く残しても古い画像が出ることはない。
    minimumCacheTTL: 60 * 60 * 24 * 31,
    // search: "" で、? 以降を付けた URL を拒否する。付けるたびに別の画像として書き込まれてしまうため。
    remotePatterns: [
      {
        protocol: "https",
        hostname: "e8iamxtmlr29wftj.public.blob.vercel-storage.com", // 本番
        pathname: "/**",
        search: "",
      },
      {
        protocol: "https",
        hostname: "h6q8eg2flhkmk59y.public.blob.vercel-storage.com", // プレビューと手元
        pathname: "/**",
        search: "",
      },
    ],
  },
};

export default withPayload(nextConfig);
